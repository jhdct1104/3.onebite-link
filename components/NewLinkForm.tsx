"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useFolders } from "@/lib/folderStore";
import { addLink } from "@/lib/linkStore";
import FolderSelect from "./FolderSelect";
import LinkInput from "./LinkInput";
import SaveButton from "./SaveButton";
import TitleInput from "./TitleInput";

// 정보를 가져오지 못해도 링크는 저장할 수 있도록 기본값을 반환
async function fetchLinkInfo(url: URL) {
  const fallback = {
    title: url.hostname,
    description: "",
    thumbnail: "",
    url: url.href,
  };
  try {
    const response = await fetch(
      `/api/open-graph?url=${encodeURIComponent(url.href)}`,
    );
    return response.ok ? ((await response.json()) as typeof fallback) : fallback;
  } catch {
    return fallback;
  }
}

export default function NewLinkForm() {
  const folders = useFolders();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const active = useRef(true);
  // 화면이 다시 그려지기 전에 들어온 중복 제출까지 막음
  const saving = useRef(false);

  useEffect(() => {
    active.current = true;
    return () => {
      active.current = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const url = URL.parse(String(data.get("url")));
    const folderId = String(data.get("folderId"));
    const title = String(data.get("title")).trim();

    // javascript: 같은 주소가 카드 링크가 되지 않도록 제한
    if (url?.protocol !== "http:" && url?.protocol !== "https:") {
      setError("http 또는 https 주소를 입력해주세요.");
      return;
    }

    setError("");
    saving.current = true;
    setPending(true);
    try {
      const info = await fetchLinkInfo(url);
      // 제목을 비워두면 페이지에서 가져온 제목을 사용
      await addLink({ ...info, title: title || info.title, folderId });
    } catch (cause) {
      // 입력한 값은 남겨두어 다시 시도할 수 있게 함
      console.error(cause);
      setError("저장하지 못했습니다. 다시 시도해주세요.");
      return;
    } finally {
      saving.current = false;
      setPending(false);
    }
    // 이전 페이지의 상태는 유지되므로 다음 입력을 위해 비움
    form.reset();
    // 저장 중에 다른 페이지로 이동했다면 그대로 둠
    if (active.current) router.push(`/folder/${folderId}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <LinkInput />
      <TitleInput />
      <FolderSelect folders={folders} />
      {error && (
        <p role="alert" className="text-sm text-[var(--error)]">
          {error}
        </p>
      )}
      <SaveButton pending={pending} />
    </form>
  );
}
