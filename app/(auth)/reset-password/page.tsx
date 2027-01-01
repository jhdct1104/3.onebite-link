import type { Metadata } from "next";
import ResetPasswordForm from "@/components/ResetPasswordForm";

export const metadata: Metadata = {
  title: "비밀번호 재설정 | 한입 링크",
};

export default function ResetPasswordPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="sr-only">비밀번호 재설정</h1>
      <ResetPasswordForm />
    </div>
  );
}
