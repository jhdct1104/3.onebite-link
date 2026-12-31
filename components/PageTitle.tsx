type Props = {
  title: string;
  count?: number;
};

export default function PageTitle({ title, count }: Props) {
  return (
    <div className="mb-8 flex items-baseline gap-3">
      <h1 className="text-[30px] leading-[1.2] font-bold">{title}</h1>
      {count !== undefined && (
        <span className="text-sm text-[var(--text-sub)]">{count}개의 링크</span>
      )}
    </div>
  );
}
