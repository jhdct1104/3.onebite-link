"use client";

import { useState } from "react";
import type { Folder } from "@/lib/data";
import { renameFolder } from "@/lib/folderStore";
import FolderNameModal from "./FolderNameModal";
import PencilIcon from "./PencilIcon";

export default function EditFolderButton({ folder }: { folder: Folder }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${folder.name} 폴더 수정`}
        title="폴더 수정"
        className="folder-action edit-button cursor-pointer rounded p-1.5 text-[var(--text-sub)]"
      >
        <PencilIcon />
      </button>
      {open && (
        <FolderNameModal
          title="폴더 수정"
          initialName={folder.name}
          onSave={(name) => renameFolder(folder.id, name)}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
