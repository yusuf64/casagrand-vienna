import AboutSection from "@/components/AboutSection";
import AmenitiesSection from "@/components/AmenitiesSection";
import ContactSection from "@/components/ContactSection";
import FloorPlansSection from "@/components/FloorPlansSection";
import Footer from "@/components/Footer";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import LocationSection from "@/components/LocationSection";
import Navbar from "@/components/Navbar";
import PricingSection from "@/components/PricingSection";
import StickyMobileBar from "@/components/StickyMobileBar";
import VirtualTourSection from "@/components/VirtualTourSection";
import { getLandingPageData } from "@/lib/wordpress";

export default async function Home() {
  const page = await getLandingPageData();
  const acf = page?.acf ?? {};

  if (!page) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--secondary-1)] px-4 text-center text-white">
        <h1 className="text-3xl font-black tracking-tight">Casagrand Vienna</h1>
        <p className="mt-4 max-w-md text-sm text-white/70">
          Could not load page data from WordPress. Activate the ACF plugin, create a
          page with the <strong>Casagrand Landing Page</strong> template, and check{" "}
          <code className="rounded bg-white/10 px-1">.env.local</code> settings.
        </p>
      </main>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar data={acf} />
      <main className="flex-1">
        <HeroSection data={acf} />
        <PricingSection data={acf} />
        <AboutSection data={acf} />
        <AmenitiesSection data={acf} />
        <GallerySection data={acf} />
        <FloorPlansSection data={acf} />
        <VirtualTourSection data={acf} />
        <LocationSection data={acf} />
        <ContactSection data={acf} />
      </main>
      <Footer data={acf} />
      <StickyMobileBar data={acf} />
    </div>
  );
}
