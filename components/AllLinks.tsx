"use client";

import { useLinks } from "@/lib/linkStore";
import LinkGrid from "./LinkGrid";
import PageTitle from "./PageTitle";

export default function AllLinks() {
  const links = useLinks();

  return (
    <>
      <PageTitle title="All" count={links.length} />
      <LinkGrid links={links} />
    </>
  );
}
