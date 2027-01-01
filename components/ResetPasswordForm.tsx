"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { getAuthErrorMessage } from "@/lib/authError";
import { createClient } from "@/utils/supabase/client";
import AuthField from "./AuthField";
import { primaryButtonClass } from "./buttonStyles";
import Toast from "./Toast";

export default function ResetPasswordForm() {
  // undefined: 링크 확인 중, null: 사용할 수 없는 링크
  const [account, setAccount] = useState<string | null>();
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const closeToast = useCallback(() => setError(""), []);

  const filled = password !== "" && passwordConfirm !== "";

  useEffect(() => {
    async function checkLink() {
      const { auth } = createClient();
      // 주소에 담긴 code를 세션으로 교환한 결과. 만료된 링크는 오류가 된다.
      const { error: linkError } = await auth.initialize();
      const { data } = await auth.getSession();
      setAccount(linkError ? null : (data.session?.user.email ?? null));
    }
    checkLink();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!filled || pending) return;

    if (password !== passwordConfirm) {
      setError("비밀번호가 일치하지 않습니다.");
      return;
    }

    setError("");
    setPending(true);

    const { error: updateError } = await createClient().auth.updateUser({
      password,
    });

    if (updateError) {
      setError(
        getAuthErrorMessage(
          updateError,
          "비밀번호를 변경하지 못했습니다. 잠시 후 다시 시도해주세요.",
        ),
      );
      setPending(false);
      return;
    }

    // 로그인 전에 받아둔 리다이렉트 결과가 재사용되지 않도록 새로 불러옴
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/");
  }

  if (account === undefined) {
    return (
      <p className="text-center text-sm text-[var(--text-sub)]">
        링크를 확인하는 중...
      </p>
    );
  }

  if (account === null) {
    return (
      <p className="text-center text-sm leading-[1.4] text-[var(--text-sub)]">
        만료되었거나 사용할 수 없는 링크입니다.{" "}
        <Link
          href="/forgot-password"
          className="text-[var(--accent)] hover:underline"
        >
          링크 다시 받기
        </Link>
      </p>
    );
  }

  return (
    <>
      {error && <Toast message={error} onClose={closeToast} />}
      {/* noValidate: 브라우저 기본 말풍선 대신 한국어 토스트로 오류를 알림 */}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <p className="text-center text-sm leading-[1.4] text-[var(--text-sub)]">
          {account} 계정의 새 비밀번호를 입력하세요.
        </p>
        <AuthField
          label="새 비밀번호"
          type="password"
          autoComplete="new-password"
          placeholder="새 비밀번호를 입력하세요"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <AuthField
          label="새 비밀번호 확인"
          type="password"
          autoComplete="new-password"
          placeholder="새 비밀번호를 다시 입력하세요"
          value={passwordConfirm}
          onChange={(event) => setPasswordConfirm(event.target.value)}
        />
        <button
          type="submit"
          disabled={!filled || pending}
          className={primaryButtonClass}
        >
          {pending ? "변경 중..." : "비밀번호 변경"}
        </button>
      </form>
    </>
  );
}
