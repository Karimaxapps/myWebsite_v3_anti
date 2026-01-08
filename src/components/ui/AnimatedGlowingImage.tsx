import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface AnimatedGlowingImageProps {
    src: string;
    alt: string;
    className?: string;
    priority?: boolean;
}

const AnimatedGlowingImage = ({ src, alt, className, priority }: AnimatedGlowingImageProps) => {
    return (
        <div className={cn("relative flex items-center justify-center group", className)}>
            <style jsx global>{`
                @keyframes glow-spin {
                    from { transform: translate(-50%, -50%) rotate(0deg); }
                    to { transform: translate(-50%, -50%) rotate(360deg); }
                }
                .animate-glow-spin {
                    animation: glow-spin 10s linear infinite;
                }
                .animate-glow-spin-reverse {
                    animation: glow-spin 15s linear infinite reverse;
                }
                .animate-glow-spin-slow {
                    animation: glow-spin 20s linear infinite;
                }
            `}</style>

            {/* Background Glow Layers */}
            <div className="absolute z-[-1] overflow-hidden h-full w-full rounded-3xl blur-[15px]">
                <div className="absolute top-1/2 left-1/2 w-[999px] h-[999px] bg-no-repeat bg-[conic-gradient(#000,#402fb5_5%,#000_38%,#000_50%,#cf30aa_60%,#000_87%)] animate-glow-spin" />
            </div>

            <div className="absolute z-[-1] overflow-hidden h-full w-full rounded-3xl blur-[12px]">
                <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-no-repeat bg-[conic-gradient(rgba(0,0,0,0),#18116a,rgba(0,0,0,0)_10%,rgba(0,0,0,0)_50%,#6e1b60,rgba(0,0,0,0)_60%)] animate-glow-spin-reverse" />
            </div>

            <div className="absolute z-[-1] overflow-hidden h-full w-full rounded-3xl blur-[10px]">
                <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-no-repeat bg-[conic-gradient(rgba(0,0,0,0)_0%,#a099d8,rgba(0,0,0,0)_8%,rgba(0,0,0,0)_50%,#dfa2da,rgba(0,0,0,0)_58%)] animate-glow-spin-slow brightness-140" />
            </div>

            {/* Main Container */}
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 z-10 transition-transform duration-700 group-hover:scale-[1.02]">
                <Image
                    src={src}
                    alt={alt}
                    fill
                    className="object-cover"
                    priority={priority}
                />
                {/* Overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent z-10" />
            </div>

            {/* Outer subtle glow mask */}
            <div className="pointer-events-none absolute -inset-4 bg-[#cf30aa] opacity-0 blur-3xl transition-all duration-1000 group-hover:opacity-20 z-0" />
        </div>
    );
};

export default AnimatedGlowingImage;
