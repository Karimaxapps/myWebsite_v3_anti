"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { LogOut, FileText, Globe } from "lucide-react";
import { logoutAction } from "@/app/adminaccess/auth-actions";
import { useRouter } from "next/navigation";

export function AdminHeader() {
    const router = useRouter();

    const handleLogout = async () => {
        await logoutAction();
    };

    return (
        <header className="border-b border-border bg-card sticky top-0 z-40">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center space-x-6">
                    <Link href="/adminaccess" className="font-bold text-lg flex items-center hover:opacity-80 transition-opacity">
                        <FileText className="mr-2 h-5 w-5 text-primary" /> Admin Dashboard
                    </Link>
                    <nav className="hidden md:flex items-center space-x-1">
                        <Button variant="ghost" size="sm" asChild>
                            <Link href="/">
                                <Globe className="mr-2 h-4 w-4" /> Back to Site
                            </Link>
                        </Button>
                    </nav>
                </div>

                <div className="flex items-center space-x-4">
                    <span className="text-sm text-muted-foreground hidden md:inline">Welcome Admin</span>
                    <Button variant="ghost" size="sm" onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" /> Logout
                    </Button>
                </div>
            </div>
        </header>
    );
}
