import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

import { signSession, verifySession, SESSION_COOKIE_NAME } from "./session";
export { SESSION_COOKIE_NAME, verifySession, signSession };

export async function loginAdmin() {
    // Create session
    const token = await signSession({ role: "admin" });

    // Set cookie
    (await cookies()).set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24 // 1 day
    });
}

export async function logoutAdmin() {
    (await cookies()).delete(SESSION_COOKIE_NAME);
}

export async function getSession() {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;
    return await verifySession(token);
}
