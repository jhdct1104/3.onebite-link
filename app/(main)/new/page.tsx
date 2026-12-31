import type { Metadata } from "next";
import NewLinkForm from "@/components/NewLinkForm";
import { folders } from "@/lib/data";

export const metadata: Metadata = {
  title: "새 링크 | 한입 링크",
};

export default function NewLinkPage() {
  return (
    <div className="mx-auto w-full max-w-lg">
      <h1 className="mb-6 text-xl font-bold">새 링크</h1>
      <NewLinkForm folders={folders} />
    </div>
  );
}
