import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Software Engineering | 3dots — Nagercoil",
  description: "Explore Software Engineering by 3dots in Nagercoil. Learn how our software & technology solutions help you grow — get started today.",
  alternates: { canonical: "https://3dots.co/services/software-engineering" },
  openGraph: { title: "Software Engineering | 3dots — Nagercoil", description: "Explore Software Engineering by 3dots in Nagercoil. Learn how our software & technology solutions help you grow — get started today.", url: "https://3dots.co/services/software-engineering" },
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
