import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder-project.supabase.co",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key",
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(
          cookiesToSet: { name: string; value: string; options: CookieOptions }[]
        ) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const url = request.nextUrl.clone();

  const isDashboardRoute =
    url.pathname.startsWith("/overview") ||
    url.pathname.startsWith("/analytics") ||
    url.pathname.startsWith("/clients") ||
    url.pathname.startsWith("/settings");

  const isAuthRoute = url.pathname.startsWith("/login");
  const demoModeCookie = request.cookies.get("meridian_demo_mode");
  const isDemo = demoModeCookie?.value === "true";

  if (!user && !isDemo && isDashboardRoute) {
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if ((user || isDemo) && isAuthRoute) {
    url.pathname = "/overview";
    return NextResponse.redirect(url);
  }

  if ((user || isDemo) && url.pathname === "/") {
    url.pathname = "/overview";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
