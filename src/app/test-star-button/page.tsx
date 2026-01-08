import { Button } from "@/components/ui/Button";

export default function StarButtonTestPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-12 p-12 bg-[#010314] text-white">
            <div className="text-center space-y-4">
                <h1 className="text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
                    Premium Button System
                </h1>
                <p className="text-neutral-400 max-w-md mx-auto">
                    Global button styles updated with black backgrounds, white text, and animated glowing borders.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-center max-w-6xl w-full">
                {/* Default Variant */}
                <div className="flex flex-col items-center gap-6 p-10 border border-white/5 rounded-[2.5rem] bg-white/[0.02] backdrop-blur-xl hover:bg-white/[0.04] transition-all group">
                    <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-[0.2em] group-hover:text-neutral-300 transition-colors">Default</p>
                    <Button>
                        Get Started
                    </Button>
                </div>

                {/* Outline Variant */}
                <div className="flex flex-col items-center gap-6 p-10 border border-white/5 rounded-[2.5rem] bg-white/[0.02] backdrop-blur-xl hover:bg-white/[0.04] transition-all group">
                    <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-[0.2em] group-hover:text-neutral-300 transition-colors">Outline</p>
                    <Button variant="outline">
                        Learn More
                    </Button>
                </div>

                {/* Premium Variant */}
                <div className="flex flex-col items-center gap-6 p-10 border border-white/5 rounded-[2.5rem] bg-white/[0.02] backdrop-blur-xl hover:bg-white/[0.04] transition-all group">
                    <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-[0.2em] group-hover:text-neutral-300 transition-colors">Premium</p>
                    <Button variant="premium">
                        Join Pro
                    </Button>
                </div>

                {/* Secondary Variant */}
                <div className="flex flex-col items-center gap-6 p-10 border border-white/5 rounded-[2.5rem] bg-white/[0.02] backdrop-blur-xl hover:bg-white/[0.04] transition-all group">
                    <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-[0.2em] group-hover:text-neutral-300 transition-colors">Secondary</p>
                    <Button variant="secondary">
                        Settings
                    </Button>
                </div>

                {/* Large Size */}
                <div className="flex flex-col items-center gap-6 p-10 border border-white/5 rounded-[2.5rem] bg-white/[0.02] backdrop-blur-xl hover:bg-white/[0.04] transition-all group">
                    <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-[0.2em] group-hover:text-neutral-300 transition-colors">Large Size</p>
                    <Button size="lg" className="font-semibold px-12">
                        Explore Now
                    </Button>
                </div>

                {/* Ghost Variant */}
                <div className="flex flex-col items-center gap-6 p-10 border border-white/5 rounded-[2.5rem] bg-white/[0.02] backdrop-blur-xl hover:bg-white/[0.04] transition-all group">
                    <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-[0.2em] group-hover:text-neutral-300 transition-colors">Ghost</p>
                    <Button variant="ghost">
                        Dismiss
                    </Button>
                </div>
            </div>

            <div className="flex items-center gap-6 text-sm">
                <a href="/" className="text-neutral-500 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="group-hover:-translate-x-1 transition-transform">←</span> Back Home
                </a>
                <div className="w-px h-4 bg-white/10" />
                <p className="text-neutral-600 italic">Verify the smooth border beam animation on each button</p>
            </div>
        </div>
    );
}
