import type { Metadata } from 'next';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "./components/HeroSection";
import ContactLayout from "./components/ContactLayout";

export const metadata: Metadata = {
  title: "Contact | 3dots — Nagercoil",
  description: "Explore Contact by 3dots in Nagercoil. Learn how our software & technology solutions help you grow — get started today.",
  alternates: { canonical: "https://3dots.co/contact" },
  openGraph: { title: "Contact | 3dots — Nagercoil", description: "Explore Contact by 3dots in Nagercoil. Learn how our software & technology solutions help you grow — get started today.", url: "https://3dots.co/contact" },
};

export default function ContactPage() {
    return (
        <main className="min-h-screen  overflow-hidden text-slate-800 pb-0 bg-[#F4F6FB]">
            <Navbar />

            <HeroSection />

            <ContactLayout />

            <Footer />
        </main>
    );
}
