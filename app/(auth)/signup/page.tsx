import type { Metadata } from "next";
import Link from "next/link";
import AuthSwitchLink from "@/components/AuthSwitchLink";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "회원가입",
  description: "회원가입하고 나만의 링크 모음을 만들어 보세요.",
};

export default function SignupPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="sr-only">회원가입</h1>
      <SignupForm />
      <AuthSwitchLink message="이미 계정이 있으신가요?" href="/login" label="로그인" />
      <Link
        href="/privacy"
        className="self-center text-sm leading-[1.4] text-[var(--text-sub)] hover:underline"
      >
        개인정보 처리방침
      </Link>
    </div>
  );
}
