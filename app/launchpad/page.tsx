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


            {/* APEX_SEO_SECTION_START */}
      <section className="relative bg-slate-950 text-slate-100 py-24 px-6 md:px-12 lg:px-20 overflow-hidden font-sans">
  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]"></div>
  <div className="max-w-5xl mx-auto relative z-10 space-y-16">
    
    <div className="space-y-6 text-center md:text-left">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 text-xs font-semibold tracking-wider uppercase">
        <span>3dots Launchpad</span>
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
        <span>Nagercoil</span>
      </div>
      
      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
        Accelerating Software Innovation from <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Nagercoil to the Global Market</span>
      </h2>
      
      <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-3xl">
        At 3dots, situated in the heart of Nagercoil, our Launchpad program is engineered for technology startups, growing enterprises, and visionaries seeking to turn intricate concepts into robust, market-ready software solutions. We bridge the gap between abstract technical requirements and scalable architectures. By combining deep domain expertise in software engineering with a rigorous product development lifecycle, our Nagercoil-based engineering teams design, build, and deploy production-grade applications that perform reliably under real-world enterprise demands.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
      <div className="space-y-6 bg-slate-900/60 border border-slate-800/80 p-8 rounded-2xl backdrop-blur-sm">
        <h3 className="text-xl font-bold text-white tracking-wide border-b border-slate-800 pb-4">
          Core Engineering Capabilities
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed">
          Our methodology focuses on modular architecture, clean code practices, and strict adherence to modern security standards. Operating locally from Nagercoil, 3dots provides end-to-end technical execution tailored to your specific infrastructure and business roadmap.
        </p>
        <ul className="space-y-3 text-slate-200 text-sm">
          <li className="flex items-start gap-3">
            <span className="text-cyan-400 font-bold mt-0.5">▪</span>
            <span><strong>Full-Stack Product Engineering:</strong> Building scalable web and mobile applications using modern frameworks like React, Next.js, Node.js, and cloud-native microservices.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-cyan-400 font-bold mt-0.5">▪</span>
            <span><strong>Cloud Infrastructure & DevOps:</strong> Implementing automated CI/CD pipelines, containerized deployments via Docker and Kubernetes, and secure cloud provisioning on AWS and GCP.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-cyan-400 font-bold mt-0.5">▪</span>
            <span><strong>API Architecture & System Integration:</strong> Designing secure RESTful and GraphQL endpoints to seamlessly connect disparate software systems and legacy databases.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-cyan-400 font-bold mt-0.5">▪</span>
            <span><strong>Performance Optimization & Auditing:</strong> Refactoring existing codebases to enhance execution speed, lower memory overhead, and pass rigorous security vulnerability scans.</span>
          </li>
        </ul>
      </div>

      <div className="space-y-6 bg-slate-900/60 border border-slate-800/80 p-8 rounded-2xl backdrop-blur-sm">
        <h3 className="text-xl font-bold text-white tracking-wide border-b border-slate-800 pb-4">
          The 3dots Development Philosophy
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed">
          Technology should solve tangible operational friction without introducing unnecessary complexity. Based in Nagercoil, 3dots maintains a disciplined engineering culture rooted in transparent communication, thorough documentation, and iterative milestone deliveries. 
        </p>
        <p className="text-slate-300 text-sm leading-relaxed">
          Whether you are modernizing an internal tool or launching a greenfield SaaS product, our engineers work alongside your stakeholders to align technical specifications with business KPIs. We emphasize robust test-coverage, automated regression testing, and maintainable codebase architectures that empower your internal teams to scale long after the initial launch phase is complete.
        </p>
        <div className="pt-2">
          <a 
            href="https://3dots.co" 
            className="inline-flex items-center justify-center w-full py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium text-sm hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg shadow-cyan-950/50"
          >
            Connect with 3dots Engineering
          </a>
        </div>
      </div>
    </div>

    <div className="space-y-6 pt-6">
      <h3 className="text-2xl font-bold text-white text-center md:text-left">
        Frequently Asked Questions
      </h3>
      
      <div className="space-y-4">
        <details className="group bg-slate-900/80 border border-slate-800 rounded-xl p-5 open:bg-slate-900 transition-all">
          <summary className="flex justify-between items-center font-medium text-white cursor-pointer list-none">
            <span>What types of technology stacks does 3dots utilize during the Launchpad phase?</span>
            <span className="transition group-open:rotate-180 text-cyan-400 font-bold">↓</span>
          </summary>
          <p className="text-slate-300 text-sm mt-4 leading-relaxed">
            We specialize in modern, widely supported technology stacks including TypeScript, React, Next.js, Node.js, Python, PostgreSQL, and cloud-native architectures on AWS and Google Cloud. Our stack selection is strictly driven by the long-term scalability, maintenance requirements, and performance targets of your specific application.
          </p>
        </details>

        <details className="group bg-slate-900/80 border border-slate-800 rounded-xl p-5 open:bg-slate-900 transition-all">
          <summary className="flex justify-between items-center font-medium text-white cursor-pointer list-none">
            <span>How does the engagement process work with the 3dots team in Nagercoil?</span>
            <span className="transition group-open:rotate-180 text-cyan-400 font-bold">↓</span>
          </summary>
          <p className="text-slate-300 text-sm mt-4 leading-relaxed">
            Our engagement begins with a comprehensive technical scoping session to analyze your requirements and architectural constraints. Following scoping, we outline a clear milestone-based roadmap covering architecture design, iterative development sprints, rigorous quality assurance testing, and final deployment to your production environment.
          </p>
        </details>

        <details className="group bg-slate-900/80 border border-slate-800 rounded-xl p-5 open:bg-slate-900 transition-all">
          <summary className="flex justify-between items-center font-medium text-white cursor-pointer list-none">
            <span>Can 3dots assist with scaling or refactoring an existing software product?</span>
            <span className="transition group-open:rotate-180 text-cyan-400 font-bold">↓</span>
          </summary>
          <p className="text-slate-300 text-sm mt-4 leading-relaxed">
            Yes. Alongside greenfield application development, our Nagercoil engineering team conducts deep architectural audits, performance optimizations, and legacy codebase refactoring to resolve technical debt, eliminate security vulnerabilities, and prepare platforms for high-traffic scalability.
          </p>
        </details>
      </div>
    </div>

  </div>
</section>
      {/* APEX_SEO_SECTION_END */}
            <Footer />
              
    </main>
    );
}
