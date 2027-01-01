"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import Toast from "./Toast";

// /auth/callback이 로그인에 실패해 돌려보낸 경우를 알린다.
export default function OAuthErrorToast() {
  const failed = useSearchParams().get("error") === "oauth";
  const [closed, setClosed] = useState(false);
  const close = useCallback(() => setClosed(true), []);

  if (!failed || closed) return null;

  return (
    <Toast message="소셜 로그인에 실패했습니다. 다시 시도해주세요." onClose={close} />
  );
}
