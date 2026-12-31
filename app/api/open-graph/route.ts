import type { NextRequest } from "next/server";
import { getOpenGraph, parseHttpUrl } from "@/lib/openGraph";

// GET /api/open-graph?url=https://example.com
export async function GET(request: NextRequest) {
  const url = parseHttpUrl(request.nextUrl.searchParams.get("url") ?? "");

  if (!url) {
    return Response.json(
      { error: "http 또는 https 주소를 입력해주세요." },
      { status: 400 },
    );
  }

  try {
    return Response.json(await getOpenGraph(url));
  } catch {
    return Response.json(
      { error: "링크 정보를 가져올 수 없습니다." },
      { status: 502 },
    );
  }
}
