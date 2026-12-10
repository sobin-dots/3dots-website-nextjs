import type { Metadata } from 'next';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "./components/HeroSection";
import BlogGridListing from "./components/BlogGridListing";

export const metadata: Metadata = {
  title: "Blog | 3dots — Nagercoil",
  description: "Explore Blog by 3dots in Nagercoil. Learn how our software & technology solutions help you grow — get started today.",
  alternates: { canonical: "https://3dots.co/blog" },
  openGraph: { title: "Blog | 3dots — Nagercoil", description: "Explore Blog by 3dots in Nagercoil. Learn how our software & technology solutions help you grow — get started today.", url: "https://3dots.co/blog" },
};

export default function BlogPage() {
    return (
         <main className="min-h-screen  overflow-hidden text-slate-800 pb-0 bg-[#F4F6FB]">
            <Navbar />

            <HeroSection />

            <BlogGridListing />

          
            <Footer />
              {/* APEX_SEO_SECTION_START */}
      <section class="w-full bg-slate-900 text-slate-100 py-20 px-4 sm:px-6 lg:px-8">
  <div class="max-w-4xl mx-auto space-y-12">
    
    <div class="space-y-4 text-center sm:text-left">
      <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
        Insights, Engineering, and Digital Strategy from 3dots in Nagercoil
      </h2>
      <p class="text-lg text-slate-300 leading-relaxed">
        Welcome to the official 3dots technology blog. Based in Nagercoil, our software and engineering team publishes articles, technical breakdowns, and strategic guides to help organizations navigate modern software development, cloud infrastructure, and digital transformation. Explore our latest thoughts on building scalable applications, optimizing workflow automation, and engineering robust software solutions for businesses worldwide.
      </p>
    </div>

    <div class="space-y-10 border-t border-slate-800 pt-10">
      
      <div class="space-y-4">
        <h3 class="text-2xl font-bold text-slate-100">
          What is the Focus of Our Technical Publications?
        </h3>
        <p class="text-slate-300 leading-relaxed">
          At 3dots, our core expertise lies in custom software development, web applications, mobile engineering, and system integration. Our blog mirrors these capabilities by offering deep dives into architecture patterns, code maintenance strategies, and technology stack selections. Whether we discuss frontend frameworks like React and Next.js or backend architectures utilizing Node.js, Python, and cloud-native databases, our goal is to document engineering best practices transparently. We write for founders, product managers, and fellow software engineers who want practical, real-world guidance on solving complex digital challenges without unnecessary jargon.
        </p>
      </div>

      <div class="space-y-4">
        <h3 class="text-2xl font-bold text-slate-100">
          How Does the 3dots Team Approach Software Engineering?
        </h3>
        <p class="text-slate-300 leading-relaxed">
          Engineering reliable software requires a disciplined methodology. From our development center in Nagercoil, our teams adhere to rigorous code reviews, automated testing pipelines, and agile iteration cycles. In our articles, we share our internal workflows regarding how we break down monolithic architectures into microservices, secure API endpoints, and ensure high availability for enterprise platforms. We detail our processes for continuous integration and continuous deployment (CI/CD), emphasizing code quality, security compliance, and performance optimization from the initial blueprint stage to final production deployment.
        </p>
      </div>

      <div class="space-y-4">
        <h3 class="text-2xl font-bold text-slate-100">
          Why Nagercoil is Emerging as a Strategic Technology Hub
        </h3>
        <p class="text-slate-300 leading-relaxed">
          Nagercoil has rapidly evolved beyond its traditional roots into a vibrant hub for technical talent and software innovation. Operating from this dynamic region allows 3dots to cultivate a highly focused engineering culture, drawing skilled developers and technical minds who are passionate about building world-class digital products. By establishing our development base here, we combine localized technical excellence with a global outlook, enabling us to deliver sophisticated software engineering services to clients across different time zones and industries.
        </p>
      </div>

      <div class="space-y-6">
        <h3 class="text-2xl font-bold text-slate-100">
          Frequently Asked Questions About Our Services and Expertise
        </h3>
        
        <div class="space-y-4">
          <details class="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
            <summary class="font-semibold cursor-pointer text-slate-200">What primary industries does 3dots serve?</summary>
            <p class="mt-2 text-slate-300 leading-relaxed">
              3dots designs and engineers software solutions for diverse sectors including enterprise technology, e-commerce, digital media, logistics, and workflow automation. Our adaptable engineering practices allow us to build custom digital tools tailored to specific operational requirements regardless of industry vertical.
            </p>
          </details>

          <details class="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
            <summary class="font-semibold cursor-pointer text-slate-200">How can organizations collaborate with 3dots for software projects?</summary>
            <p class="mt-2 text-slate-300 leading-relaxed">
              Organizations can partner with 3dots by reaching out through our official website at https://3dots.co. We initiate collaborations with a comprehensive technical consultation to understand project requirements, architectural needs, and long-term digital objectives before scoping out the engineering roadmap.
            </p>
          </details>

          <details class="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
            <summary class="font-semibold cursor-pointer text-slate-200">Does 3dots handle both frontend and backend development?</summary>
            <p class="mt-2 text-slate-300 leading-relaxed">
              Yes. Our engineering team provides full-stack development capabilities. We build responsive, performant user interfaces alongside secure, scalable backend architectures, databases, and cloud infrastructure management to ensure a seamless end-to-end digital experience.
            </p>
          </details>
        </div>
      </div>

      <div class="space-y-4 pt-4">
        <h3 class="text-2xl font-bold text-slate-100">
          Core Engineering Capabilities
        </h3>
        <p class="text-slate-300 leading-relaxed">
          Our technical publications and project executions are rooted in concrete disciplines. Here are the primary pillars of our technical focus:
        </p>
        <ul class="list-disc list-inside space-y-2 text-slate-300 pl-2">
          <li>Custom Web Application Development using modern JavaScript frameworks.</li>
          <li>Scalable Backend API Design, microservices, and database optimization.</li>
          <li>Cloud Infrastructure setup, server management, and deployment pipelines.</li>
          <li>UI/UX engineering focused on accessibility, responsiveness, and performance.</li>
          <li>Technical consultation for software architecture modernization and refactoring.</li>
        </ul>
      </div>

    </div>

    <div class="border-t border-slate-800 pt-8 text-center sm:text-left">
      <p class="text-sm text-slate-400">
        To learn more about our software engineering services or to get in touch with our team in Nagercoil, visit our official portal at <a href="https://3dots.co" class="text-sky-400 hover:underline">https://3dots.co</a>.
      </p>
    </div>

  </div>
</section>
      {/* APEX_SEO_SECTION_END */}
    </main>
    );
}
