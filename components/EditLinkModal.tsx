"use client";

import { useState, type SubmitEvent } from "react";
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
  // 삭제된 폴더의 링크는 새 폴더를 선택하도록 비워둠
  const folderExists = folders.some((folder) => folder.id === link.folderId);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;
    const data = new FormData(event.currentTarget);
    updateLink(link.id, {
      folderId: String(data.get("folderId")),
      title: title.trim(),
      description: String(data.get("description")).trim(),
    });
    onClose();
  }

  return (
    <Modal title="링크 수정" onClose={onClose}>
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
            disabled={!title.trim()}
            className={primaryButtonClass}
          >
            저장
          </button>
        </div>
      </form>
    </Modal>
  );
}
