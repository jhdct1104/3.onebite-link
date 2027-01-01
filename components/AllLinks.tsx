"use client";

import { useLinks } from "@/lib/linkStore";
import LinkGrid from "./LinkGrid";
import PageTitle from "./PageTitle";

export default function AllLinks() {
  const links = useLinks();

  // 불러오기 전에는 빈 목록 안내가 보이지 않도록 대기
  if (!links) return null;

  return (
    <>
      <PageTitle title="All" count={links.length} />
      <LinkGrid links={links} />
    </>
  );
}
