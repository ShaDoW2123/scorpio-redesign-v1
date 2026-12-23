import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname === "/web-hosting-in-Bhubaneswar" ||
    pathname === "/web-hosting-in-Bhubaneswar.php"
  ) {
    const target = request.nextUrl.clone();
    target.pathname = "/web-hosting-in-bhubaneswar";
    return NextResponse.redirect(target, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/web-hosting-in-Bhubaneswar", "/web-hosting-in-Bhubaneswar.php"],
};
