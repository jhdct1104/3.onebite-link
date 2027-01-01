import Link from "next/link";

type Props = {
  message: string;
  href: "/login" | "/signup";
  label: string;
};

export default function AuthSwitchLink({ message, href, label }: Props) {
  return (
    <p className="text-center text-sm leading-[1.4] text-[var(--text-sub)]">
      {message}{" "}
      <Link href={href} className="text-[var(--accent)] hover:underline">
        {label}
      </Link>
    </p>
  );
}
