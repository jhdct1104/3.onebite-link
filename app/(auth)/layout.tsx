import Link from "next/link";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-10">
      <div className="flex w-full max-w-[360px] flex-col gap-8">
        <Link href="/" className="self-center text-[30px] leading-[1.2] font-bold">
          한입 링크
        </Link>
        {children}
      </div>
    </main>
  );
}
