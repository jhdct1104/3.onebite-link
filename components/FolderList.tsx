import type { Folder } from "@/lib/data";
import DeleteFolderButton from "./DeleteFolderButton";
import EditFolderButton from "./EditFolderButton";
import SidebarLink from "./SidebarLink";

type Props = {
  folders: Folder[];
  pathname: string | null;
};

export default function FolderList({ folders, pathname }: Props) {
  return (
    <ul className="flex flex-col gap-0.5">
      {folders.map((folder) => {
        const href = `/folder/${folder.id}`;
        return (
          <li key={folder.id} className="folder-item relative">
            <SidebarLink
              href={href}
              label={folder.name}
              active={pathname === href}
              className="pr-18"
            />
            <div className="absolute top-1/2 right-1 flex -translate-y-1/2">
              <EditFolderButton folder={folder} />
              <DeleteFolderButton folder={folder} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
