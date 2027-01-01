"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

type Props = {
  title: string;
  onClose: () => void;
  // true면 Esc로 닫지 않음
  busy?: boolean;
  children: ReactNode;
};

export default function Modal({
  title,
  onClose,
  busy = false,
  children,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // showModal()로 열어야 배경 가림, 포커스 가두기, Esc 닫기가 동작
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        if (busy) event.preventDefault();
        else onClose();
      }}
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-48px)] max-w-sm rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 text-base font-normal text-[var(--text)] backdrop:bg-black/40"
    >
      <h2 id={titleId} className="mb-4 text-xl leading-[1.3] font-semibold">
        {title}
      </h2>
      {children}
    </dialog>
  );
}
