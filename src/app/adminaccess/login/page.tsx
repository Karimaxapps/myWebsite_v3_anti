"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Loader2, Lock } from "lucide-react";
import { loginAction } from "./actions"; // We will create this

export default function LoginPage() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();
    const { register, handleSubmit } = useForm();

    const onSubmit = async (data: any) => {
        setLoading(true);
        setError("");

        try {
            const result = await loginAction(data);
            if (result.success) {
                router.push("/adminaccess");
            } else {
                setError(result.error || "Login failed");
            }
        } catch (e: any) {
            setError("An error occurred: " + (e.message || "Unknown error"));
            console.error("Login submission error:", e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center container px-4 bg-background">
            <div className="w-full max-w-sm space-y-8 bg-card border border-border p-8 rounded-xl shadow-2xl">
                <div className="text-center">
                    <div className="mx-auto h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                        <Lock className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight">Admin Access</h2>
                    <p className="text-sm text-muted-foreground mt-2">
                        Enter your credentials to continue.
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Username</label>
                        <Input {...register("username")} required placeholder="admin" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Password</label>
                        <Input {...register("password")} type="password" required placeholder="••••••••" />
                    </div>

                    {error && (
                        <div className="text-destructive text-sm text-center bg-destructive/10 p-2 rounded">
                            {error}
                        </div>
                    )}

                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign In"}
                    </Button>
                </form>
            </div>
        </div>
    );
}
