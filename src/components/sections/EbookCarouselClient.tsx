"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "../ui/Button";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Ebook } from "@prisma/client";
import { GlassCard } from "../ui/Card";

export function EbookCarouselClient({ ebooks }: { ebooks: Ebook[] }) {
    const [emblaRef] = useEmblaCarousel({ align: "start", loop: true }, [
        Autoplay({ delay: 4000, stopOnInteraction: true }),
    ]);

    return (
        <div className="w-full relative pl-4 md:pl-0">
            <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex touch-pan-y gap-6 container mx-auto px-4 md:px-6">
                    {ebooks.map((ebook) => (
                        <div className="flex-[0_0_85%] md:flex-[0_0_45%] lg:flex-[0_0_30%] min-w-0 pl-4" key={ebook.id}>
                            <GlassCard className="h-full flex flex-col overflow-hidden group hover:border-purple-500/30 transition-colors">
                                <div className="relative aspect-[3/4] w-full bg-zinc-800">
                                    {ebook.coverImageUrl ? (
                                        <Image
                                            src={ebook.coverImageUrl}
                                            alt={ebook.title}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center text-zinc-700 text-xs text-center p-4">
                                            [Cover Art]
                                        </div>
                                    )}
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">{ebook.title}</h3>
                                    <p className="text-sm text-muted-foreground flex-grow mb-6">{ebook.description}</p>

                                    <div className="mt-auto">
                                        <Button className="w-full" asChild>
                                            <a href={ebook.buyUrl || "#"} target="_blank" rel="noopener noreferrer">
                                                Get Copy <ExternalLink className="ml-2 h-3 w-3" />
                                            </a>
                                        </Button>
                                    </div>
                                </div>
                            </GlassCard>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
