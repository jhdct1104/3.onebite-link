"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState, type FormEvent } from "react";
import { getAuthErrorMessage } from "@/lib/authError";
import { createClient } from "@/utils/supabase/client";
import AuthField from "./AuthField";
import { primaryButtonClass } from "./buttonStyles";
import Toast from "./Toast";

export default function SignupForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const closeToast = useCallback(() => setError(""), []);

  const filled = email !== "" && password !== "" && passwordConfirm !== "";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!filled || pending) return;

    if (password !== passwordConfirm) {
      setError("비밀번호가 일치하지 않습니다.");
      return;
    }

    setError("");
    setPending(true);

    const { data, error: signUpError } = await createClient().auth.signUp({
      email,
      password,
    });

    if (signUpError) {
      setError(
        getAuthErrorMessage(
          signUpError,
          "회원가입에 실패했습니다. 잠시 후 다시 시도해주세요.",
        ),
      );
      setPending(false);
      return;
    }

    // 이메일 인증을 켠 프로젝트는 이미 가입된 이메일에도 오류 없이
    // identities가 빈 사용자를 돌려준다.
    if (data.user?.identities?.length === 0) {
      setError("이미 가입된 이메일입니다.");
      setPending(false);
      return;
    }

    // 이전 페이지의 상태는 유지되므로 비밀번호가 남지 않도록 비움
    setEmail("");
    setPassword("");
    setPasswordConfirm("");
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
          autoComplete="new-password"
          placeholder="비밀번호를 입력하세요"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <AuthField
          label="비밀번호 확인"
          type="password"
          autoComplete="new-password"
          placeholder="비밀번호를 다시 입력하세요"
          value={passwordConfirm}
          onChange={(event) => setPasswordConfirm(event.target.value)}
        />
        <button
          type="submit"
          disabled={!filled || pending}
          className={primaryButtonClass}
        >
          {pending ? "가입 중..." : "회원가입"}
        </button>
      </form>
    </>
  );
}
