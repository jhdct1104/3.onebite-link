"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import kakaoLoginImage from "@/public/kakao_login_large_wide.png";
import { getAuthErrorMessage } from "@/lib/authError";
import { createClient } from "@/utils/supabase/client";
import Toast from "./Toast";

export default function KakaoLoginButton() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const closeToast = useCallback(() => setError(""), []);

  // 카카오 화면에서 뒤로 가기로 돌아오면 버튼을 다시 누를 수 있게 한다.
  useEffect(() => {
    const reset = () => setPending(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  async function handleClick() {
    setError("");
    setPending(true);

    // 성공하면 카카오 로그인 화면으로 이동한다.
    const { error: oauthError } = await createClient().auth.signInWithOAuth({
      provider: "kakao",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });

    if (oauthError) {
      setError(
        getAuthErrorMessage(
          oauthError,
          "카카오 로그인에 실패했습니다. 잠시 후 다시 시도해주세요.",
        ),
      );
      setPending(false);
    }
  }

  return (
    <>
      {error && <Toast message={error} onClose={closeToast} />}
      <button
        type="button"
        onClick={handleClick}
        disabled={pending}
        className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Image
          src={kakaoLoginImage}
          alt="카카오 로그인"
          sizes="360px"
          loading="eager"
          className="h-auto w-full"
        />
      </button>
    </>
  );
}
