"use client";

import { useSyncExternalStore } from "react";
import { folders as defaultFolders, type Folder } from "./data";

// 서버가 없으므로 추가한 폴더는 브라우저(localStorage)에 저장
const STORAGE_KEY = "onebite-link:folders";

const listeners = new Set<() => void>();
let added: Folder[] | null = null;
let snapshot = defaultFolders;

function load(): Folder[] {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function update(next: Folder[]) {
  added = next;
  snapshot = [...defaultFolders, ...next];
}

function getSnapshot() {
  if (added === null) update(load());
  return snapshot;
}

function subscribe(listener: () => void) {
  // 다른 탭에서 추가한 폴더도 반영
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    update(load());
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function addFolder(name: string) {
  const id = `folder-${Date.now().toString(36)}`;
  update([...load(), { id, name }]);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(added));
  } catch {
    // 저장소를 쓸 수 없으면 새로고침 전까지만 유지
  }
  listeners.forEach((listener) => listener());
}

export function useFolders() {
  return useSyncExternalStore(subscribe, getSnapshot, () => defaultFolders);
}

// 서버 렌더링과 hydration 중에는 false (저장된 폴더를 아직 모르는 상태)
export function useFoldersReady() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
