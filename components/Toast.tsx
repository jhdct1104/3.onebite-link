"use client";

import { useEffect } from "react";

type Props = {
  message: string;
  onClose: () => void;
  variant?: "error" | "info";
};

const variantClass = {
  error: "border-[var(--error)] text-[var(--error)]",
  info: "border-[var(--border)] text-[var(--text-sub)]",
};

export default function Toast({ message, onClose, variant = "error" }: Props) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`fixed top-6 left-1/2 z-20 w-max max-w-[calc(100%-48px)] -translate-x-1/2 rounded-lg border bg-[var(--card)] px-4 py-3 text-sm leading-[1.4] ${variantClass[variant]}`}
    >
      {message}
    </div>
  );
}
