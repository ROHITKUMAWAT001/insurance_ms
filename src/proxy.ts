import { NextRequest, NextResponse } from "next/server";
import { verifyToken, SESSION_COOKIE_NAME } from "@/lib/auth";

const ROLE_HOME: Record<string, string> = {
  ADMIN: "/admin",
  AGENT: "/agent",
  CUSTOMER: "/dashboard",
};

const PROTECTED_PREFIXES = ["/dashboard", "/agent", "/admin"];

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));
  const isAuthPage = pathname === "/login" || pathname === "/signup";

  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? verifyTokenEdge(token) : null;

  if (isProtected) {
    if (!session) {
      const url = req.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
    if (pathname.startsWith("/admin") && session.role !== "ADMIN") {
      const url = req.nextUrl.clone();
      url.pathname = ROLE_HOME[session.role] || "/dashboard";
      return NextResponse.redirect(url);
    }
    if (pathname.startsWith("/agent") && !["AGENT", "ADMIN"].includes(session.role)) {
      const url = req.nextUrl.clone();
      url.pathname = ROLE_HOME[session.role] || "/dashboard";
      return NextResponse.redirect(url);
    }
  }

  if (isAuthPage && session) {
    const url = req.nextUrl.clone();
    url.pathname = ROLE_HOME[session.role] || "/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

function verifyTokenEdge(token: string) {
  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/agent/:path*", "/admin/:path*", "/login", "/signup"],
};


