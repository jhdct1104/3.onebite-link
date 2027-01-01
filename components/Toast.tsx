"use client";

import { useEffect } from "react";

type Props = {
  message: string;
  onClose: () => void;
};

export default function Toast({ message, onClose }: Props) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      role="alert"
      className="fixed top-6 left-1/2 z-20 w-max max-w-[calc(100%-48px)] -translate-x-1/2 rounded-lg border border-[var(--error)] bg-[var(--card)] px-4 py-3 text-sm leading-[1.4] text-[var(--error)]"
    >
      {message}
    </div>
  );
}
