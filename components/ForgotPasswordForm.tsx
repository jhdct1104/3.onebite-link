"use client";

import { useCallback, useState, type FormEvent } from "react";
import { getAuthErrorMessage } from "@/lib/authError";
import { createClient } from "@/utils/supabase/client";
import AuthField from "./AuthField";
import { primaryButtonClass } from "./buttonStyles";
import Toast from "./Toast";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const closeToast = useCallback(() => setError(""), []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email || pending) return;

    setError("");
    setSent(false);
    setPending(true);

    const { error: resetError } =
      await createClient().auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

    setPending(false);

    if (resetError) {
      setError(
        getAuthErrorMessage(
          resetError,
          "메일을 보내지 못했습니다. 잠시 후 다시 시도해주세요.",
        ),
      );
      return;
    }

    setSent(true);
  }

  return (
    <>
      {error && <Toast message={error} onClose={closeToast} />}
      {/* noValidate: 브라우저 기본 말풍선 대신 한국어 토스트로 오류를 알림 */}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <AuthField
          label="이메일"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <button
          type="submit"
          disabled={!email || pending}
          className={primaryButtonClass}
        >
          {pending ? "발송 중..." : "비밀번호 리셋 링크 발송"}
        </button>
        {/* 가입 여부가 드러나지 않도록 가입되지 않은 이메일에도 같은 안내를 보여줌 */}
        {sent && (
          <p role="status" className="text-sm leading-[1.4] text-[var(--text-sub)]">
            가입된 이메일이라면 재설정 링크를 보냈습니다. 지금 사용 중인
            브라우저에서 메일의 링크를 열어주세요.
          </p>
        )}
      </form>
    </>
  );
}
