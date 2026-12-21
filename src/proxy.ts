import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { resolveRoute } from "@/i18n/routing";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const decision = resolveRoute(pathname);

  if (decision.type === "redirect") {
    return NextResponse.redirect(new URL(decision.pathname + search, request.url), 308);
  }
  if (decision.type === "rewrite") {
    return NextResponse.rewrite(new URL(decision.pathname + search, request.url));
  }
  return NextResponse.next();
}

export const config = {
  // Skip API routes, Next internals and anything with a file extension (robots.txt, images, ...).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
