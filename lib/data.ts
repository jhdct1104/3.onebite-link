export type Folder = {
  id: string;
  name: string;
};

export type LinkItem = {
  id: string;
  folderId: string;
  title: string;
  url: string;
  description: string;
  thumbnail?: string;
};

export const folders: Folder[] = [
  { id: "dev", name: "개발" },
  { id: "design", name: "디자인" },
  { id: "read", name: "읽을거리" },
];

export const links: LinkItem[] = [
  {
    id: "1",
    folderId: "dev",
    title: "Next.js 문서",
    url: "https://nextjs.org/docs",
    description: "Next.js 공식 문서",
  },
  {
    id: "2",
    folderId: "dev",
    title: "React",
    url: "https://react.dev",
    description: "React 공식 사이트",
  },
  {
    id: "3",
    folderId: "dev",
    title: "MDN Web Docs",
    url: "https://developer.mozilla.org",
    description: "웹 표준 기술 레퍼런스",
  },
  {
    id: "4",
    folderId: "design",
    title: "Tailwind CSS",
    url: "https://tailwindcss.com",
    description: "유틸리티 우선 CSS 프레임워크",
  },
  {
    id: "5",
    folderId: "design",
    title: "Figma",
    url: "https://www.figma.com",
    description: "협업 디자인 도구",
  },
  {
    id: "6",
    folderId: "read",
    title: "GeekNews",
    url: "https://news.hada.io",
    description: "개발 · 기술 뉴스 모음",
  },
];
