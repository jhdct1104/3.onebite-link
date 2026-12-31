"use client";

import { notFound } from "next/navigation";
import { links } from "@/lib/data";
import { useFolders, useFoldersReady } from "@/lib/folderStore";
import LinkGrid from "./LinkGrid";
import PageTitle from "./PageTitle";

export default function FolderLinks({ folderId }: { folderId: string }) {
  const folders = useFolders();
  const ready = useFoldersReady();
  const folder = folders.find((folder) => folder.id === folderId);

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
