"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { socialLinks } from "@/lib/constants";

export function Footer() {
    const pathname = usePathname();
    const currentYear = new Date().getFullYear();

    if (pathname?.startsWith("/adminaccess")) return null;

    return (
        <footer className="bg-zinc-950 border-t border-white/5 py-12">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-2xl font-bold tracking-tight mb-4 block">
                            Karim<span className="text-primary"> Lazaar</span>
                        </Link>
                        <p className="text-muted-foreground max-w-xs">
                            Designing and building premium digital experiences for forward-thinking companies.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Navigation</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                            <li><Link href="/#work" className="hover:text-primary transition-colors">Work</Link></li>
                            <li><Link href="/articles" className="hover:text-primary transition-colors">Articles</Link></li>
                            <li><Link href="/#contact" className="hover:text-primary transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Connect</h4>
                        <div className="flex space-x-4">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <Link
                                        key={social.label}
                                        href={social.href}
                                        className="text-muted-foreground hover:text-white transition-colors"
                                        target={social.href.startsWith("mailto") ? undefined : "_blank"}
                                        rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                                        aria-label={social.label}
                                    >
                                        <Icon size={20} />
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
                    <p suppressHydrationWarning>&copy; {currentYear} Karim Lazaar. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-white">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
