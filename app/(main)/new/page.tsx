import type { Metadata } from "next";
import NewLinkForm from "@/components/NewLinkForm";
import PageTitle from "@/components/PageTitle";

export const metadata: Metadata = {
  title: "새 링크",
  description: "새 링크를 저장하고 폴더에 정리하세요.",
};

export default function NewLinkPage() {
  return (
    <div className="mx-auto w-full max-w-lg">
      <PageTitle title="새 링크" />
      <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6">
        <NewLinkForm />
      </div>
    </div>
  );
}
