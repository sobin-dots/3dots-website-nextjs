import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';

import { Providers } from '@/components/Providers';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import organizationSchema from '@/public/schema-organization.json';
import faqSchema from '@/public/schema-faq.json';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: '3dots | Your Virtual CTO',
  description: 'We handle all the software development domain of any company. Software Development, Startup Launch Pad, Workflow Automation.',
  icons: {
    icon: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c'),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body className={`${outfit.variable} font-sans antialiased bg-brand-50 text-slate-800`}>
        <GoogleAnalytics />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
