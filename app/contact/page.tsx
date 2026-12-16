import type { Metadata } from 'next';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "./components/HeroSection";
import ContactLayout from "./components/ContactLayout";

export const metadata: Metadata = {
  title: "Contact 3dots | Nagercoil",
  description: "Get in touch with 3dots in Nagercoil to discuss your software engineering, MVP launchpad, or AI automation project.",
  alternates: { canonical: "https://3dots.co/contact" },
  openGraph: { title: "Contact 3dots | Nagercoil", description: "Get in touch with 3dots in Nagercoil to discuss your software engineering, MVP launchpad, or AI automation project.", url: "https://3dots.co/contact" },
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
