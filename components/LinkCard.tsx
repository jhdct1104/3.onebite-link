import type { LinkItem } from "@/lib/data";
import DeleteLinkButton from "./DeleteLinkButton";
import EditLinkButton from "./EditLinkButton";
import LinkThumbnail from "./LinkThumbnail";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    // 버튼은 a 태그 안에 넣을 수 없으므로 카드 위에 겹쳐 배치
    <div className="link-item relative h-full">
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="card-hover flex h-full flex-col gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4"
      >
        {link.thumbnail && <LinkThumbnail src={link.thumbnail} />}
        <h2 className="truncate text-base font-semibold first:pr-20">
          {link.title}
        </h2>
        <p className="line-clamp-2 text-sm leading-[1.4] text-[var(--text-sub)]">
          {link.description}
        </p>
        <div className="mt-auto pt-3">
          <span className="inline-block max-w-full truncate rounded bg-[var(--hover-bg)] px-2 py-0.5 align-top text-[13px]">
            {new URL(link.url).hostname}
          </span>
        </div>
      </a>
      <div className="absolute top-2 right-2 flex gap-1">
        <EditLinkButton link={link} />
        <DeleteLinkButton link={link} />
      </div>
    </div>
  );
}
