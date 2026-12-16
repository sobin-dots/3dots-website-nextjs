import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "It Ai Consulting | 3dots — Nagercoil",
  description: "Explore It Ai Consulting by 3dots in Nagercoil. Learn how our software & technology team delivers scalable solutions — get in touch today.",
  alternates: { canonical: "https://3dots.co/services/it-ai-consulting" },
  openGraph: { title: "It Ai Consulting | 3dots — Nagercoil", description: "Explore It Ai Consulting by 3dots in Nagercoil. Learn how our software & technology team delivers scalable solutions — get in touch today.", url: "https://3dots.co/services/it-ai-consulting" },
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
