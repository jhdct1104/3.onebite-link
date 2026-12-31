"use client";

import { usePathname } from "next/navigation";
import type { Folder } from "@/lib/data";
import Sidebar from "./Sidebar";

export default function ActiveSidebar({ folders }: { folders: Folder[] }) {
  return <Sidebar folders={folders} pathname={usePathname()} />;
}
