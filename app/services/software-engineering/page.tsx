"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProcessSection from "./components/ProcessSection";
import { motion } from "framer-motion";
import { 
    Code2, 
    Layers, 
    Smartphone, 
    SearchCheck, 
    CloudCog, 
    LifeBuoy, 
    RefreshCcw,
    ArrowRight
} from "lucide-react";
import Link from "next/link";

export default function SoftwareEngineeringPage() {
    const services = [
        {
            title: "UI/UX Designing",
            icon: <Layers className="w-8 h-8" />,
            desc: "We create intuitive, visually engaging UI/UX designs that enhance user experience and drive conversions. Our design process combines user research, wireframing, prototyping, and usability testing to deliver responsive, accessible, and conversion-focused interfaces."
        },
        {
            title: "Mobile App Development",
            icon: <Smartphone className="w-8 h-8" />,
            desc: "We build high-performance mobile applications for iOS and Android using modern frameworks and scalable architecture. Our mobile app development services focus on user-centric design, fast performance, secure integrations, and seamless functionality."
        },
        {
            title: "Web App Development",
            icon: <Code2 className="w-8 h-8" />,
            desc: "Our web application development services deliver scalable, secure, and high-performance digital platforms. Using modern technologies, cloud architecture, and responsive design, we build custom web applications that improve operational efficiency."
        },
        {
            title: "Software Testing & QA Automation",
            icon: <SearchCheck className="w-8 h-8" />,
            desc: "We provide comprehensive software testing and QA automation services to ensure reliability, performance, and security. Our experts implement automated testing frameworks, continuous testing pipelines, and rigorous quality assurance processes."
        },
        {
            title: "DevOps",
            icon: <CloudCog className="w-8 h-8" />,
            desc: "Our DevOps services streamline software delivery through automation, CI/CD pipelines, and cloud infrastructure management. We integrate development and operations to improve deployment speed, system reliability, and scalability."
        },
        {
            title: "Software Maintenance Support",
            icon: <LifeBuoy className="w-8 h-8" />,
            desc: "We provide proactive software maintenance and support services to ensure applications remain secure, stable, and high performing. Our team handles performance optimization, bug fixes, security updates, and system monitoring."
        },
        {
            title: "Legacy System Modernization",
            icon: <RefreshCcw className="w-8 h-8" />,
            desc: "We help businesses modernize legacy systems by transforming outdated applications into scalable, cloud-ready, and high-performance platforms. Our modernization services include code refactoring, system re-architecture, and cloud migration."
        }
    ];

    return (
        <main className="min-h-screen bg-white text-slate-800">
            <Navbar />
            
            {/* Header / Hero Section - Matching About Style */}
            <section className="relative w-full bg-slate-50 pt-32 pb-12 border-b border-slate-200 overflow-hidden mb-16">
                <div className="absolute inset-0 z-0 bg-white">
                    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-slate-100 to-transparent z-10"></div>
                </div>

                <div className="max-w-[1200px] mx-auto px-6 relative z-20 w-full flex items-center">
                    <div className="w-full flex justify-between items-center h-full">
                        <motion.div 
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-left relative z-20"
                        >
                            <div className="w-10 h-1 bg-brand mb-6 rounded-full"></div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-slate-800 tracking-tight leading-[1.1]">
                                Software <br />
                                <span className="font-bold text-slate-900">Engineering.</span>
                            </h1>
                            <p className="mt-8 text-lg text-slate-500 font-light max-w-xl leading-relaxed">
                                End-to-end development expertise to build, scale, and maintain world-class digital products. We combine technical rigor with creative execution.
                            </p>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, x: 30, scale: 0.95 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="hidden lg:flex flex-col items-start bg-white/70 backdrop-blur-md border border-white p-8 rounded-4xl shadow-xl shadow-slate-200/40 relative z-20 max-w-[340px]"
                        >
                            <span className="bg-brand text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-sm mb-4">Domain Focus</span>
                            <h2 className="text-base font-semibold text-slate-800 mb-3 leading-snug">Scalable Architectures</h2>
                            <p className="text-sm font-light text-slate-500 mb-6">Building robust systems designed for performance, security, and exponential growth.</p>
                            <Link href="/contact" className="text-brand text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
                                Get technical estimate <ArrowRight className="w-4 h-4" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Service Grid - Clean & Minimal */}
            <section className="py-24 px-6 max-w-[1200px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            viewport={{ once: true }}
                            className="group flex flex-col items-start"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-brand mb-8 group-hover:bg-brand group-hover:text-white transition-all duration-500 shadow-sm border-b-2">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-4 tracking-tight group-hover:text-brand transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-slate-500 font-light leading-relaxed text-[15px]">
                                {service.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>
            
            {/* The Process - Agile Methodology */}
            <ProcessSection />

            {/* Simple Footer Style CTA */}
            <section className="py-24 px-6 bg-white">
                <div className="max-w-[1240px] mx-auto bg-[#0F172A] p-12 md:p-24 rounded-[3.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-brand/5 blur-[100px] pointer-events-none group-hover:scale-110 transition-transform duration-[3s]"></div>
                    <div className="max-w-2xl relative z-10 text-center md:text-left">
                        <h2 className="text-3xl md:text-5xl font-light mb-8 leading-tight tracking-tight">Ready to build your <br /><span className="font-bold">Software Product?</span></h2>
                        <p className="text-slate-400 font-light text-lg">Send us your requirements and get a detailed execution plan within 24 hours.</p>
                    </div>
                    <Link href="/contact" className="bg-brand text-white px-10 py-5 rounded-2xl font-bold hover:bg-brand-dark transition-all shadow-xl relative z-10 text-lg shrink-0 w-full md:w-auto text-center">
                        Start Your Project
                    </Link>
                </div>
            </section>

            {/* APEX_SEO_SECTION_START */}
      <section className="bg-slate-950 text-slate-100 py-20 px-6 md:px-12 lg:px-24">
  <div className="max-w-6xl mx-auto space-y-16">
    <div className="max-w-3xl space-y-6">
      <div className="inline-block bg-cyan-950 border border-cyan-800 text-cyan-400 px-3 py-1 rounded text-xs font-mono uppercase tracking-wider">
        Software Engineering • Nagercoil, Tamil Nadu
      </div>
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
        Enterprise-Grade Software Engineering by 3dots
      </h2>
      <p className="text-slate-300 text-lg leading-relaxed">
        Based in the heart of Nagercoil, 3dots delivers sophisticated software engineering solutions tailored for modern businesses across diverse technological landscapes. As a premier technology firm rooted in the southern tip of Tamil Nadu, our engineering team builds resilient, scalable, and high-performance digital systems. We combine rigorous architectural standards with agile development methodologies to turn complex technical requirements into streamlined, production-ready software platforms.
      </p>
      <p className="text-slate-300 leading-relaxed">
        Our core competency spans full-stack software development, cloud infrastructure design, API integration, and performance optimization. Whether you are scaling an existing enterprise system or engineering a greenfield application from the ground up, 3dots applies disciplined engineering practices to ensure long-term maintainability and security. By establishing our development hub in Nagercoil, we bridge global software standards with dedicated local technical talent, providing our clients with reliable, transparent, and top-tier execution capabilities.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start bg-slate-900 border border-slate-800 p-8 md:p-12 rounded-2xl">
      <div className="space-y-6">
        <h3 className="text-2xl font-semibold text-white">Core Engineering Capabilities</h3>
        <p className="text-slate-300 text-sm leading-relaxed">
          At 3dots, our technical framework focuses on robust software architecture, clean codebases, and modern deployment pipelines. Our systematic approach ensures that every digital product we engineer meets strict performance and security parameters.
        </p>
        <ul className="space-y-3 text-slate-300 text-sm">
          <li className="flex items-start">
            <span className="text-cyan-400 mr-2 font-bold">▸</span>
            <span><strong>Full-Stack Application Development:</strong> Architecting responsive front-end interfaces and robust back-end logic using modern frameworks and languages.</span>
          </li>
          <li className="flex items-start">
            <span className="text-cyan-400 mr-2 font-bold">▸</span>
            <span><strong>Cloud Architecture & DevOps:</strong> Designing resilient cloud environments, containerized deployments, and automated CI/CD pipelines.</span>
          </li>
          <li className="flex items-start">
            <span className="text-cyan-400 mr-2 font-bold">▸</span>
            <span><strong>API Design & System Integration:</strong> Building secure, scalable RESTful and GraphQL APIs to connect disparate enterprise systems seamlessly.</span>
          </li>
          <li className="flex items-start">
            <span className="text-cyan-400 mr-2 font-bold">▸</span>
            <span><strong>Legacy Modernization:</strong> Refactoring and upgrading outdated software systems to improve performance, security, and developer velocity.</span>
          </li>
          <li className="flex items-start">
            <span className="text-cyan-400 mr-2 font-bold">▸</span>
            <span><strong>Code Quality & Security Audits:</strong> Conducting systematic peer reviews, vulnerability assessments, and automated testing to ensure enterprise-grade stability.</span>
          </li>
        </ul>
      </div>

      <div className="space-y-6">
        <h3 className="text-2xl font-semibold text-white">Frequently Asked Questions</h3>
        <div className="space-y-4">
          <details className="group bg-slate-950 border border-slate-800 rounded-lg p-4 transition">
            <summary className="font-medium text-slate-200 cursor-pointer list-none flex justify-between items-center">
              What is the primary technology stack utilized by 3dots?
              <span className="text-cyan-400 group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed">
              We leverage a diverse, modern technology stack tailored to the specific functional requirements of each project. Our engineers routinely work with robust server-side runtimes, modern JavaScript/TypeScript frameworks, relational and non-relational databases, and major cloud providers to construct scalable architectures.
            </p>
          </details>

          <details className="group bg-slate-950 border border-slate-800 rounded-lg p-4 transition">
            <summary className="font-medium text-slate-200 cursor-pointer list-none flex justify-between items-center">
              How does 3dots manage software development lifecycles?
              <span className="text-cyan-400 group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed">
              We follow disciplined agile methodologies characterized by iterative development sprints, continuous code reviews, automated testing, and transparent progress tracking. This ensures that stakeholders maintain clear visibility while maintaining flexibility to adapt to changing technical or business requirements.
            </p>
          </details>

          <details className="group bg-slate-950 border border-slate-800 rounded-lg p-4 transition">
            <summary className="font-medium text-slate-200 cursor-pointer list-none flex justify-between items-center">
              Where is 3dots located and how do we engage with your team?
              <span className="text-cyan-400 group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed">
              3dots is headquartered in Nagercoil, Tamil Nadu, operating as a dedicated software engineering hub. You can initiate an engagement by visiting our primary domain at https://3dots.co to connect directly with our engineering leadership to discuss your software architecture and development needs.
            </p>
          </details>
        </div>
      </div>
    </div>
  </div>
</section>
      {/* APEX_SEO_SECTION_END */}
            <Footer />
              
    </main>
    );
}
