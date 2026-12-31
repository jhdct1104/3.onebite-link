"use client";

import type { LinkItem } from "@/lib/data";
import { removeLink } from "@/lib/linkStore";
import { dangerButtonClass, secondaryButtonClass } from "./buttonStyles";
import Modal from "./Modal";

type Props = {
  link: LinkItem;
  onClose: () => void;
};

export default function DeleteLinkModal({ link, onClose }: Props) {
  return (
    <Modal title="링크 삭제" onClose={onClose}>
      <p className="break-words">
        <strong>{link.title}</strong> 링크를 정말 삭제할까요?
      </p>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" onClick={onClose} className={secondaryButtonClass}>
          취소
        </button>
        <button
          type="button"
          onClick={() => {
            removeLink(link.id);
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
