import type { Metadata } from "next";
import AuthSwitchLink from "@/components/AuthSwitchLink";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "회원가입 | 한입 링크",
};

export default function SignupPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="sr-only">회원가입</h1>
      <SignupForm />
      <AuthSwitchLink message="이미 계정이 있으신가요?" href="/login" label="로그인" />
    </div>
  );
}
