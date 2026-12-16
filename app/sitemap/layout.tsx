import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Sitemap | 3dots — Nagercoil",
  description: "Explore Sitemap by 3dots in Nagercoil. Learn how our software & technology team delivers scalable solutions — get in touch today.",
  alternates: { canonical: "https://3dots.co/sitemap" },
  openGraph: { title: "Sitemap | 3dots — Nagercoil", description: "Explore Sitemap by 3dots in Nagercoil. Learn how our software & technology team delivers scalable solutions — get in touch today.", url: "https://3dots.co/sitemap" },
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
