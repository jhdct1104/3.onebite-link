"use client";

import { useSyncExternalStore } from "react";
import { folders as defaultFolders, type Folder } from "./data";

// 서버가 없으므로 추가/수정/삭제한 폴더는 브라우저(localStorage)에 저장
const ADDED_KEY = "onebite-link:folders";
const REMOVED_KEY = "onebite-link:removed-folders";
const RENAMED_KEY = "onebite-link:renamed-folders";

type State = {
  folders: Folder[];
  added: Folder[];
  removedIds: string[];
  renamed: Folder[];
};

const initialState: State = {
  folders: defaultFolders,
  added: [],
  removedIds: [],
  renamed: [],
};

const listeners = new Set<() => void>();
let state: State | null = null;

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

function createState(
  added: Folder[],
  removedIds: string[],
  renamed: Folder[],
): State {
  const folders = [...defaultFolders, ...added]
    .filter((folder) => !removedIds.includes(folder.id))
    .map((folder) => renamed.find(({ id }) => id === folder.id) ?? folder);
  return { folders, added, removedIds, renamed };
}

function load() {
  return createState(
    read<Folder>(ADDED_KEY),
    read<string>(REMOVED_KEY),
    read<Folder>(RENAMED_KEY),
  );
}

function getSnapshot() {
  state ??= load();
  return state;
}

function commit({ added, removedIds, renamed }: Omit<State, "folders">) {
  state = createState(added, removedIds, renamed);
  write(ADDED_KEY, added);
  write(REMOVED_KEY, removedIds);
  write(RENAMED_KEY, renamed);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  // 다른 탭에서 바꾼 폴더도 반영
  const onStorage = (event: StorageEvent) => {
    const keys = [ADDED_KEY, REMOVED_KEY, RENAMED_KEY];
    if (!keys.includes(event.key ?? "")) return;
    state = load();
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
  const current = getSnapshot();
  const id = `folder-${Date.now().toString(36)}`;
  commit({ ...current, added: [...current.added, { id, name }] });
}

export function renameFolder(id: string, name: string) {
  const current = getSnapshot();
  const others = current.renamed.filter((folder) => folder.id !== id);
  commit({ ...current, renamed: [...others, { id, name }] });
}

export function removeFolder(id: string) {
  const current = getSnapshot();
  commit({
    ...current,
    added: current.added.filter((folder) => folder.id !== id),
    removedIds: [...current.removedIds, id],
  });
}

function useFolderState() {
  return useSyncExternalStore(subscribe, getSnapshot, () => initialState);
}

export function useFolders() {
  return useFolderState().folders;
}

export function useIsRemovedFolder(id: string) {
  return useFolderState().removedIds.includes(id);
}

// 서버 렌더링과 hydration 중에는 false (저장된 폴더를 아직 모르는 상태)
export function useFoldersReady() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
