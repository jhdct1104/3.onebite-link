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
    // 직접 추가한 폴더는 브라우저에서만 알 수 있음
    if (!ready) return null;
    notFound();
  }

  const folderLinks = links.filter((link) => link.folderId === folderId);

  return (
    <>
      <PageTitle title={folder.name} count={folderLinks.length} />
      <LinkGrid links={folderLinks} />
    </>
  );
}
