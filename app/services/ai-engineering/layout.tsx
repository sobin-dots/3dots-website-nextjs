import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Ai Engineering | 3dots — Nagercoil",
  description: "Explore Ai Engineering by 3dots in Nagercoil. Learn how our software & technology solutions help you grow — get started today.",
  alternates: { canonical: "https://3dots.co/services/ai-engineering" },
  openGraph: { title: "Ai Engineering | 3dots — Nagercoil", description: "Explore Ai Engineering by 3dots in Nagercoil. Learn how our software & technology solutions help you grow — get started today.", url: "https://3dots.co/services/ai-engineering" },
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
