import type { Metadata } from "next";
import AuthSwitchLink from "@/components/AuthSwitchLink";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "로그인 | 한입 링크",
};

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="sr-only">로그인</h1>
      <LoginForm />
      <AuthSwitchLink message="계정이 없으신가요?" href="/signup" label="회원가입" />
    </div>
  );
}
