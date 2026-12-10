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
        </main>
    );
}
