"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState, type FormEvent } from "react";
import { getAuthErrorMessage } from "@/lib/authError";
import { createClient } from "@/utils/supabase/client";
import AuthField from "./AuthField";
import { primaryButtonClass } from "./buttonStyles";
import Toast from "./Toast";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const closeToast = useCallback(() => setError(""), []);

  const filled = email !== "" && password !== "";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!filled || pending) return;

    setError("");
    setPending(true);

    const { error: signInError } =
      await createClient().auth.signInWithPassword({ email, password });

    if (signInError) {
      setError(
        getAuthErrorMessage(
          signInError,
          "로그인에 실패했습니다. 잠시 후 다시 시도해주세요.",
        ),
      );
      setPending(false);
      return;
    }

    // 이전 페이지의 상태는 유지되므로 비밀번호가 남지 않도록 비움
    setEmail("");
    setPassword("");
    setPending(false);
    router.push("/");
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
        <AuthField
          label="비밀번호"
          type="password"
          autoComplete="current-password"
          placeholder="비밀번호를 입력하세요"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <button
          type="submit"
          disabled={!filled || pending}
          className={primaryButtonClass}
        >
          {pending ? "로그인 중..." : "로그인"}
        </button>
      </form>
    </>
  );
}
