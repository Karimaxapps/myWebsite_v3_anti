"use server";

import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import nodemailer from "nodemailer"; // Ensure installed types

const contactSchema = z.object({
    email: z.string().email(),
    phone: z.string().optional(),
    subject: z.string().min(5),
    message: z.string().min(10),
});

export async function submitContactForm(data: z.infer<typeof contactSchema>) {
    const result = contactSchema.safeParse(data);

    if (!result.success) {
        return { success: false, message: "Invalid input" };
    }

    const { email, phone, subject, message } = result.data;

    try {
        // 1. Save to DB
        await prisma.contactMessage.create({
            data: {
                email,
                phone,
                subject,
                message,
            },
        });

        // 2. Send Email (Simulate or Real)
        // In production, would use env vars for SMTP
        if (process.env.SMTP_HOST) {
            const transporter = nodemailer.createTransport({
                host: process.env.SMTP_HOST,
                port: Number(process.env.SMTP_PORT) || 587,
                secure: false,
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS,
                },
            });

            await transporter.sendMail({
                from: process.env.SMTP_FROM || '"Website" <no-reply@example.com>',
                to: process.env.ADMIN_EMAIL || "admin@example.com",
                subject: `New Contact: ${subject}`,
                text: `From: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`,
            });
        } else {
            console.log("Mock Email Sent:", { email, subject });
        }

        return { success: true };
    } catch (error) {
        console.error("Contact form error:", error);
        return { success: false, message: "Failed to save message. Please try again later." };
    }
}
