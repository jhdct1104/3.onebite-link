"use client";

import { useState, type SubmitEvent } from "react";
import { primaryButtonClass, secondaryButtonClass } from "./buttonStyles";
import FolderNameInput from "./FolderNameInput";
import Modal from "./Modal";

type Props = {
  title: string;
  initialName?: string;
  onSave: (name: string) => void;
  onClose: () => void;
};

export default function FolderNameModal({
  title,
  initialName = "",
  onSave,
  onClose,
}: Props) {
  const [name, setName] = useState(initialName);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) return;
    onSave(name.trim());
    onClose();
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
    </Modal>
  );
}
