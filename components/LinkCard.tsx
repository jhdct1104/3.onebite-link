import type { LinkItem } from "@/lib/data";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-hover flex h-full flex-col gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4"
    >
      <h2 className="truncate text-base font-semibold">{link.title}</h2>
      <p className="line-clamp-2 text-sm leading-[1.4] text-[var(--text-sub)]">
        {link.description}
      </p>
      <div className="mt-auto pt-3">
        <span className="inline-block max-w-full truncate rounded bg-[var(--hover-bg)] px-2 py-0.5 align-top text-[13px]">
          {new URL(link.url).hostname}
        </span>
      </div>
    </a>
  );
}
