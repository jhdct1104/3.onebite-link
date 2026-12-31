import { lookup } from "node:dns/promises";
import { BlockList, isIP } from "node:net";

export type OpenGraph = {
  title: string;
  description: string;
  thumbnail: string;
  url: string;
};

const TIMEOUT_MS = 8000;
const MAX_BYTES = 2 * 1024 * 1024;
const MAX_REDIRECTS = 5;

// 서버가 내부망에 대신 접속하지 않도록 사설/예약 대역은 차단 (SSRF 방지)
const blocked = new BlockList();
for (const [address, prefix] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["224.0.0.0", 3],
] as const) {
  blocked.addSubnet(address, prefix, "ipv4");
}
blocked.addSubnet("2002::", 16, "ipv6");

// IPv6는 공인 주소 대역만 허용
const publicV6 = new BlockList();
publicV6.addSubnet("2000::", 3, "ipv6");

function isPublicAddress(address: string) {
  if (isIP(address) === 4) return !blocked.check(address, "ipv4");
  return publicV6.check(address, "ipv6") && !blocked.check(address, "ipv6");
}

export function parseHttpUrl(value: string) {
  const url = URL.parse(value);
  return url?.protocol === "http:" || url?.protocol === "https:" ? url : null;
}

async function assertPublicUrl(url: URL) {
  const host = url.hostname.replace(/^\[|\]$/g, "");
  const addresses = isIP(host)
    ? [host]
    : (await lookup(host, { all: true })).map(({ address }) => address);
  if (!addresses.every(isPublicAddress)) {
    throw new Error("접근할 수 없는 주소입니다.");
  }
}

// 리다이렉트로 내부망에 접속하는 것을 막기 위해 매 단계마다 주소를 검사
async function fetchPage(start: URL) {
  const signal = AbortSignal.timeout(TIMEOUT_MS);
  let url = start;

  for (let count = 0; count <= MAX_REDIRECTS; count++) {
    await assertPublicUrl(url);
    const response = await fetch(url, {
      redirect: "manual",
      signal,
      headers: {
        accept: "text/html,application/xhtml+xml",
        "accept-language": "ko,en;q=0.8",
        "user-agent": "Mozilla/5.0 (compatible; OneBiteLinkBot/1.0)",
      },
    });
    const location = response.headers.get("location");

    if (response.status >= 300 && response.status < 400 && location) {
      await response.body?.cancel();
      const next = parseHttpUrl(new URL(location, url).href);
      if (!next) break;
      url = next;
      continue;
    }

    const type = response.headers.get("content-type") ?? "";
    if (!response.ok || !type.includes("html")) {
      await response.body?.cancel();
      break;
    }

    return { url, html: await readHtml(response, type) };
  }

  throw new Error("페이지를 가져올 수 없습니다.");
}

async function readHtml(response: Response, contentType: string) {
  const chunks: Uint8Array[] = [];
  let size = 0;

  // 너무 큰 문서는 앞부분만 사용
  const reader = response.body?.getReader();
  while (reader && size < MAX_BYTES) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    size += value.byteLength;
  }
  await reader?.cancel();

  const buffer = Buffer.concat(chunks);
  // EUC-KR 등 UTF-8이 아닌 페이지의 한글이 깨지지 않도록 charset을 확인
  const charset =
    /charset=["']?([\w-]+)/i.exec(contentType)?.[1] ??
    /<meta[^>]+charset=["']?([\w-]+)/i.exec(buffer.toString("latin1"))?.[1];

  try {
    return new TextDecoder(charset ?? "utf-8").decode(buffer);
  } catch {
    return new TextDecoder().decode(buffer);
  }
}

const entities: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decodeText(text: string) {
  return text
    .replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
      if (code[0] !== "#") return entities[code.toLowerCase()] ?? match;
      const point =
        code[1].toLowerCase() === "x"
          ? parseInt(code.slice(2), 16)
          : Number(code.slice(1));
      return point <= 0x10ffff ? String.fromCodePoint(point) : match;
    })
    .replace(/\s+/g, " ")
    .trim();
}

function parseMeta(html: string) {
  const meta = new Map<string, string>();
  const source = html.replace(
    /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/gi,
    "",
  );

  for (const [tag] of source.matchAll(
    /<meta\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi,
  )) {
    const attributes: Record<string, string> = {};
    for (const [, name, double, single, bare] of tag.matchAll(
      /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g,
    )) {
      attributes[name.toLowerCase()] = double ?? single ?? bare;
    }

    const key = (attributes.property ?? attributes.name)?.toLowerCase();
    const content = decodeText(attributes.content ?? "");
    if (key && content && !meta.has(key)) meta.set(key, content);
  }

  const title = /<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(source)?.[1];
  return { meta, title: decodeText(title ?? "") };
}

export async function getOpenGraph(target: URL): Promise<OpenGraph> {
  const { url, html } = await fetchPage(target);
  const { meta, title } = parseMeta(html);
  const pick = (...keys: string[]) =>
    keys.map((key) => meta.get(key)).find(Boolean) ?? "";
  const image = pick("og:image", "og:image:url", "twitter:image");

  return {
    title: pick("og:title", "twitter:title") || title || target.hostname,
    description: pick(
      "og:description",
      "twitter:description",
      "description",
    ),
    // 상대 경로 이미지는 페이지 주소 기준으로 변환
    thumbnail: image
      ? (parseHttpUrl(URL.parse(image, url)?.href ?? "")?.href ?? "")
      : "",
    url: target.href,
  };
}
