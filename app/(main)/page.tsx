import LinkGrid from "@/components/LinkGrid";
import PageTitle from "@/components/PageTitle";
import { links } from "@/lib/data";

export default function Home() {
  return (
    <>
      <PageTitle title="All" count={links.length} />
      <LinkGrid links={links} />
    </>
  );
}
