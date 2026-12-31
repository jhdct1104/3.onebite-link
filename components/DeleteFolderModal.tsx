"use client";

import type { Folder } from "@/lib/data";
import { removeFolder } from "@/lib/folderStore";
import { dangerButtonClass, secondaryButtonClass } from "./buttonStyles";
import Modal from "./Modal";

type Props = {
  folder: Folder;
  onClose: () => void;
};

export default function DeleteFolderModal({ folder, onClose }: Props) {
  return (
    <Modal title="폴더 삭제" onClose={onClose}>
      <p className="break-words">
        <strong>{folder.name}</strong> 폴더를 정말 삭제할까요?
      </p>
      <p className="mt-1 text-sm text-[var(--text-sub)]">
        폴더에 저장된 링크는 All에 남습니다.
      </p>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" onClick={onClose} className={secondaryButtonClass}>
          취소
        </button>
        <button
          type="button"
          onClick={() => {
            removeFolder(folder.id);
            onClose();
          }}
          className={dangerButtonClass}
        >
          삭제
        </button>
      </div>
    </Modal>
  );
}
