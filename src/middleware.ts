import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySession, SESSION_COOKIE_NAME } from "@/lib/session";

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Check if accessing admin routes
    if (pathname.startsWith("/adminaccess")) {
        const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
        const session = token ? await verifySession(token) : null;

        console.log("Middleware check:", { pathname, hasToken: !!token, hasSession: !!session });

        const isLoginPage = pathname === "/adminaccess/login";

        // If no session and not on login page -> Redirect to login
        if (!session && !isLoginPage) {
            return NextResponse.redirect(new URL("/adminaccess/login", request.url));
        }

        // If session exists and on login page -> Redirect to dashboard
        if (session && isLoginPage) {
            return NextResponse.redirect(new URL("/adminaccess", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/adminaccess/:path*"],
};
