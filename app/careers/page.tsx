import type { Metadata } from 'next';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "./components/HeroSection";
import CultureSection from "./components/CultureSection";
import PositionsSection from "./components/PositionsSection";
import GeneralApplicationSection from "./components/GeneralApplicationSection";
import PerksShowcase from "@/components/PerksShowcase";

export const metadata: Metadata = {
  title: "Careers | 3dots — Nagercoil",
  description: "Explore Careers by 3dots in Nagercoil. Learn how our software & technology solutions help you grow — get started today.",
  alternates: { canonical: "https://3dots.co/careers" },
  openGraph: { title: "Careers | 3dots — Nagercoil", description: "Explore Careers by 3dots in Nagercoil. Learn how our software & technology solutions help you grow — get started today.", url: "https://3dots.co/careers" },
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
