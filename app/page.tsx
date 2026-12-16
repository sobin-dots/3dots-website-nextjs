import type { Metadata } from 'next';
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ServicesSectionVar6 from "@/components/ServicesSectionVar6";
import StatsSectionVar9 from "@/components/StatsSectionVar9";

import InfrastructureSectionVar3 from "@/components/InfrastructureSectionVar3";
import LaunchpadSection from "@/components/LaunchpadSection";
import AboutSection from "@/components/AboutSection";
import EcosystemVar1 from "@/components/EcosystemVar1";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";
import AboutSectionVar2 from "@/components/AboutSectionVar2";
import Partners from "@/components/Partners";

export const metadata: Metadata = {
  title: "3dots | Software & Technology in Nagercoil",
  description: "Discover 3dots in Nagercoil for Software & Technology. Explore our engineering capabilities and contact our team today.",
  alternates: { canonical: "https://3dots.co" },
  openGraph: { title: "3dots | Software & Technology in Nagercoil", description: "Discover 3dots in Nagercoil for Software & Technology. Explore our engineering capabilities and contact our team today.", url: "https://3dots.co" },
};

export default function Home() {
  return (
    <main className="min-h-screen text-slate-800 pb-0 relative bg-[#F4F6FB]">
      <Navbar />
      <HeroSection />
      <section id="section-overview-1" className=" mx-auto bg-white">
        <ServicesSectionVar6 />
      </section>

      {/* Services Section Variants for Preview */}
      <ServicesSection />
  <section id="section-overview-2" className=" mx-auto bg-white">
      <InfrastructureSectionVar3 />
  </section>
      <StatsSectionVar9 />


      

      <div className="mt-32">
        <LaunchpadSection />
      </div>
        <AboutSectionVar2 />
      <AboutSection />
    

      {/* Ecosystem short summary variant designed to drive traffic over to the About Page Ecosystem directory */}
      <EcosystemVar1 />

      <NewsletterSection />
 
      <Partners />
      <Footer />
    </main>
  );
}
