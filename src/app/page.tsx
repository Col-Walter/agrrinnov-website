import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/sections/HeroSection";
import StatsSection from "@/sections/StatsSection";
import ServicesSection from "@/sections/ServicesSection";
import VisionSection from "@/sections/VisionSection";
import ContactSection from "@/sections/ContactSection";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://agrinnov.tech/",
    languages: {
      "fr-BJ": "https://agrinnov.tech/",
      "fr": "https://agrinnov.tech/",
    },
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <ServicesSection />
        <VisionSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
