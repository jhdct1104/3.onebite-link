import { notFound } from "next/navigation";
import { folders, links } from "@/lib/data";
import LinkGrid from "./LinkGrid";

export default function FolderLinks({ folderId }: { folderId: string }) {
  if (!folders.some((folder) => folder.id === folderId)) notFound();

  return <LinkGrid links={links.filter((link) => link.folderId === folderId)} />;
}
