import { notFound } from "next/navigation";
import { folders, links } from "@/lib/data";
import LinkGrid from "./LinkGrid";
import PageTitle from "./PageTitle";

export default function FolderLinks({ folderId }: { folderId: string }) {
  const folder = folders.find((folder) => folder.id === folderId);
  if (!folder) notFound();

  const folderLinks = links.filter((link) => link.folderId === folderId);

  return (
    <>
      <PageTitle title={folder.name} count={folderLinks.length} />
      <LinkGrid links={folderLinks} />
    </>
  );
}
