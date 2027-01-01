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
