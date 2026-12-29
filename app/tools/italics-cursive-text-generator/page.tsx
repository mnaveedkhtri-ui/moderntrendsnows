import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import ItalicsCursiveGeneratorWidget from '../../../components/ItalicsCursiveGeneratorWidget';
import { Type, ChevronRight, HelpCircle, BookOpen, ArrowRight, ShieldCheck } from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/italics-cursive-text-generator';
const OG_IMAGE_URL = 'https://www.moderntrendsnow.store/tools/italics-cursive-text-generator-og-2026.jpg';

export const metadata: Metadata = {
  title: 'Italics & Cursive Text Generator (Copy & Paste 2026)',
  description:
    'Free italics generator and cursive font generator with 10 clean Unicode styles: sans italic, bold italic, serif italic, script cursive, gothic calligraphy, outline, and monospace. Includes live Instagram, LinkedIn, and email signature preview.',
  keywords: [
    'italics generator',
    'italic text generator',
    'cursive font generator',
    'cursive text generator',
    'copy paste italic text',
    'bold italic unicode generator',
    'instagram cursive bio generator',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Free Italics & Cursive Text Generator (10 Copy-Paste Styles)',
    description:
      'Convert plain text into copy-paste italics, bold italics, cursive script, and calligraphy with live social bio preview and zero sign-up.',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1600,
        height: 900,
        alt: 'Free Italics and Cursive Text Generator with live social bio preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Italics & Cursive Text Generator (Copy & Paste)',
    description: 'Generate clean Unicode italics, bold italics, and cursive script with zero ads blocking copy.',
    images: [OG_IMAGE_URL],
  },
};

const PLATFORM_SUPPORT = [
  { platform: 'Instagram Bio & Captions', italic: 'Yes', cursive: 'Yes', note: 'Keep bio under 150 characters' },
  { platform: 'LinkedIn Posts & Headlines', italic: 'Yes', cursive: 'Yes', note: 'Best for short hook lines only' },
  { platform: 'X (Twitter) & Threads', italic: 'Yes', cursive: 'Yes', note: 'Renders natively on iOS, Android & web' },
  { platform: 'Discord & Slack', italic: 'Yes (or *text*)', cursive: 'Yes', note: 'Use Markdown *italics* for accessibility' },
  { platform: 'TikTok & YouTube Comments', italic: 'Yes', cursive: 'Yes', note: 'Clean display on modern devices' },
  { platform: 'Word / Google Docs / Notion', italic: 'Use Ctrl+I', cursive: 'Yes', note: 'Native formatting keeps text searchable' },
];

const FAQS = [
  {
    q: 'How does a copy-paste italics generator work without a font file?',
    a: 'It maps standard A-Z letters to official Unicode Mathematical Alphanumeric Symbols that look slanted or scripted. Because they are real text characters rather than CSS styling, you can paste them into social bios, captions, and comments that normally block italics.',
  },
  {
    q: 'What is the difference between Sans-Serif Italic and Serif Italic?',
    a: 'Sans-Serif Italic looks clean and modern, matching Instagram, X, and LinkedIn UI fonts. Serif Italic resembles classic book typography and works well for quotes, titles, and editorial signatures.',
  },
  {
    q: 'Will cursive text show correctly on iPhone and Android?',
    a: 'Yes. Modern iOS, Android, Windows, and macOS systems include built-in Unicode coverage for mathematical italics and script characters, including legacy BMP script exceptions like e, g, and o.',
  },
  {
    q: 'Why should I avoid turning whole paragraphs into Unicode italics or cursive?',
    a: 'Screen readers may read mathematical Unicode characters letter-by-letter, and search engines do not index them like standard words. Stick to short names, hooks, bios, or signatures for clean readability and accessibility.',
  },
  {
    q: 'Are numbers and punctuation converted into italics or cursive?',
    a: 'Standard italics and script blocks in Unicode do not define slanted digits 0-9 or punctuation, so numbers stay crisp and readable beside converted letters. Outline and Monospace styles do include dedicated digits.',
  },
];

