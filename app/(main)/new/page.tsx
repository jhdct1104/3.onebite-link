import type { Metadata } from "next";
import NewLinkForm from "@/components/NewLinkForm";
import PageTitle from "@/components/PageTitle";
import { folders } from "@/lib/data";

export const metadata: Metadata = {
  title: "새 링크 | 한입 링크",
};

export default function NewLinkPage() {
  return (
    <div className="mx-auto w-full max-w-lg">
      <PageTitle title="새 링크" />
      <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6">
        <NewLinkForm folders={folders} />
      </div>
    </div>
  );
}
