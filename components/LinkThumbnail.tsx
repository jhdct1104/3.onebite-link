"use client";

import { useState } from "react";

export default function LinkThumbnail({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);

  // 불러올 수 없는 이미지는 숨김
  if (failed) return null;

  return (
    // 임의의 외부 도메인 이미지라서 next/image 대신 img를 사용
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="mb-2 aspect-[1.91/1] w-full rounded-md bg-[var(--hover-bg)] object-cover"
    />
  );
}
