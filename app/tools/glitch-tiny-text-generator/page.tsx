import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import GlitchTinyTextGeneratorWidget from '../../../components/GlitchTinyTextGeneratorWidget';
import { Sparkles, ChevronRight, HelpCircle, BookOpen, ArrowRight, ShieldCheck } from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/glitch-tiny-text-generator';
const OG_IMAGE_URL = 'https://www.moderntrendsnow.store/tools/glitch-tiny-text-generator-og-2026.jpg';

export const metadata: Metadata = {
  title: 'Glitch & Tiny Text Generator (Zalgo, Small Caps & Subscript)',
  description:
    'Free glitch text generator (zalgo) and tiny text generator with adjustable intensity (1-10), up/mid/down toggles, UTF-16 Discord counter, small caps, superscript, subscript, upside down, and vaporwave copy-paste styles.',
  keywords: [
    'glitch text generator',
    'zalgo text generator',
    'tiny text generator',
    'small text generator',
    'small caps generator',
    'superscript text generator',
    'cursed text generator',
    'upside down text generator',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Free Glitch (Zalgo) & Tiny Text Generator (Copy & Paste)',
    description:
      'Generate cursed zalgo glitch text with safe intensity controls plus tiny superscript, subscript, small caps, upside down, and bubble text.',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1600,
        height: 900,
        alt: 'Glitch Zalgo and Tiny Unicode Text Generator interface preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Glitch & Tiny Text Generator (Copy & Paste)',
    description: 'Adjustable zalgo glitch intensity plus clean tiny text, small caps, and flipped Unicode.',
    images: [OG_IMAGE_URL],
  },
};

const PLATFORM_SUPPORT = [
  { platform: 'Discord Chat & Nicknames', tiny: 'Yes', glitch: 'Level 1-4 Safe', note: 'Heavy zalgo counts fast against the 2,000 UTF-16 limit' },
  { platform: 'Instagram Bio & Captions', tiny: 'Yes', glitch: 'Level 1-3 Only', note: 'Extreme combining marks may clip vertically on mobile' },
  { platform: 'TikTok & YouTube Comments', tiny: 'Yes', glitch: 'Level 1-3 Safe', note: 'Small caps and superscript display cleanly on iOS/Android' },
  { platform: 'X (Twitter) & Threads', tiny: 'Yes', glitch: 'Level 1-4 Safe', note: 'Each combining mark counts toward character limits' },
  { platform: 'Reddit & Forums', tiny: 'Yes', glitch: 'Use ^text or Light', note: 'Reddit Markdown natively supports ^superscript' },
  { platform: 'Google Docs / Word / SEO', tiny: 'Use native styles', glitch: 'Avoid', note: 'Unicode glitch text hurts readability and screen readers' },
];

const FAQS = [
  {
    q: 'How does a glitch (zalgo) text generator actually work?',
    a: 'Zalgo text attaches multiple Unicode combining diacritical marks (accents, bars, and dots) above, through, and below normal letters. Because browsers render every attached mark on the same character cell, the text looks corrupted or dripping without using images or custom fonts.',
  },
  {
    q: 'What is the difference between tiny superscript, subscript, and small caps?',
    a: 'Small caps replace lowercase letters with miniature uppercase glyphs sitting on the baseline, making them the cleanest choice for bios. Superscript raises smaller characters above the baseline, while subscript drops supported letters and numbers slightly below it.',
  },
  {
    q: 'Why does Discord reject or shorten my zalgo text?',
    a: 'Discord enforces a 2,000 character limit measured in UTF-16 code units, not visible letters. One visible letter with 10 combining marks actually uses 11 UTF-16 units. Keep glitch intensity at Level 1 to 4 and watch the built-in meter before sending.',
  },
  {
    q: 'Why do a few letters like q or z look normal in subscript?',
    a: 'The official Unicode standard does not include dedicated subscript code points for every English letter (such as q, f, g, or z). Rather than showing broken boxes, this generator leaves unsupported characters clean and readable.',
  },
  {
    q: 'Are glitch and tiny Unicode fonts safe for accessibility and SEO?',
    a: 'Screen readers often struggle with stacked combining marks and read stylized Unicode symbols letter-by-letter. Use glitch or tiny text sparingly for playful handles, memes, or short decorative tags instead of paragraphs, navigation links, or headings.',
  },
];

