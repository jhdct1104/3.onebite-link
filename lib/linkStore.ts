"use client";

import { useSyncExternalStore } from "react";
import { links as defaultLinks, type LinkItem } from "./data";

// 폴더와 마찬가지로 추가/수정/삭제한 링크는 브라우저(localStorage)에 저장
const ADDED_KEY = "onebite-link:links";
const REMOVED_KEY = "onebite-link:removed-links";
const EDITED_KEY = "onebite-link:edited-links";

type LinkEdit = Pick<LinkItem, "folderId" | "title" | "description">;
type EditedLink = LinkEdit & { id: string };

const listeners = new Set<() => void>();
let links: LinkItem[] | null = null;

function read<T>(key: string): T[] {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // 저장소를 쓸 수 없으면 새로고침 전까지만 유지
  }
}

// 새로 저장한 링크가 앞에 오도록 정렬
function load() {
  const removedIds = read<string>(REMOVED_KEY);
  const edits = read<EditedLink>(EDITED_KEY);
  return [...read<LinkItem>(ADDED_KEY), ...defaultLinks]
    .filter((link) => !removedIds.includes(link.id))
    .map((link) => ({ ...link, ...edits.find(({ id }) => id === link.id) }));
}

function getSnapshot() {
  links ??= load();
  return links;
}

function subscribe(listener: () => void) {
  // 다른 탭에서 바꾼 링크도 반영
  const onStorage = (event: StorageEvent) => {
    if (![ADDED_KEY, REMOVED_KEY, EDITED_KEY].includes(event.key ?? ""))
      return;
    links = load();
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function addLink(link: Omit<LinkItem, "id">) {
  const item = { ...link, id: `link-${Date.now().toString(36)}` };
  links = [item, ...getSnapshot()];
  write(ADDED_KEY, [item, ...read<LinkItem>(ADDED_KEY)]);
  listeners.forEach((listener) => listener());
}

// 기본 링크와 추가한 링크 모두 수정 내용을 따로 기록해 덮어씀
export function updateLink(id: string, edit: LinkEdit) {
  links = getSnapshot().map((link) =>
    link.id === id ? { ...link, ...edit } : link,
  );
  const others = read<EditedLink>(EDITED_KEY).filter((item) => item.id !== id);
  write(EDITED_KEY, [...others, { id, ...edit }]);
  listeners.forEach((listener) => listener());
}

export function removeLink(id: string) {
  links = getSnapshot().filter((link) => link.id !== id);
  const added = read<LinkItem>(ADDED_KEY);
  if (added.some((link) => link.id === id)) {
    write(
      ADDED_KEY,
      added.filter((link) => link.id !== id),
    );
  } else {
    // 기본 링크는 코드에 있으므로 삭제한 id를 따로 기록
    write(REMOVED_KEY, [...read<string>(REMOVED_KEY), id]);
  }
  listeners.forEach((listener) => listener());
}

export function useLinks() {
  return useSyncExternalStore(subscribe, getSnapshot, () => defaultLinks);
}
