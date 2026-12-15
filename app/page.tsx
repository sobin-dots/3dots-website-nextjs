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
      <section class="w-full bg-slate-950 text-slate-100 py-16 md:py-24 px-4 sm:px-6 lg:px-8 font-sans">
  <div class="max-w-5xl mx-auto space-y-16">
    
    <div class="space-y-6 text-center md:text-left border-b border-slate-800 pb-12">
      <div class="inline-flex items-center space-x-2 bg-indigo-950/60 border border-indigo-800/80 px-3 py-1 rounded-full text-xs font-medium text-indigo-300">
        <span>Technology Hub • Nagercoil, Tamil Nadu</span>
      </div>
      <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
        Software & Technology Solutions by 3dots
      </h2>
      <p class="text-lg sm:text-xl text-slate-300 max-w-3xl leading-relaxed">
        Based in Nagercoil, 3dots delivers professional software engineering, modern web application development, and robust technology solutions. We partner with enterprises, growing businesses, and innovators to transform complex digital requirements into scalable, secure, and maintainable software architectures.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div class="bg-slate-900/60 border border-slate-800 p-6 rounded-xl space-y-4">
        <div class="w-10 h-10 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold">01</div>
        <h3 class="text-xl font-semibold text-white">Custom Web Engineering</h3>
        <p class="text-slate-400 text-sm leading-relaxed">
          Building responsive, high-performance web applications using modern component-driven architectures. We ensure fast load times, accessibility compliance, and seamless cross-browser compatibility for global audiences.
        </p>
      </div>

      <div class="bg-slate-900/60 border border-slate-800 p-6 rounded-xl space-y-4">
        <div class="w-10 h-10 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold">02</div>
        <h3 class="text-xl font-semibold text-white">Enterprise Software Systems</h3>
        <p class="text-slate-400 text-sm leading-relaxed">
          Designing scalable backend services, secure database structures, and intuitive user interfaces tailored to streamline internal workflows and manage core business logic effectively.
        </p>
      </div>

      <div class="bg-slate-900/60 border border-slate-800 p-6 rounded-xl space-y-4">
        <div class="w-10 h-10 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold">03</div>
        <h3 class="text-xl font-semibold text-white">Digital Transformation</h3>
        <p class="text-slate-400 text-sm leading-relaxed">
          Guiding organizations through technology modernization, cloud migration strategies, and legacy system refactoring to improve operational efficiency and long-term agility.
        </p>
      </div>
    </div>

    <div class="space-y-10 bg-slate-900/30 border border-slate-800/80 p-8 rounded-2xl">
      <div class="space-y-3">
        <h3 class="text-2xl font-bold text-white tracking-tight">What Services Does 3dots Provide in Nagercoil?</h3>
        <p class="text-slate-300 leading-relaxed">
          As a specialized software and technology entity rooted in Nagercoil, 3dots offers end-to-end digital capabilities designed to address the technological demands of contemporary markets. Our core offerings encompass full-stack web development, mobile-ready applications, system architecture consulting, and rigorous code quality assurance. By combining technical depth with structured project management, we help our clients build digital assets that stand the test of time.
        </p>
      </div>

      <div class="space-y-3">
        <h3 class="text-2xl font-bold text-white tracking-tight">How Do We Approach Software Engineering?</h3>
        <p class="text-slate-300 leading-relaxed">
          Our development lifecycle is rooted in industry best practices, clean code principles, and continuous iteration. We begin every engagement with deep requirement analysis and technical scoping to define clear milestones. From wireframing and database modeling to implementation, automated testing, and secure deployment, our team maintains transparent communication and stringent quality control standards throughout the project journey.
        </p>
      </div>

      <div class="space-y-3">
        <h3 class="text-2xl font-bold text-white tracking-tight">Why Choose 3dots for Your Technology Needs?</h3>
        <p class="text-slate-300 leading-relaxed">
          Choosing the right technology partner is critical to digital success. 3dots combines localized accessibility in Nagercoil with global engineering standards. We prioritize long-term maintainability over quick fixes, ensuring your software investments remain scalable, secure, and adaptable to future business growth. Our commitment to transparent collaboration and technical excellence makes us a trusted ally for your next software initiative.
        </p>
      </div>
    </div>

    <div class="space-y-6">
      <h3 class="text-xl font-bold text-white">Frequently Asked Questions</h3>
      
      <div class="space-y-4">
        <details class="group bg-slate-900/40 border border-slate-800 rounded-lg p-4">
          <summary class="font-medium text-white cursor-pointer list-none flex justify-between items-center">
            <span>Where is 3dots located?</span>
            <span class="transition group-open:rotate-180 text-slate-400">▼</span>
          </summary>
          <p class="mt-3 text-slate-300 text-sm leading-relaxed">
            3dots operates from Nagercoil, Tamil Nadu, delivering software and technology solutions to clients locally and globally.
          </p>
        </details>

        <details class="group bg-slate-900/40 border border-slate-800 rounded-lg p-4">
          <summary class="font-medium text-white cursor-pointer list-none flex justify-between items-center">
            <span>What technologies does 3dots utilize?</span>
            <span class="transition group-open:rotate-180 text-slate-400">▼</span>
          </summary>
          <p class="mt-3 text-slate-300 text-sm leading-relaxed">
            We leverage a modern stack of web and enterprise technologies, including React, Next.js, Node.js, TypeScript, cloud-native databases, and secure API integration frameworks tailored to specific project needs.
          </p>
        </details>

        <details class="group bg-slate-900/40 border border-slate-800 rounded-lg p-4">
          <summary class="font-medium text-white cursor-pointer list-none flex justify-between items-center">
            <span>How can I initiate a software project with 3dots?</span>
            <span class="transition group-open:rotate-180 text-slate-400">▼</span>
          </summary>
          <p class="mt-3 text-slate-300 text-sm leading-relaxed">
            You can reach out directly via our official website at https://3dots.co to discuss your requirements, technical scope, and project timelines with our engineering team.
          </p>
        </details>
      </div>
    </div>

    <div class="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
      <p>© 3dots. All rights reserved. Software & Technology Solutions, Nagercoil.</p>
      <a href="https://3dots.co" class="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">Visit 3dots.co →</a>
    </div>

  </div>
</section>
      {/* APEX_SEO_SECTION_END */}
    </main>
  );
}
