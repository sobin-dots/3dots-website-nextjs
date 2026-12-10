"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LaunchpadHero from "./components/LaunchpadHero";
import LaunchpadIdeasAreEasy from "./components/LaunchpadIdeasAreEasy";
import LaunchpadWhatIs from "./components/LaunchpadWhatIs";
import WhoIsLaunchpadFor from "./components/WhoIsLaunchpadFor";
import LaunchpadWhatYouGet from "./components/LaunchpadWhatYouGet";
import LaunchpadFramework from "./components/LaunchpadFramework";
import LaunchpadWhyChooseUs from "./components/LaunchpadWhyChooseUs";
import LaunchpadAfterMVPVar1 from "./components/LaunchpadAfterMVPVar1";
import LaunchpadCTA from "./components/LaunchpadCTA";

export default function LaunchpadPage() {
    return (
        <main className="min-h-screen  overflow-hidden text-slate-800 pb-0 bg-[#F4F6FB]">
            <Navbar />

            {/* Hero Section */}
            <LaunchpadHero />

            {/* Section 2: Ideas Are Easy */}
            <LaunchpadIdeasAreEasy />

            {/* Section 3: What is Launchpad? */}
            <LaunchpadWhatIs />

            {/* Section 4: Who Is Launchpad For? */}
            <WhoIsLaunchpadFor />

            {/* Section 5: What You Get With Launchpad */}
            <LaunchpadWhatYouGet />

            {/* Section 6: Why choose us */}
            <LaunchpadWhyChooseUs />

            {/* Section 7: The 15-days Framework */}
            <LaunchpadFramework />

            {/* Section 8: What Happens After Your MVP? (Var 1) */}
            <LaunchpadAfterMVPVar1 />

            {/* Section 9: CTA */}
            <LaunchpadCTA />


            <Footer />
              {/* APEX_SEO_SECTION_START */}
      <section className="max-w-5xl mx-auto px-6 py-12 space-y-6 border-t border-slate-200">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">How 3dots Delivers Launchpad in Nagercoil</h2>
          <p className="text-base leading-relaxed opacity-80">
            3dots provides reliable software & technology solutions tailored for growing businesses in Nagercoil and beyond.
            Our team focuses on scalable architecture, transparent engineering workflows, and measurable outcomes for every project.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Key Launchpad Capabilities</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm opacity-85">
              <li>End-to-end software & technology strategy, design, and engineering</li>
              <li>Modern performance, accessibility, and SEO-first technical foundations</li>
              <li>Dedicated support and clear delivery milestones for teams in Nagercoil</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Frequently Asked Questions</h3>
            <details className="border border-slate-200 rounded-lg p-3 text-sm">
              <summary className="font-semibold cursor-pointer">What launchpad services does 3dots offer in Nagercoil?</summary>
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
            Talk to 3dots About Launchpad
          </a>
        </div>
      </section>
      {/* APEX_SEO_SECTION_END */}
    </main>
    );
}
