import './globals.css';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { getSiteWideSchemas } from '../lib/structuredData';

export const viewport: Viewport = {
  themeColor: '#08090d',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'Modern Trends Now | Ergonomic Desk Tools & Curated Gear',
  description:
    'Ergonomic workspace engineering calculators, ISO 9241-5 desk standards, and top 1% minimalist desk gear curated for focus and posture.',
  keywords: [
    'modern trends now',
    'ergonomic desk height calculator',
    'standing desk height calculator',
    'minimalist workspace',
    'smart ambient lighting',
    'desk organization aesthetic',
    'cozy room gadgets 2026',
  ],
  authors: [{ name: 'Modern Trends Now Editorial Studio' }],
  metadataBase: new URL('https://www.moderntrendsnow.store'),
  alternates: {
    types: {
      'application/rss+xml': 'https://www.moderntrendsnow.store/rss.xml',
    },
  },
  robots: {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large',
    'max-snippet': -1,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'JRt7V8qXjJiQM5nW4YmsTcSPwQe_4Mh96AORRorQr0o',
    other: {
      'p:domain_verify': 'a8d45f72fc74186b14b460995c711d27',
      'ahrefs-site-verification': 'c2a62bcde7a191be944206f0ce6119858e4b697813c317ad9ad99ab35f68838a',
      'google-adsense-account': 'ca-pub-1496264225943663',
    },
  },
  openGraph: {
    title: 'Modern Trends Now | Curated Modern Living & Tech',
    description: 'Minimalist desk setups, ambient luminaires, and kinetic desk sculptures. Curated daily.',
    url: 'https://www.moderntrendsnow.store',
    siteName: 'Modern Trends Now',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Modern Trends Now | Curated Aesthetic Living',
    description: 'The finest viral tech gadgets and workspace accessories curated with zero junk.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteSchemas = getSiteWideSchemas();

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1496264225943663"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-[#08090d] text-slate-100 antialiased selection:bg-amber-400 selection:text-black">
        {siteSchemas.map((schema, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <Script
          id="google-tag-gtm"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PC36SCLK"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
