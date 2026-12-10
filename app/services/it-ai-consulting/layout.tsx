import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "It Ai Consulting | 3dots — Nagercoil",
  description: "Explore It Ai Consulting by 3dots in Nagercoil. Learn how our software & technology solutions help you grow — get started today.",
  alternates: { canonical: "https://3dots.co/services/it-ai-consulting" },
  openGraph: { title: "It Ai Consulting | 3dots — Nagercoil", description: "Explore It Ai Consulting by 3dots in Nagercoil. Learn how our software & technology solutions help you grow — get started today.", url: "https://3dots.co/services/it-ai-consulting" },
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
