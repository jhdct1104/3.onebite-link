"use client";

import { useSyncExternalStore } from "react";
import { createClient } from "@/utils/supabase/client";
import type { Folder } from "./data";
import { watchUserId } from "./watchUserId";

type State = {
  folders: Folder[];
  removedIds: string[];
};

const initialState: State = {
  folders: [],
  removedIds: [],
};

const listeners = new Set<() => void>();
// 삭제한 폴더의 페이지를 All로 보내기 위해 id를 기억
let state = initialState;
// null이면 아직 테이블에서 불러오기 전
let rows: Folder[] | null = null;
let loading: Promise<void> | null = null;
// 지금 로그인한 사용자. 확인 전이거나 로그아웃 상태면 null
let userId: string | null = null;
let watching = false;

// 앱에서는 id를 문자열로 다룸
function toFolder(row: { id: number; name: string }): Folder {
  return { id: String(row.id), name: row.name };
}

// rows가 바뀌면 화면에 알림
function update(removedIds = state.removedIds) {
  state = { folders: rows ?? [], removedIds };
  listeners.forEach((listener) => listener());
}

// 사용자의 폴더를 만든 순서대로 불러옴
async function fetchFolders(owner: string) {
  const { data, error } = await createClient()
    .from("folders")
    .select("id, name")
    .eq("user_id", owner)
    .order("created_at")
    .order("id");

  // 불러오는 사이에 계정이 바뀌었으면 결과를 버림
  if (owner !== userId) return;

  if (error) {
    console.error("폴더를 불러오지 못했습니다.", error);
    loading = null;
    return;
  }

  rows = data.map(toFolder);
  update();
}

// 이전 사용자의 목록을 비우고 새 사용자의 것을 불러옴
function changeUser(next: string | null) {
  userId = next;
  rows = null;
  update([]);
  loading = next ? fetchFolders(next) : null;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!watching) {
    watching = true;
    watchUserId(changeUser);
  } else if (userId) {
    // 이전에 불러오기에 실패했다면 다시 시도
    loading ??= fetchFolders(userId);
  }
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return state;
}

export async function addFolder(name: string) {
  const owner = userId;
  const { data, error } = await createClient()
    .from("folders")
    .insert({ name })
    .select("id, name")
    .single();
  if (error) throw error;

  // 목록을 불러오는 중이었다면 끝난 뒤에 반영
  await loading;
  // 저장하는 사이에 계정이 바뀌었으면 목록에 넣지 않음
  if (owner !== userId) return;
  const folder = toFolder(data);
  if (!rows) {
    if (owner) loading = fetchFolders(owner);
  } else if (!rows.some(({ id }) => id === folder.id)) {
    rows = [...rows, folder];
    update();
  }
}

export async function renameFolder(id: string, name: string) {
  // 수정된 행이 없으면 single()이 오류를 돌려줌
  const { data, error } = await createClient()
    .from("folders")
    .update({ name })
    .eq("id", Number(id))
    .select("id, name")
    .single();
  if (error) throw error;

  // 계정이 바뀌어 목록을 다시 불러오는 중이면 건드리지 않음
  if (!rows) return;
  const renamed = toFolder(data);
  rows = rows.map((folder) => (folder.id === id ? renamed : folder));
  update();
}

// 폴더의 링크는 남고 folder_id만 비워짐 (외래키 ON DELETE SET NULL)
export async function removeFolder(id: string) {
  const { error } = await createClient()
    .from("folders")
    .delete()
    .eq("id", Number(id));
  if (error) throw error;

  if (!rows) return;
  rows = rows.filter((folder) => folder.id !== id);
  update([...state.removedIds, id]);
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

// 테이블에서 폴더를 불러오기 전에는 false
export function useFoldersReady() {
  return useSyncExternalStore(
    subscribe,
    () => rows !== null,
    () => false,
  );
}
