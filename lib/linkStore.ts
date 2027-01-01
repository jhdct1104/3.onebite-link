"use client";

import { useSyncExternalStore } from "react";
import { createClient } from "@/utils/supabase/client";
import type { LinkItem } from "./data";
import { watchUserId } from "./watchUserId";

type LinkRow = {
  id: number;
  folder_id: number | null;
  url: string;
  title: string | null;
  description: string | null;
  thumbnail_url: string | null;
};

type LinkEdit = Pick<LinkItem, "folderId" | "title" | "description">;

const COLUMNS = "id, folder_id, url, title, description, thumbnail_url";

const listeners = new Set<() => void>();
// null이면 아직 테이블에서 불러오기 전
let links: LinkItem[] | null = null;
let loading: Promise<void> | null = null;
// 지금 로그인한 사용자. 확인 전이거나 로그아웃 상태면 null
let userId: string | null = null;
let watching = false;

// 앱에서는 id를 문자열로 다룸. 폴더가 삭제된 링크의 folderId는 빈 문자열
function toLink(row: LinkRow): LinkItem {
  return {
    id: String(row.id),
    folderId: row.folder_id === null ? "" : String(row.folder_id),
    url: row.url,
    title: row.title || row.url,
    description: row.description ?? "",
    thumbnail: row.thumbnail_url ?? "",
  };
}

function update(next: LinkItem[] | null) {
  links = next;
  listeners.forEach((listener) => listener());
}

// 사용자의 링크를 새로 저장한 것이 앞에 오도록 불러옴
async function fetchLinks(owner: string) {
  const { data, error } = await createClient()
    .from("links")
    .select(COLUMNS)
    .eq("user_id", owner)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false });

  // 불러오는 사이에 계정이 바뀌었으면 결과를 버림
  if (owner !== userId) return;

  if (error) {
    console.error("링크를 불러오지 못했습니다.", error);
    loading = null;
    return;
  }

  update(data.map(toLink));
}

// 이전 사용자의 목록을 비우고 새 사용자의 것을 불러옴
function changeUser(next: string | null) {
  userId = next;
  update(null);
  loading = next ? fetchLinks(next) : null;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!watching) {
    watching = true;
    watchUserId(changeUser);
  } else if (userId) {
    // 이전에 불러오기에 실패했다면 다시 시도
    loading ??= fetchLinks(userId);
  }
  return () => {
    listeners.delete(listener);
  };
}

export async function addLink(link: Omit<LinkItem, "id">) {
  const owner = userId;
  const { data, error } = await createClient()
    .from("links")
    .insert({
      folder_id: Number(link.folderId),
      url: link.url,
      title: link.title,
      description: link.description,
      thumbnail_url: link.thumbnail || null,
    })
    .select(COLUMNS)
    .single();
  if (error) throw error;

  // 목록을 불러오는 중이었다면 끝난 뒤에 반영
  await loading;
  // 저장하는 사이에 계정이 바뀌었으면 목록에 넣지 않음
  if (owner !== userId) return;
  const added = toLink(data);
  // 아직 불러온 적이 없으면 처음 불러올 때 함께 가져옴
  if (links && !links.some(({ id }) => id === added.id)) {
    update([added, ...links]);
  }
}

export async function updateLink(id: string, edit: LinkEdit) {
  // 수정된 행이 없으면 single()이 오류를 돌려줌
  const { data, error } = await createClient()
    .from("links")
    .update({
      folder_id: Number(edit.folderId),
      title: edit.title,
      description: edit.description,
    })
    .eq("id", Number(id))
    .select(COLUMNS)
    .single();
  if (error) throw error;

  const updated = toLink(data);
  // 계정이 바뀌어 목록을 다시 불러오는 중이면 건드리지 않음
  if (links) update(links.map((link) => (link.id === id ? updated : link)));
}

export async function removeLink(id: string) {
  const { error } = await createClient()
    .from("links")
    .delete()
    .eq("id", Number(id));
  if (error) throw error;

  if (links) update(links.filter((link) => link.id !== id));
}

// 테이블에서 링크를 불러오기 전에는 null
export function useLinks() {
  return useSyncExternalStore(
    subscribe,
    () => links,
    () => null,
  );
}
