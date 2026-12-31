import type { Folder } from "@/lib/data";
import { fieldClass } from "./formStyles";

type Props = {
  folders: Folder[];
  defaultValue?: string;
};

export default function FolderSelect({ folders, defaultValue = "" }: Props) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium">
      폴더
      <span className="relative block">
        <select
          name="folderId"
          required
          defaultValue={defaultValue}
          className={`${fieldClass} appearance-none pr-10`}
        >
          <option value="" disabled>
            폴더를 선택하세요
          </option>
          {folders.map((folder) => (
            <option key={folder.id} value={folder.id}>
              {folder.name}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[var(--text-sub)]"
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </span>
    </label>
  );
}
