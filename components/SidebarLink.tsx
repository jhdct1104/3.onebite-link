import Link from "next/link";

type Props = {
  href: string;
  label: string;
  active: boolean;
  className?: string;
};

export default function SidebarLink({
  href,
  label,
  active,
  className = "px-3",
}: Props) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`item-hover block w-full truncate rounded-md py-1.5 pl-3 text-left text-sm ${
        active ? "font-semibold" : "text-[var(--text-sub)]"
      } ${className}`}
    >
      {label}
    </Link>
  );
}
