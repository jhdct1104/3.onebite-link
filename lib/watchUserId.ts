import { createClient } from "@/utils/supabase/client";

// 로그인한 사용자가 정해지거나 바뀔 때마다 알림. 로그아웃 상태는 null
export function watchUserId(onChange: (userId: string | null) => void) {
  let current: string | null = null;

  createClient().auth.onAuthStateChange((_event, session) => {
    const next = session?.user.id ?? null;
    // 토큰 갱신이나 탭 복귀처럼 계정이 그대로인 이벤트는 무시
    if (next === current) return;
    current = next;
    // 콜백 안에서 Supabase를 바로 호출하면 교착될 수 있어 다음 틱으로 미룸
    setTimeout(() => onChange(next), 0);
  });
}
