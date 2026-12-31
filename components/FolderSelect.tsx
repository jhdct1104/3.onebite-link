import type { Folder } from "@/lib/data";
import { fieldClass } from "./formStyles";

export default function FolderSelect({ folders }: { folders: Folder[] }) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium">
      폴더
      <select name="folderId" required defaultValue="" className={fieldClass}>
        <option value="" disabled>
          폴더를 선택하세요
        </option>
        {folders.map((folder) => (
          <option key={folder.id} value={folder.id}>
            {folder.name}
          </option>
        ))}
      </select>
    </label>
  );
}
