"use client";

import { useRef, useState, type SubmitEvent } from "react";
import { primaryButtonClass, secondaryButtonClass } from "./buttonStyles";
import FolderNameInput from "./FolderNameInput";
import Modal from "./Modal";

type Props = {
  title: string;
  initialName?: string;
  onSave: (name: string) => void | Promise<void>;
  onClose: () => void;
};

export default function FolderNameModal({
  title,
  initialName = "",
  onSave,
  onClose,
}: Props) {
  const [name, setName] = useState(initialName);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  // 화면이 다시 그려지기 전에 들어온 중복 제출까지 막음
  const saving = useRef(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || saving.current) return;
    saving.current = true;
    setPending(true);
    setError("");
    try {
      await onSave(name.trim());
      onClose();
    } catch (cause) {
      console.error(cause);
      setError("저장하지 못했습니다. 다시 시도해주세요.");
      saving.current = false;
      setPending(false);
    }
  }

  return (
    // 저장 중에 닫고 다시 열어 또 추가하지 못하도록 닫기를 막음
    <Modal title={title} onClose={onClose} busy={pending}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FolderNameInput value={name} onChange={setName} />
        {error && (
          <p role="alert" className="text-sm text-[var(--error)]">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={pending}
            className={secondaryButtonClass}
          >
            취소
          </button>
          <button
            type="submit"
            disabled={!name.trim() || pending}
            className={primaryButtonClass}
          >
            {pending ? "저장 중..." : "저장"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
