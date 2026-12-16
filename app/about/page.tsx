import type { Metadata } from 'next';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "./components/HeroSection";
import StorySection from "./components/StorySection";
import MissionVisionSection from "./components/MissionVisionSection";
import ValuesSection from "./components/ValuesSection";
import LaunchpadSection from "@/components/LaunchpadSection";
import EcosystemSection from "./components/EcosystemSection";
import Partners from "@/components/Partners";

export const metadata: Metadata = {
  title: "About 3dots | Software & Technology Partner in Nagercoil",
  description: "Learn about 3dots, our engineering team in Nagercoil, and how we partner with startups and enterprises on software & technology.",
  alternates: { canonical: "https://3dots.co/about" },
  openGraph: { title: "About 3dots | Software & Technology Partner in Nagercoil", description: "Learn about 3dots, our engineering team in Nagercoil, and how we partner with startups and enterprises on software & technology.", url: "https://3dots.co/about" },
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-[#F4F6FB] overflow-hidden text-slate-800 pb-0">
            <Navbar />

            <HeroSection />

            <StorySection />

            <MissionVisionSection />

            <ValuesSection />

            <EcosystemSection />

            {/* <CtaSection /> */}
            <LaunchpadSection />

            <Partners />

            <Footer />
        </main>
    );
}
