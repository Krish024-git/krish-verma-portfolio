import { NextRequest, NextResponse } from "next/server";

const ADMIN_COOKIE = "kv_admin_token";

export function middleware(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE)?.value;

  if (req.nextUrl.pathname.startsWith("/admin/dashboard") && !token) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  if (req.nextUrl.pathname.startsWith("/api/admin") && !token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/dashboard/:path*", "/api/admin/:path*"]
};
