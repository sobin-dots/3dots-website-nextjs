import type { Metadata } from 'next';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "./components/HeroSection";
import CultureSection from "./components/CultureSection";
import PositionsSection from "./components/PositionsSection";
import GeneralApplicationSection from "./components/GeneralApplicationSection";
import PerksShowcase from "@/components/PerksShowcase";

export const metadata: Metadata = {
  title: "Careers at 3dots | Engineering Jobs in Nagercoil",
  description: "Join 3dots in Nagercoil. Explore open software engineering, AI, and product roles and build high-impact technology.",
  alternates: { canonical: "https://3dots.co/careers" },
  openGraph: { title: "Careers at 3dots | Engineering Jobs in Nagercoil", description: "Join 3dots in Nagercoil. Explore open software engineering, AI, and product roles and build high-impact technology.", url: "https://3dots.co/careers" },
};

export default function CareersPage() {
    return (
         <main className="min-h-screen overflow-hidden text-slate-800 pb-0 bg-[#F4F6FB]">
            <Navbar />

            <HeroSection />
            <CultureSection />

            <PerksShowcase />

            <PositionsSection />
            <GeneralApplicationSection />

            <Footer />
        </main>
    );
}
