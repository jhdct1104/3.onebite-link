import Link from "next/link";
import { primaryButtonClass } from "./buttonStyles";

export default function NewLinkButton() {
  return (
    <Link href="/new" className={primaryButtonClass}>
      + 새 링크
    </Link>
  );
}
