"use client";

import { useState } from "react";
import { secondaryButtonClass } from "./buttonStyles";
import NewFolderModal from "./NewFolderModal";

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
      {open && <NewFolderModal onClose={() => setOpen(false)} />}
    </>
  );
}
