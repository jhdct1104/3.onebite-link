"use client";

import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { addFolder } from "@/lib/folderStore";
import { primaryButtonClass, secondaryButtonClass } from "./buttonStyles";
import FolderNameInput from "./FolderNameInput";

export default function NewFolderModal({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState("");

  // showModal()로 열어야 배경 가림, 포커스 가두기, Esc 닫기가 동작
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) return;
    addFolder(name.trim());
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      aria-labelledby="new-folder-title"
      className="m-auto w-[calc(100%-48px)] max-w-sm rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 text-[var(--text)] backdrop:bg-black/40"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <h2 id="new-folder-title" className="text-xl leading-[1.3] font-semibold">
          새 폴더
        </h2>
        <FolderNameInput value={name} onChange={setName} />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className={secondaryButtonClass}
          >
            취소
          </button>
          <button
            type="submit"
            disabled={!name.trim()}
            className={primaryButtonClass}
          >
            저장
          </button>
        </div>
      </form>
    </dialog>
  );
}
