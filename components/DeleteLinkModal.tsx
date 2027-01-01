"use client";

import { useRef, useState } from "react";
import type { LinkItem } from "@/lib/data";
import { removeLink } from "@/lib/linkStore";
import { dangerButtonClass, secondaryButtonClass } from "./buttonStyles";
import Modal from "./Modal";

type Props = {
  link: LinkItem;
  onClose: () => void;
};

export default function DeleteLinkModal({ link, onClose }: Props) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const deleting = useRef(false);

  async function handleDelete() {
    if (deleting.current) return;
    deleting.current = true;
    setPending(true);
    setError("");
    try {
      await removeLink(link.id);
      onClose();
    } catch (cause) {
      console.error(cause);
      setError("삭제하지 못했습니다. 다시 시도해주세요.");
      deleting.current = false;
      setPending(false);
    }
  }

  return (
    <Modal title="링크 삭제" onClose={onClose} busy={pending}>
      <p className="break-words">
        <strong>{link.title}</strong> 링크를 정말 삭제할까요?
      </p>
      {error && (
        <p role="alert" className="mt-3 text-sm text-[var(--error)]">
          {error}
        </p>
      )}
      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          disabled={pending}
          className={secondaryButtonClass}
        >
          취소
        </button>
        <button
          type="button"
          onClick={handleDelete}
          disabled={pending}
          className={dangerButtonClass}
        >
          {pending ? "삭제 중..." : "삭제"}
        </button>
      </div>
    </Modal>
  );
}
