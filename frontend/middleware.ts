import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { resolveHostScope, getRewritePath } from "@/lib/host-routing";

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const host = request.headers.get("host");

  if (["/signup", "/register", "/create-account"].includes(pathname.replace(/\/+$/, ""))) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    return NextResponse.redirect(loginUrl);
  }

  // Determine active experience scope (corporate, services, training)
  const scopeParam = searchParams.get("scope");
  const scope = resolveHostScope(host, scopeParam);

  // Clone headers and inject scope context for Server Components and layouts
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-skilconomy-scope", scope);
  requestHeaders.set("x-skilconomy-host", host || "");
  requestHeaders.set("x-skilconomy-pathname", pathname);

  // Calculate internal rewrite if the host maps to a dedicated route group
  const rewritePath = getRewritePath(scope, pathname);

  if (rewritePath) {
    const rewriteUrl = new URL(rewritePath, request.url);
    // Preserve query parameters
    rewriteUrl.search = request.nextUrl.search;

    return NextResponse.rewrite(rewriteUrl, {
      request: {
        headers: requestHeaders,
      },
    });
  }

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
