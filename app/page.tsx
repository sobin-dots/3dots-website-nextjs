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
  description: "Discover 3dots in Nagercoil for Software & Technology. Explore our solutions and contact our team today.",
  alternates: { canonical: "https://3dots.co" },
  openGraph: { title: "3dots | Software & Technology in Nagercoil", description: "Discover 3dots in Nagercoil for Software & Technology. Explore our solutions and contact our team today.", url: "https://3dots.co" },
};

export default function Home() {
  return (
    <main className="min-h-screen text-slate-800 pb-0 relative bg-[#F4F6FB]">
      <Navbar />
      <HeroSection />
      <section className=" mx-auto bg-white">
        <ServicesSectionVar6 />
      </section>

      {/* Services Section Variants for Preview */}
      <ServicesSection />
  <section className=" mx-auto bg-white">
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
          {/* APEX_SEO_SECTION_START */}
      <section className="max-w-5xl mx-auto px-6 py-12 space-y-6 border-t border-slate-200">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">How 3dots Delivers Software & Technology in Nagercoil</h2>
          <p className="text-base leading-relaxed opacity-80">
            3dots provides reliable software & technology solutions tailored for growing businesses in Nagercoil and beyond.
            Our team focuses on scalable architecture, transparent engineering workflows, and measurable outcomes for every project.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Key Software & Technology Capabilities</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm opacity-85">
              <li>End-to-end software & technology strategy, design, and engineering</li>
              <li>Modern performance, accessibility, and SEO-first technical foundations</li>
              <li>Dedicated support and clear delivery milestones for teams in Nagercoil</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Frequently Asked Questions</h3>
            <details className="border border-slate-200 rounded-lg p-3 text-sm">
              <summary className="font-semibold cursor-pointer">What software & technology services does 3dots offer in Nagercoil?</summary>
              <p className="mt-2 opacity-80">3dots delivers custom software & technology solutions designed around your business goals, timeline, and technical requirements.</p>
            </details>
            <details className="border border-slate-200 rounded-lg p-3 text-sm">
              <summary className="font-semibold cursor-pointer">How can we get started with 3dots?</summary>
              <p className="mt-2 opacity-80">Reach out through our contact page to schedule a consultation and review your project scope with our team.</p>
            </details>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 text-sm">
          <span className="opacity-70">Updated 2026 &bull; 3dots (Nagercoil)</span>
          <a href="/contact" className="inline-flex items-center px-4 py-2 rounded-lg bg-slate-900 text-white font-semibold hover:opacity-90">
            Talk to 3dots About Software & Technology
          </a>
        </div>
      </section>
      {/* APEX_SEO_SECTION_END */}
    </main>
  );
}
