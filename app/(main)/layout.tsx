import { Suspense } from "react";
import ActiveSidebar from "@/components/ActiveSidebar";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { folders } from "@/lib/data";

export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <div className="flex flex-1 flex-col md:flex-row">
        {/* 빌드 시점에 주소를 알 수 없는 경로에서는 강조 없는 사이드바를 먼저 표시 */}
        <Suspense fallback={<Sidebar folders={folders} pathname={null} />}>
          <ActiveSidebar folders={folders} />
        </Suspense>
        <main className="min-w-0 flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </>
  );
}
