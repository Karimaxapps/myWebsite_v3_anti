import { Hero } from "@/components/sections/Hero";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { LatestArticles } from "@/components/sections/LatestArticles";
import { EbooksCarousel } from "@/components/sections/EbooksCarousel";
import { Contact } from "@/components/sections/Contact";

export const revalidate = 3600; // Revalidate every hour

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <WorkGrid />
      <LatestArticles />
      <EbooksCarousel />
      <Contact />
    </main>
  );
}
