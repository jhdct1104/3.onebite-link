import type { LinkItem } from "@/lib/data";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-full flex-col gap-2 rounded-xl border border-foreground/10 p-4 transition hover:border-foreground/30 hover:shadow-md"
    >
      <h2 className="truncate font-semibold">{link.title}</h2>
      <p className="line-clamp-2 text-sm text-foreground/60">
        {link.description}
      </p>
      <span className="mt-auto truncate pt-2 text-xs text-foreground/40">
        {new URL(link.url).hostname}
      </span>
    </a>
  );
}
