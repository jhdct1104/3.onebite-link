import type { Metadata } from "next";
import AuthSwitchLink from "@/components/AuthSwitchLink";
import ForgotPasswordForm from "@/components/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "비밀번호 찾기",
  description: "이메일로 비밀번호 재설정 링크를 받으세요.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="sr-only">비밀번호 찾기</h1>
      <ForgotPasswordForm />
      <AuthSwitchLink
        message="비밀번호가 기억나셨나요?"
        href="/login"
        label="로그인"
      />
    </div>
  );
}
