"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function LogoutButton() {
  const [pending, setPending] = useState(false);

  async function handleClick() {
    setPending(true);
    // local: 다른 기기의 로그인은 유지한다.
    // 이 기기의 세션은 서버 요청이 실패해도 지워지므로 결과와 관계없이 이동한다.
    await createClient().auth.signOut({ scope: "local" });
    // 이전 사용자의 목록과 화면이 메모리에 남지 않도록 새로 불러옴
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/login");
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      className="item-hover w-full cursor-pointer rounded-md px-3 py-1.5 text-left text-sm text-[var(--text-sub)] disabled:cursor-not-allowed disabled:opacity-40"
    >
      {pending ? "로그아웃 중..." : "로그아웃"}
    </button>
  );
}
