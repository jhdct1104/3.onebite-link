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
      className={`item-hover block w-full truncate rounded-md px-3 py-1.5 text-left text-sm ${
        active ? "font-semibold" : "text-[var(--text-sub)]"
      }`}
    >
      {label}
    </Link>
  );
}