export default function ItalicsCursiveGeneratorPage() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Italics & Cursive Text Generator',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    image: OG_IMAGE_URL,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description:
      'Browser-based Unicode italics and cursive text generator featuring 10 clean copy-paste styles, pinned favorites, and live Instagram, LinkedIn, and email signature previews.',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.moderntrendsnow.store' },
      { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.moderntrendsnow.store/tools' },
      { '@type': 'ListItem', position: 3, name: 'Italics & Cursive Generator', item: PAGE_URL },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07090e] text-slate-100 selection:bg-amber-400 selection:text-black">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-6">
          <Link href="/" className="hover:text-white transition">Home</Link>
          <ChevronRight className="h-3 w-3 text-slate-600" />
          <Link href="/tools" className="hover:text-white transition">Tools</Link>
          <ChevronRight className="h-3 w-3 text-slate-600" />
          <span className="text-emerald-400 font-bold">Italics &amp; Cursive Generator</span>
        </nav>

        {/* Hero Header */}
        <header className="mb-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <Type className="h-3.5 w-3.5" />
            <span>Tool #25 • 10 Clean Styles • Zero Login</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Italics &amp; Cursive Text Generator
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Turn plain text into clean copy-paste italics, bold italics, cursive script, gothic calligraphy, outline, and typewriter monospace. Preview how your line looks inside an Instagram bio, LinkedIn post, or email signature before copying.
          </p>
        </header>

        {/* Interactive Widget */}
        <section className="mb-14">
          <ItalicsCursiveGeneratorWidget />
        </section>

        {/* Platform Compatibility Table */}
        <section className="mb-14 space-y-4">
          <h2 className="text-2xl font-bold text-white">Where Copy-Paste Italics &amp; Cursive Work Best</h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0e17]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-xs font-mono uppercase text-amber-300">
                  <th className="p-4">Platform</th>
                  <th className="p-4">Italics</th>
                  <th className="p-4">Cursive Script</th>
                  <th className="p-4">Practical Tip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {PLATFORM_SUPPORT.map((row) => (
                  <tr key={row.platform}>
                    <td className="p-4 font-bold text-white">{row.platform}</td>
                    <td className="p-4 font-mono text-emerald-300">{row.italic}</td>
                    <td className="p-4 font-mono text-emerald-300">{row.cursive}</td>
                    <td className="p-4 text-xs sm:text-sm">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Privacy Note */}
        <section className="mb-14 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] p-5 sm:p-6 flex items-start gap-4">
          <ShieldCheck className="h-6 w-6 text-emerald-300 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white">Instant Local Conversion &amp; Pinned Styles</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every character conversion runs 100% locally in your browser with zero server uploads. Your pinned favorite styles are stored only in your device&apos;s localStorage.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-14 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <HelpCircle className="h-4 w-4" />
            Frequently Asked Questions
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-2">
                <h3 className="font-bold text-white text-sm sm:text-base">{f.q}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Text & Utility Tools */}
        <section className="rounded-3xl border border-white/10 bg-[#0b0e17] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 font-bold mb-3">
            <BookOpen className="h-4 w-4" />
            Related Text &amp; Creator Tools
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/tools/discord-font-generator"
              className="group rounded-2xl border border-sky-400/25 bg-sky-500/[0.04] p-5 hover:border-sky-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-sky-300 mb-1">Tool #21</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-sky-300 transition">
                Discord Font Generator (Markdown &amp; Unicode)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Format Discord text <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/invisible-character"
              className="group rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.04] p-5 hover:border-emerald-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Utility</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                Invisible Character Copy &amp; Paste
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Copy blank text <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/citation-generator"
              className="group rounded-2xl border border-amber-400/25 bg-amber-500/[0.04] p-5 hover:border-amber-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Tool #24</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                Free Citation Generator (IEEE, AMA &amp; Chicago)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Build references <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
