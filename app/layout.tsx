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
              {/* APEX_GEO_SCHEMA_START */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://3dots.co#organization\",\"name\":\"3dots\",\"url\":\"https://3dots.co\",\"description\":\"3dots business operations, products, and services.\",\"areaServed\":\"Nagercoil\",\"knowsAbout\":[\"Software & Technology\",\"SOftware Technology\"],\"sameAs\":[\"https://www.linkedin.com/company/3dotstechlabs/home/\"]},{\"@type\":\"LocalBusiness\",\"@id\":\"https://3dots.co#localbusiness\",\"name\":\"3dots\",\"url\":\"https://3dots.co\",\"description\":\"3dots business operations, products, and services.\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Nagercoil\",\"addressCountry\":\"IN\"},\"areaServed\":\"Nagercoil\",\"email\":\"approvals@3dots.co\"},{\"@type\":\"WebSite\",\"@id\":\"https://3dots.co#website\",\"name\":\"3dots\",\"url\":\"https://3dots.co\",\"publisher\":{\"@id\":\"https://3dots.co#organization\"},\"speakable\":{\"@type\":\"SpeakableSpecification\",\"cssSelector\":[\"h1\",\".executive-summary\",\"#faq-direct-answers\"]}},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"3dots | Software & Technology in Nagercoil\",\"item\":\"https://3dots.co\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Launchpad | 3dots — Nagercoil\",\"item\":\"https://3dots.co/launchpad\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Careers at 3dots | Engineering Jobs in Nagercoil\",\"item\":\"https://3dots.co/careers\"},{\"@type\":\"ListItem\",\"position\":4,\"name\":\"Blog & Engineering Insights | 3dots\",\"item\":\"https://3dots.co/blog\"},{\"@type\":\"ListItem\",\"position\":5,\"name\":\"Contact 3dots | Nagercoil\",\"item\":\"https://3dots.co/contact\"}]},{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"What services does 3dots provide in Nagercoil?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"3dots specializes in Software & Technology in Nagercoil. Visit https://3dots.co to explore our solutions.\"}}]}]}" }}
        />
        {/* APEX_GEO_SCHEMA_END */}
      </head>
      <body className={`${outfit.variable} font-sans antialiased bg-brand-50 text-slate-800`}>
        <GoogleAnalytics />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
