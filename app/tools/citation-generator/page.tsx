import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import CitationGeneratorWidget from '../../../components/CitationGeneratorWidget';
import {
  BookMarked,
  ChevronRight,
  HelpCircle,
  BookOpen,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/citation-generator';
const OG_IMAGE_URL = 'https://www.moderntrendsnow.store/tools/citation-generator-og-2026.jpg';

export const metadata: Metadata = {
  title: 'Free Citation Generator: IEEE, AMA 11th, Chicago 17th, APA & MLA',
  description:
    'Generate accurate IEEE, AMA 11th, Chicago 17th, APA 7th, and MLA 9th citations in one click for websites, journals, books, and videos. Zero sign-up, zero ads blocking copy, plus BibTeX (.bib) export.',
  keywords: [
    'ieee citation generator',
    'ama citation generator',
    'chicago citation generator',
    'free citation generator',
    'bibtex generator',
    'apa 7 citation generator',
    'mla 9 citation generator',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Free Citation Generator (IEEE, AMA, Chicago, APA & MLA + BibTeX)',
    description:
      'Instant ad-free academic citations with saved bibliography list, in-text formatting, and one-click .txt / .bib export.',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1600,
        height: 900,
        alt: 'Free Citation Generator supporting IEEE, AMA 11th, Chicago 17th, APA 7th, and MLA 9th',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Citation Generator (IEEE, AMA & Chicago 2026)',
    description: 'Build accurate reference lists and export BibTeX locally with zero login required.',
    images: [OG_IMAGE_URL],
  },
};

const STYLE_COMPARISON = [
  { style: 'IEEE', bestFor: 'Engineering, Computer Science & Electronics', inText: '[1]', order: 'Numbered by first appearance' },
  { style: 'AMA 11th', bestFor: 'Medicine, Nursing, Biology & Public Health', inText: 'Superscript 1', order: 'Numbered by first appearance' },
  { style: 'Chicago 17th', bestFor: 'History, Publishing & Humanities', inText: '(Smith 2026, 14)', order: 'Alphabetical by author last name' },
  { style: 'APA 7th', bestFor: 'Psychology, Education & Social Sciences', inText: '(Smith, 2026)', order: 'Alphabetical by author last name' },
  { style: 'MLA 9th', bestFor: 'Literature, Languages & Cultural Studies', inText: '(Smith 14)', order: 'Alphabetical by author last name' },
];

const FAQS = [
  {
    q: 'What is the difference between IEEE, AMA, and Chicago citation styles?',
    a: 'IEEE and AMA use numbered reference lists ordered by first mention in your paper ([1] for IEEE, superscript numbers for AMA). Chicago 17th uses author-date or footnote styles with an alphabetical bibliography.',
  },
  {
    q: 'Does this citation generator require a login or paywall to copy citations?',
    a: 'No. Every citation, in-text snippet, bibliography list, and BibTeX (.bib) export is 100% free with zero sign-up, zero daily copy limits, and zero video ads blocking your clipboard.',
  },
  {
    q: 'Where are my saved bibliography citations stored?',
    a: 'Saved citations are stored strictly inside your own browser using localStorage. Nothing you type is sent to any external server.',
  },
  {
    q: 'Can I export my references directly to LaTeX / Overleaf?',
    a: 'Yes. Click "Copy .bib" for any single reference or "Export .bib" under the Saved Bibliography List to download a ready-to-import BibTeX file for LaTeX or Overleaf.',
  },
  {
    q: 'How should I cite a website with no author?',
    a: 'Leave the Author First and Last Name fields blank and enter the Website Name instead. Our generator adjusts the prefix automatically across IEEE, AMA, Chicago, APA, and MLA.',
  },
];

export default function CitationGeneratorPage() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Free Citation Generator (IEEE, AMA 11th, Chicago 17th, APA 7th & MLA 9th)',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    image: OG_IMAGE_URL,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description:
      'Client-side academic citation generator supporting IEEE, AMA 11th, Chicago 17th, APA 7th, and MLA 9th formats with in-text previews, saved bibliographies, and BibTeX (.bib) export.',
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
      { '@type': 'ListItem', position: 3, name: 'Citation Generator', item: PAGE_URL },
    ],
  };

  return (
    <div className="min-h-screen bg-[#05070c] text-slate-200 flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono text-slate-400 mb-6">
          <Link href="/" className="hover:text-amber-300 transition">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/tools" className="hover:text-amber-300 transition">Tools</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-emerald-300">Citation Generator</span>
        </nav>

        <header className="mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <BookMarked className="h-3.5 w-3.5" />
            Tool #24 • Zero Login • BibTeX Export
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
            Free Citation Generator: IEEE, AMA 11th, Chicago 17th, APA &amp; MLA
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Create clean academic references instantly for websites, journals, books, and YouTube videos. Copy formatted citations and in-text tags with one click, save your full bibliography locally, and export ready-to-use .txt or BibTeX (.bib) files.
          </p>
        </header>

        <section className="mb-14">
          <CitationGeneratorWidget />
        </section>

        {/* Style Matrix */}
        <section className="mb-14 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Which Citation Style Should You Use?
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0e17]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-xs font-mono uppercase text-amber-300">
                  <th className="p-4">Style</th>
                  <th className="p-4">Best For</th>
                  <th className="p-4">In-Text Format</th>
                  <th className="p-4">Reference Order</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {STYLE_COMPARISON.map((row) => (
                  <tr key={row.style}>
                    <td className="p-4 font-bold text-emerald-300">{row.style}</td>
                    <td className="p-4 text-white">{row.bestFor}</td>
                    <td className="p-4 font-mono text-amber-300">{row.inText}</td>
                    <td className="p-4">{row.order}</td>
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
            <h2 className="text-base font-bold text-white">100% Local &amp; Private Research Workspace</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Unlike ad-heavy citation sites that lock copies behind popups or accounts, this tool runs entirely in your browser memory with automatic localStorage bibliography saving.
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

        {/* Related Productivity Tools */}
        <section className="rounded-3xl border border-white/10 bg-[#0b0e17] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 font-bold mb-3">
            <BookOpen className="h-4 w-4" />
            Related Research &amp; Writing Tools
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/blog/ieee-vs-ama-vs-chicago-citation-format-guide"
              className="group rounded-2xl border border-sky-400/25 bg-sky-500/[0.04] p-5 hover:border-sky-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-sky-300 mb-1">Field Guide #29</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-sky-300 transition">
                IEEE vs AMA 11th vs Chicago 17th Citation Guide
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Read examples &amp; rules <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/reading-speed-test"
              className="group rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.04] p-5 hover:border-emerald-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Tool #23</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                Reading Speed Test (Effective WPM + Quiz &amp; RSVP)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Measure reading speed <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/print-test-page"
              className="group rounded-2xl border border-amber-400/25 bg-amber-500/[0.04] p-5 hover:border-amber-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Tool #22</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                Free Print Test Page (CMYK, B&amp;W &amp; Nozzle Purge)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Check printer before essays <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
