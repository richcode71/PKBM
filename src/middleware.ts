import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const authToken = request.cookies.get("auth_token");

    // Protect /registration
    if (request.nextUrl.pathname.startsWith("/registration")) {
        if (!authToken || authToken.value !== "authenticated") {
            // Not authenticated, redirect to login
            return NextResponse.redirect(new URL("/login", request.url));
        }
    }

    // Redirect authenticated users away from login
    if (request.nextUrl.pathname.startsWith("/login")) {
        if (authToken && authToken.value === "authenticated") {
            return NextResponse.redirect(new URL("/registration", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/registration/:path*", "/login"],
};
