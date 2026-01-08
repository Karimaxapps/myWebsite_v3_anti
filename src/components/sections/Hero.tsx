"use client";

import { motion } from "framer-motion";
import AnimatedGlowingImage from "../ui/AnimatedGlowingImage";
import { socialLinks } from "@/lib/constants";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse-slow" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] animate-float" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.05)_0%,transparent_70%)]" />
            </div>

            <div className="container relative z-10 mx-auto px-4 md:px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left side: Photo with moving light */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative hidden lg:block"
                    >
                        <AnimatedGlowingImage
                            src="/images/karim-lazaar.png"
                            alt="Karim Lazaar"
                            priority
                            className="w-full max-w-[500px]"
                        />
                    </motion.div>

                    {/* Right side: Content */}
                    <div className="text-left lg:pl-8">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1.1]"
                        >
                            Hi, I'm <br />
                            <span className="text-gradient">Karim Lazaar</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-xl leading-relaxed"
                        >
                            From Broadcast Control Rooms to SaaS Dashboards. blend broadcast management, 3D/motion design, and software engineering to build reliable digital products with cinematic UX.
                        </motion.p>

                        <div className="flex flex-wrap gap-5">
                            {socialLinks.map((social, index) => {
                                const Icon = social.icon;
                                return (
                                    <motion.a
                                        key={social.label}
                                        href={social.href}
                                        target={social.href.startsWith("mailto") ? undefined : "_blank"}
                                        rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.4 + (index * 0.1) }}
                                        whileHover={{
                                            y: 4,
                                            x: 4,
                                            boxShadow: "0px 0px 4px 0px rgba(255,255,255,0.05)"
                                        }}
                                        className="w-14 h-14 bg-black flex items-center justify-center border border-white/10 rounded-[8px] shadow-[4px_4px_12px_0px_rgba(255,255,255,0.1)] transition-all duration-200 group"
                                        aria-label={social.label}
                                    >
                                        <Icon size={24} className="text-white transition-transform group-hover:scale-110" />
                                    </motion.a>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Mesh Gradient Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
        </section>
    );
}
