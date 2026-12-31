"use client";

import type { Folder } from "@/lib/data";
import FolderSelect from "./FolderSelect";
import LinkInput from "./LinkInput";
import SaveButton from "./SaveButton";

export default function NewLinkForm({ folders }: { folders: Folder[] }) {
  return (
    // 저장 기능은 아직 없으므로 페이지 새로고침만 막음
    <form
      onSubmit={(event) => event.preventDefault()}
      className="flex flex-col gap-5"
    >
      <LinkInput />
      <FolderSelect folders={folders} />
      <SaveButton />
    </form>
  );
}