export default function GlitchTinyTextGeneratorPage() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Glitch & Tiny Text Generator',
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
      'Client-side Unicode glitch (zalgo) and tiny text generator with adjustable combining mark intensity, direction toggles, UTF-16 Discord counter, small caps, superscript, subscript, and flipped text.',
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
      { '@type': 'ListItem', position: 3, name: 'Glitch & Tiny Text Generator', item: PAGE_URL },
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
          <span className="text-violet-300 font-bold">Glitch &amp; Tiny Text Generator</span>
        </nav>

        {/* Hero Header */}
        <header className="mb-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-violet-300 font-bold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Tool #26 • Zalgo + Tiny Text • Zero Login</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Glitch &amp; Tiny Text Generator
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Create copy-paste cursed zalgo glitch text with adjustable intensity (1 to 10) and direction toggles, plus 7 clean mini Unicode styles including small caps, tiny superscript, subscript, upside down, strikethrough, bubble, and wide vaporwave.
          </p>
        </header>

        {/* Interactive Widget */}
        <section className="mb-14">
          <GlitchTinyTextGeneratorWidget />
        </section>

        {/* Platform Compatibility Table */}
        <section className="mb-14 space-y-4">
          <h2 className="text-2xl font-bold text-white">Platform Compatibility &amp; Safe Intensity Guide</h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0e17]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-xs font-mono uppercase text-amber-300">
                  <th className="p-4">Platform</th>
                  <th className="p-4">Tiny Text</th>
                  <th className="p-4">Glitch / Zalgo</th>
                  <th className="p-4">Practical Tip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {PLATFORM_SUPPORT.map((row) => (
                  <tr key={row.platform}>
                    <td className="p-4 font-bold text-white">{row.platform}</td>
                    <td className="p-4 font-mono text-emerald-300">{row.tiny}</td>
                    <td className="p-4 font-mono text-violet-300">{row.glitch}</td>
                    <td className="p-4 text-xs sm:text-sm">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Companion Guide Banner */}
        <section className="mb-14 rounded-2xl border border-amber-400/25 bg-amber-500/[0.04] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold">
              Companion Guide • Blog #30
            </div>
            <h2 className="text-lg font-bold text-white">
              Unicode Zalgo Glitch vs Tiny Text: Limits, Accessibility &amp; Best Uses
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Learn how combining marks inflate UTF-16 character counts, why some subscript letters are missing in Unicode, and when to avoid cursed text.
            </p>
          </div>
          <Link
            href="/blog/zalgo-glitch-vs-tiny-text-unicode-guide"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 px-4 py-2.5 text-xs font-mono font-black text-slate-950 transition"
          >
            Read Guide <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>

        {/* Privacy Note */}
        <section className="mb-14 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] p-5 sm:p-6 flex items-start gap-4">
          <ShieldCheck className="h-6 w-6 text-emerald-300 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white">100% Client-Side Conversion &amp; Local Favorites</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              All Unicode conversions and randomized zalgo combining marks execute strictly inside your browser with zero tracking or server uploads. Pinned style stars stay in your device&apos;s localStorage.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-14 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-300 font-bold">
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
              href="/tools/italics-cursive-text-generator"
              className="group rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.04] p-5 hover:border-emerald-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Tool #25</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                Italics &amp; Cursive Text Generator
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                10 clean bio styles <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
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
              className="group rounded-2xl border border-amber-400/25 bg-amber-500/[0.04] p-5 hover:border-amber-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Utility</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                Invisible Character Copy &amp; Paste
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Copy blank text <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
