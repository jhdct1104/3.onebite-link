"use client";

import { usePathname } from "next/navigation";
import { useFolders } from "@/lib/folderStore";
import Sidebar from "./Sidebar";

export default function ActiveSidebar() {
  return <Sidebar folders={useFolders()} pathname={usePathname()} />;
}
