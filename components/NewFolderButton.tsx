"use client";

import { useState } from "react";
import { addFolder } from "@/lib/folderStore";
import { secondaryButtonClass } from "./buttonStyles";
import FolderNameModal from "./FolderNameModal";

export default function NewFolderButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={secondaryButtonClass}
      >
        + 새 폴더
      </button>
      {open && (
        <FolderNameModal
          title="새 폴더"
          onSave={addFolder}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
