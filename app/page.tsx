// app/page.tsx
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/layout/hero";
import { StatsBar } from "@/components/layout/stats-bar";
import { WaveDivider } from "@/components/layout/wave-divider";
import { Gallery } from "@/components/layout/gallery";
import { BlogPreview } from "@/components/layout/blog-preview";
import { getSlides } from "@/lib/banners";
import { getGallery } from "@/lib/gallery";

// Saved copy, refreshed at once when an admin changes something
export const revalidate = 300;

export default async function LandingPage() {
  const [slides, photos] = await Promise.all([getSlides(), getGallery()]);

  return (
    <div className="min-h-screen flex flex-col text-[var(--color-text)]">
      <main className="flex-1">
        <Hero slides={slides} />
        <WaveDivider flip />
        <WaveDivider />
        {/* Wave into dark section */}

        <Gallery photos={photos} />
        <BlogPreview />
      </main>
    </div>
  );
}
