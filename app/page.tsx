// app/page.tsx
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/layout/hero";
import { StatsBar } from "@/components/layout/stats-bar";
import { WaveDivider } from "@/components/layout/wave-divider";
import { Gallery } from "@/components/layout/gallery";
import { About } from "@/components/layout/about";
import { Contact } from "@/components/layout/contact";
import { Footer } from "@/components/layout/footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col text-[var(--color-text)]">
      <main className="flex-1">
        <Hero />
        <WaveDivider flip />
        <WaveDivider />
        {/* Wave into dark section */}

        <Gallery />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
