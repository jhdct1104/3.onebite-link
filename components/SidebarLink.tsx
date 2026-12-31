import Link from "next/link";

type Props = {
  href: string;
  label: string;
  active: boolean;
};

export default function SidebarLink({ href, label, active }: Props) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`block w-full truncate rounded-lg px-3 py-2 text-left text-sm transition-colors ${
        active ? "bg-foreground/10 font-semibold" : "hover:bg-foreground/5"
      }`}
    >
      {label}
    </Link>
  );
}
