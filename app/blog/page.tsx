import type { Metadata } from 'next';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "./components/HeroSection";
import BlogGridListing from "./components/BlogGridListing";

export const metadata: Metadata = {
  title: "Blog & Engineering Insights | 3dots",
  description: "Read technical articles, AI engineering guides, and product development insights from the 3dots team.",
  alternates: { canonical: "https://3dots.co/blog" },
  openGraph: { title: "Blog & Engineering Insights | 3dots", description: "Read technical articles, AI engineering guides, and product development insights from the 3dots team.", url: "https://3dots.co/blog" },
};

export default function BlogPage() {
    return (
         <main className="min-h-screen  overflow-hidden text-slate-800 pb-0 bg-[#F4F6FB]">
            <Navbar />

            <HeroSection />

            <BlogGridListing />

          
            <Footer />
        </main>
    );
}
