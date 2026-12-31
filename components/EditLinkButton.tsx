"use client";

import { useState } from "react";
import type { LinkItem } from "@/lib/data";
import EditLinkModal from "./EditLinkModal";
import PencilIcon from "./PencilIcon";

export default function EditLinkButton({ link }: { link: LinkItem }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${link.title} 링크 수정`}
        title="링크 수정"
        className="link-action edit-button cursor-pointer rounded-md border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--text-sub)]"
      >
        <PencilIcon />
      </button>
      {open && <EditLinkModal link={link} onClose={() => setOpen(false)} />}
    </>
  );
}
