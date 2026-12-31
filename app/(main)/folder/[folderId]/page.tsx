import { Suspense } from "react";
import FolderLinks from "@/components/FolderLinks";
import { folders } from "@/lib/data";

export function generateStaticParams() {
  return folders.map((folder) => ({ folderId: folder.id }));
}

export default function FolderPage({
  params,
}: PageProps<"/folder/[folderId]">) {
  return (
    <Suspense>
      {params.then(({ folderId }) => (
        <FolderLinks folderId={folderId} />
      ))}
    </Suspense>
  );
}
