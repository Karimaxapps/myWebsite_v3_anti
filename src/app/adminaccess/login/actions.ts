"use server";

import { compare } from "bcryptjs";
import { loginAdmin } from "@/lib/auth";

export async function loginAction(data: any) {
    const { username, password } = data;

    const ADMIN_USERNAME = "admin";
    const PASSWORD = "password";

    console.log(`[AUTH] Login attempt for username: ${username}`);

    try {
        if (username === ADMIN_USERNAME && password === PASSWORD) {
            console.log(`[AUTH] Credentials matched for ${username}`);
            await loginAdmin();
            console.log(`[AUTH] Session signed and set for ${username}`);
            return { success: true };
        }
    } catch (error: any) {
        console.error(`[AUTH] Error in loginAction:`, error);
        return { success: false, error: "Authentication system error" };
    }

    console.log(`[AUTH] Login failed for ${username} - invalid credentials`);
    return { success: false, error: "Invalid credentials" };
}
