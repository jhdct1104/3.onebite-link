import type { Metadata } from "next";
import "./globals.css";

// 공유용 이미지의 절대 주소 기준. 값이 없으면 Next.js 기본값(Vercel 배포 주소, 로컬은 localhost)을 사용
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

// openGraph와 twitter에 제목·설명을 적지 않아야 각 페이지의 title·description이 그대로 쓰인다.
export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "한입 링크",
    template: "%s | 한입 링크",
  },
  description: "링크를 폴더별로 모아보는 북마크 서비스",
  openGraph: {
    type: "website",
    siteName: "한입 링크",
    locale: "ko_KR",
    images: [
      { url: "/thumbnail.png", width: 2400, height: 1260, alt: "한입 링크" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [{ url: "/thumbnail.png", alt: "한입 링크" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
