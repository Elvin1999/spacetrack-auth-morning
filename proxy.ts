import { NextRequest, NextResponse } from "next/server";

import { COOKIE_NAME, verifyToken } from "@/lib/jwt";

export async function proxy(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;

  const session = await verifyToken(token);

  if (!session) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  return NextResponse.next();
}
//protected route
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
  ],
};