import { ebookRepo } from "@/lib/repos/portfolio-repo";
import { EbookCarouselClient } from "./EbookCarouselClient";

export async function EbooksCarousel() {
    const ebooks = await ebookRepo.getAllEbooks();

    // In case no ebooks, just return nothing or placeholder
    if (ebooks.length === 0) return null;

    return (
        <section className="py-24 border-b border-white/5 overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 mb-12">
                <span className="text-indigo-400 font-mono text-xs mb-2 tracking-widest uppercase block">Resources</span>
                <h2 className="text-3xl md:text-5xl font-bold">Premium E-Books</h2>
            </div>

            <EbookCarouselClient ebooks={ebooks} />
        </section>
    )
}
