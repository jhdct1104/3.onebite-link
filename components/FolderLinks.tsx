"use client";

import { notFound, redirect } from "next/navigation";
import {
  useFolders,
  useFoldersReady,
  useIsRemovedFolder,
} from "@/lib/folderStore";
import { useLinks } from "@/lib/linkStore";
import LinkGrid from "./LinkGrid";
import PageTitle from "./PageTitle";

export default function FolderLinks({ folderId }: { folderId: string }) {
  const folders = useFolders();
  const links = useLinks();
  const ready = useFoldersReady();
  const removed = useIsRemovedFolder(folderId);
  const folder = folders.find((folder) => folder.id === folderId);

  // 삭제한 폴더의 페이지는 All로 이동
  if (removed) redirect("/");

  if (!folder) {
    // 폴더 목록을 불러오기 전에는 판단을 미룸
    if (!ready) return null;
    notFound();
  }

  if (!links) return null;

  const folderLinks = links.filter((link) => link.folderId === folderId);

  return (
    <>
      <PageTitle title={folder.name} count={folderLinks.length} />
      <LinkGrid links={folderLinks} />
    </>
  );
}
