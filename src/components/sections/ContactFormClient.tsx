"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { useState } from "react";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { submitContactForm } from "@/app/actions"; // We will create this

const formSchema = z.object({
    email: z.string().email({ message: "Invalid email address" }),
    phone: z.string().optional(),
    subject: z.string().min(5, { message: "Subject must be at least 5 characters" }),
    message: z.string().min(10, { message: "Message must be at least 10 characters" }),
});

export type ContactFormData = z.infer<typeof formSchema>;

export function ContactFormClient() {
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
    const [errorMsg, setErrorMsg] = useState("");

    const form = useForm<ContactFormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            phone: "",
            subject: "",
            message: "",
        },
    });

    async function onSubmit(values: ContactFormData) {
        setStatus("submitting");
        try {
            const result = await submitContactForm(values);
            if (result.success) {
                setStatus("success");
                form.reset();
            } else {
                setStatus("error");
                setErrorMsg(result.message || "Something went wrong.");
            }
        } catch (error) {
            setStatus("error");
            setErrorMsg("Failed to send message.");
        }
    }

    if (status === "success") {
        return (
            <div className="bg-zinc-900/50 border border-green-500/20 rounded-xl p-8 text-center animate-in fade-in zoom-in">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 text-green-500 mb-4">
                    <CheckCircle className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-muted-foreground mb-6">
                    Thanks for reaching out. I'll get back to you as soon as possible.
                </p>
                <Button onClick={() => setStatus("idle")} variant="default">
                    Send Another
                </Button>
            </div>
        );
    }

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        Email
                    </label>
                    <Input id="email" placeholder="you@example.com" {...form.register("email")} />
                    {form.formState.errors.email && (
                        <p className="text-destructive text-xs">{form.formState.errors.email.message}</p>
                    )}
                </div>
                <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        Phone (Optional)
                    </label>
                    <Input id="phone" placeholder="+1 (555) 000-0000" {...form.register("phone")} />
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Subject
                </label>
                <Input id="subject" placeholder="Project Inquiry..." {...form.register("subject")} />
                {form.formState.errors.subject && (
                    <p className="text-destructive text-xs">{form.formState.errors.subject.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Message
                </label>
                <Textarea
                    id="message"
                    placeholder="Tell me about your project..."
                    className="min-h-[150px]"
                    {...form.register("message")}
                />
                {form.formState.errors.message && (
                    <p className="text-destructive text-xs">{form.formState.errors.message.message}</p>
                )}
            </div>

            {status === "error" && (
                <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md flex items-center">
                    <AlertCircle className="h-4 w-4 mr-2" />
                    {errorMsg}
                </div>
            )}

            <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"}>
                {status === "submitting" ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                    </>
                ) : (
                    "Send Message"
                )}
            </Button>
        </form>
    );
}
