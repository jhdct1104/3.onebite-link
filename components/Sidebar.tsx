import Link from "next/link";
import type { Folder } from "@/lib/data";
import FolderList from "./FolderList";
import LogoutButton from "./LogoutButton";
import SidebarLink from "./SidebarLink";

type Props = {
  folders: Folder[];
  // null이면 아무 항목도 강조하지 않음
  pathname: string | null;
};

export default function Sidebar({ folders, pathname }: Props) {
  return (
    // 화면이 길어져도 로그아웃 버튼이 보이도록 헤더(h-12) 아래에 고정
    <aside className="flex shrink-0 flex-col gap-2 border-b border-[var(--border)] p-2 md:sticky md:top-12 md:h-[calc(100dvh-3rem)] md:w-60 md:self-start md:border-r md:border-b-0">
      <nav
        aria-label="폴더"
        className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto"
      >
        <SidebarLink href="/" label="All" active={pathname === "/"} />
        <FolderList folders={folders} pathname={pathname} />
      </nav>
      <LogoutButton />
      <Link
        href="/privacy"
        className="px-3 text-xs text-[var(--text-sub)] hover:underline"
      >
        개인정보 처리방침
      </Link>
    </aside>
  );
}
