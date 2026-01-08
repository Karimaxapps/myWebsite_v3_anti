import { SignJWT, jwtVerify } from "jose";

const secretKey = process.env.JWT_SECRET || "super-secret-key-change-me";
const key = new TextEncoder().encode(secretKey);

export const SESSION_COOKIE_NAME = "admin_session";

export async function signSession(payload: any) {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("24h")
        .sign(key);
}

export async function verifySession(token: string) {
    try {
        const { payload } = await jwtVerify(token, key, {
            algorithms: ["HS256"],
        });
        return payload;
    } catch (error) {
        return null;
    }
}
