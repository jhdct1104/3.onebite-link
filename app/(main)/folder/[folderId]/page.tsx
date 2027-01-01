import type { Metadata } from "next";
import { Suspense } from "react";
import FolderLinks from "@/components/FolderLinks";
import { folders } from "@/lib/data";

export function generateStaticParams() {
  return folders.map((folder) => ({ folderId: folder.id }));
}

export const metadata: Metadata = {
  title: "폴더",
  description: "폴더에 모아둔 링크를 확인하세요.",
};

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
