"use client";

import { useRef, useState } from "react";
import type { Folder } from "@/lib/data";
import { removeFolder } from "@/lib/folderStore";
import { dangerButtonClass, secondaryButtonClass } from "./buttonStyles";
import Modal from "./Modal";

type Props = {
  folder: Folder;
  onClose: () => void;
};

export default function DeleteFolderModal({ folder, onClose }: Props) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  // 화면이 다시 그려지기 전에 들어온 중복 클릭까지 막음
  const deleting = useRef(false);

  async function handleDelete() {
    if (deleting.current) return;
    deleting.current = true;
    setPending(true);
    setError("");
    try {
      await removeFolder(folder.id);
      onClose();
    } catch (cause) {
      console.error(cause);
      setError("삭제하지 못했습니다. 다시 시도해주세요.");
      deleting.current = false;
      setPending(false);
    }
  }

  return (
    <Modal title="폴더 삭제" onClose={onClose} busy={pending}>
      <p className="break-words">
        <strong>{folder.name}</strong> 폴더를 정말 삭제할까요?
      </p>
      <p className="mt-1 text-sm text-[var(--text-sub)]">
        폴더에 저장된 링크는 All에 남습니다.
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
