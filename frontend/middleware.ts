import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { resolveHostScope } from "@/lib/host-routing";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host");
  const scope = resolveHostScope(host);

  // Clone headers and inject current scope context for downstream Server Components
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-skilconomy-scope", scope);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (assets, images)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
