import type { Folder } from "@/lib/data";
import FolderList from "./FolderList";
import SidebarLink from "./SidebarLink";

type Props = {
  folders: Folder[];
  // null이면 아무 항목도 강조하지 않음
  pathname: string | null;
};

export default function Sidebar({ folders, pathname }: Props) {
  return (
    <aside className="shrink-0 border-b border-[var(--border)] p-2 md:w-60 md:border-r md:border-b-0">
      <nav aria-label="폴더" className="flex flex-col gap-0.5">
        <SidebarLink href="/" label="All" active={pathname === "/"} />
        <FolderList folders={folders} pathname={pathname} />
      </nav>
    </aside>
  );
}
