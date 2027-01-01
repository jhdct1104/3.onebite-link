"use client";

import { useRef, useState, type SubmitEvent } from "react";
import type { LinkItem } from "@/lib/data";
import { useFolders } from "@/lib/folderStore";
import { updateLink } from "@/lib/linkStore";
import { primaryButtonClass, secondaryButtonClass } from "./buttonStyles";
import FolderSelect from "./FolderSelect";
import { fieldClass } from "./formStyles";
import Modal from "./Modal";

type Props = {
  link: LinkItem;
  onClose: () => void;
};

export default function EditLinkModal({ link, onClose }: Props) {
  const folders = useFolders();
  const [title, setTitle] = useState(link.title);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const saving = useRef(false);
  // 삭제된 폴더의 링크는 새 폴더를 선택하도록 비워둠
  const folderExists = folders.some((folder) => folder.id === link.folderId);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || saving.current) return;
    const data = new FormData(event.currentTarget);
    saving.current = true;
    setPending(true);
    setError("");
    try {
      await updateLink(link.id, {
        folderId: String(data.get("folderId")),
        title: title.trim(),
        description: String(data.get("description")).trim(),
      });
      onClose();
    } catch (cause) {
      console.error(cause);
      setError("저장하지 못했습니다. 다시 시도해주세요.");
      saving.current = false;
      setPending(false);
    }
  }

  return (
    <Modal title="링크 수정" onClose={onClose} busy={pending}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FolderSelect
          folders={folders}
          defaultValue={folderExists ? link.folderId : ""}
        />
        <label className="flex flex-col gap-2 text-sm font-medium">
          제목
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          설명
          <textarea
            name="description"
            defaultValue={link.description}
            rows={3}
            className={`${fieldClass} resize-none`}
          />
        </label>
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
            disabled={!title.trim() || pending}
            className={primaryButtonClass}
          >
            {pending ? "저장 중..." : "저장"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
