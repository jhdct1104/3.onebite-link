import type { Folder } from "@/lib/data";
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
          <li key={folder.id}>
            <SidebarLink
              href={href}
              label={folder.name}
              active={pathname === href}
            />
          </li>
        );
      })}
    </ul>
  );
}
