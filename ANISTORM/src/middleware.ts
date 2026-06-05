import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/stream")) {
    const authHeader = request.headers.get("INTERNAL_KEY");
    const internalKey = process.env.INTERNAL_KEY;

    if (!internalKey || authHeader !== internalKey) {
      return NextResponse.json(
        { error: "Unauthorized direct access to stream API" },
        { status: 401 }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/api/:path*",
};
