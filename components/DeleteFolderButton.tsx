"use client";

import { useState } from "react";
import type { Folder } from "@/lib/data";
import DeleteFolderModal from "./DeleteFolderModal";
import TrashIcon from "./TrashIcon";

export default function DeleteFolderButton({ folder }: { folder: Folder }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${folder.name} 폴더 삭제`}
        title="폴더 삭제"
        className="folder-action delete-button cursor-pointer rounded p-1.5 text-[var(--text-sub)]"
      >
        <TrashIcon />
      </button>
      {open && (
        <DeleteFolderModal folder={folder} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
