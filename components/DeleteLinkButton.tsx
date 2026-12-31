"use client";

import { useState } from "react";
import type { LinkItem } from "@/lib/data";
import DeleteLinkModal from "./DeleteLinkModal";
import TrashIcon from "./TrashIcon";

export default function DeleteLinkButton({ link }: { link: LinkItem }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${link.title} 링크 삭제`}
        title="링크 삭제"
        className="link-action delete-button cursor-pointer rounded-md border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--text-sub)]"
      >
        <TrashIcon />
      </button>
      {open && <DeleteLinkModal link={link} onClose={() => setOpen(false)} />}
    </>
  );
}
