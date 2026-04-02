import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

function parseBasicAuth(header: string | null): { user: string; pass: string } | null {
  if (!header?.startsWith("Basic ")) return null;
  try {
    const decoded = atob(header.slice(6));
    const i = decoded.indexOf(":");
    if (i < 0) return null;
    return { user: decoded.slice(0, i), pass: decoded.slice(i + 1) };
  } catch {
    return null;
  }
}

export function middleware(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/studio")) {
    return NextResponse.next();
  }

  const user = process.env.STUDIO_BASIC_USER;
  const pass = process.env.STUDIO_BASIC_PASSWORD;

  if (!user || !pass) {
    if (process.env.NODE_ENV === "production") {
      return new NextResponse("Studio access is not configured.", { status: 503 });
    }
    return NextResponse.next();
  }

  const creds = parseBasicAuth(request.headers.get("authorization"));
  if (creds && creds.user === user && creds.pass === pass) {
    return NextResponse.next();
  }

  return new NextResponse("Authentication required.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="CoDre-X Studio"' },
  });
}

export const config = {
  matcher: ["/studio", "/studio/:path*"],
};
