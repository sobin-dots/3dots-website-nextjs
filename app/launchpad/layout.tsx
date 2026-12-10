import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Launchpad | 3dots — Nagercoil",
  description: "Explore Launchpad by 3dots in Nagercoil. Learn how our software & technology solutions help you grow — get started today.",
  alternates: { canonical: "https://3dots.co/launchpad" },
  openGraph: { title: "Launchpad | 3dots — Nagercoil", description: "Explore Launchpad by 3dots in Nagercoil. Learn how our software & technology solutions help you grow — get started today.", url: "https://3dots.co/launchpad" },
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
