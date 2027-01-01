import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import AuthSwitchLink from "@/components/AuthSwitchLink";
import KakaoLoginButton from "@/components/KakaoLoginButton";
import LoginForm from "@/components/LoginForm";
import OAuthErrorToast from "@/components/OAuthErrorToast";

export const metadata: Metadata = {
  title: "로그인 | 한입 링크",
};

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="sr-only">로그인</h1>
      <LoginForm />
      <KakaoLoginButton />
      <Suspense>
        <OAuthErrorToast />
      </Suspense>
      <Link
        href="/forgot-password"
        className="self-center text-sm leading-[1.4] text-[var(--accent)] hover:underline"
      >
        비밀번호 찾기
      </Link>
      <AuthSwitchLink message="계정이 없으신가요?" href="/signup" label="회원가입" />
    </div>
  );
}
