import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// 인덱스, 폴더별, 새 링크 페이지는 로그인해야 접근할 수 있다.
const isProtectedPath = (pathname: string) =>
  pathname === "/" || pathname === "/new" || pathname.startsWith("/folder/");

// 로그인한 사용자에게는 보여줄 필요가 없는 페이지
const isGuestOnlyPath = (pathname: string) =>
  pathname === "/login" || pathname === "/signup";

export const updateSession = async (request: NextRequest) => {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl!, supabaseKey!, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options),
        );
        // 인증 쿠키가 담긴 응답이 CDN에 캐시되지 않도록 한다.
        Object.entries(headers).forEach(([key, value]) =>
          supabaseResponse.headers.set(key, value),
        );
      },
    },
  });

  // 이 호출이 만료된 세션을 갱신한다.
  const { data } = await supabase.auth.getClaims();

  const { pathname } = request.nextUrl;
  const redirect = (path: string) => {
    const redirectResponse = NextResponse.redirect(new URL(path, request.url));
    // 갱신되거나 지워진 세션 쿠키와 캐시 방지 헤더를 그대로 전달한다.
    supabaseResponse.cookies
      .getAll()
      .forEach((cookie) => redirectResponse.cookies.set(cookie));
    ["cache-control", "expires", "pragma"].forEach((name) => {
      const value = supabaseResponse.headers.get(name);
      if (value) redirectResponse.headers.set(name, value);
    });
    return redirectResponse;
  };

  if (!data?.claims && isProtectedPath(pathname)) return redirect("/login");
  // 로그인이 유지된 상태에서 로그인 화면이 다시 보이지 않도록 한다.
  if (data?.claims && isGuestOnlyPath(pathname)) return redirect("/");

  return supabaseResponse;
};
