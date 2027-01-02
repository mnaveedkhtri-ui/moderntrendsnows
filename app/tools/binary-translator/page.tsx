import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import BinaryTranslatorWidget from '../../../components/BinaryTranslatorWidget';
import { Binary, ChevronRight, HelpCircle, BookOpen, ArrowRight, ShieldCheck } from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/binary-translator';
const OG_IMAGE_URL = 'https://www.moderntrendsnow.store/tools/binary-translator-og-2026.jpg';

export const metadata: Metadata = {
  title: 'Binary Translator & Decoder (Text to Binary & ASCII)',
  description:
    'Free binary translator and binary decoder with auto-detect Text to Binary and Binary to ASCII/UTF-8 conversion, simultaneous Hex, Decimal, and Octal outputs, plus an interactive 8-bit weight inspector.',
  keywords: [
    'binary translator',
    'binary code translator',
    'binary decoder',
    'binary to ascii',
    'text to binary',
    'english to binary translator',
    'binary to text converter',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Free Binary Translator & ASCII Decoder (Interactive 8-Bit Tool)',
    description:
      'Translate text to binary or decode binary code to ASCII/UTF-8 text instantly with Hex, Decimal, Octal, and a visual 8-bit weight inspector.',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1600,
        height: 900,
        alt: 'Binary Translator and ASCII Decoder with interactive 8-bit weight inspector',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Binary Translator & ASCII Decoder (Free Tool)',
    description: 'Auto-detect Text <-> Binary with Hex, Decimal, Octal, and visual 8-bit decoding.',
    images: [OG_IMAGE_URL],
  },
};

const ASCII_QUICK_REF = [
  { char: 'A', dec: 65, hex: '41', bin: '01000001' },
  { char: 'B', dec: 66, hex: '42', bin: '01000010' },
  { char: 'H', dec: 72, hex: '48', bin: '01001000' },
  { char: 'a', dec: 97, hex: '61', bin: '01100001' },
  { char: 'b', dec: 98, hex: '62', bin: '01100010' },
  { char: 'i', dec: 105, hex: '69', bin: '01101001' },
  { char: '0', dec: 48, hex: '30', bin: '00110000' },
  { char: '1', dec: 49, hex: '31', bin: '00110001' },
  { char: 'Space', dec: 32, hex: '20', bin: '00100000' },
];

const FAQS = [
  {
    q: 'How do I convert binary code to English text?',
    a: 'Paste your string of 0s and 1s into the box above. With Auto-Detect ON, the decoder splits the bits into 8-bit bytes, converts each byte to its decimal ASCII/UTF-8 value, and displays the decoded English text instantly.',
  },
  {
    q: 'What is the difference between 7-bit ASCII and 8-bit binary?',
    a: 'Standard ASCII uses values 0 to 127, which fit in 7 bits. Modern computers store characters in 8-bit bytes by padding the left side with a leading 0 (for example, A is 1000001 in 7-bit and 01000001 in 8-bit).',
  },
  {
    q: 'What does 01001000 01101001 mean in binary?',
    a: '01001000 equals 72 in decimal (capital H), and 01101001 equals 105 in decimal (lowercase i). Together they spell "Hi".',
  },
  {
    q: 'Does this binary translator support emojis and non-English letters?',
    a: 'Yes. Unlike older ASCII-only converters, this tool uses native UTF-8 TextEncoder and TextDecoder APIs, so accented characters, Arabic, Urdu, and emojis encode and decode cleanly into multi-byte binary sequences.',
  },
  {
    q: 'What does the 0b prefix format do?',
    a: 'The 0b prefix marks a number literal as binary in programming languages such as Python, JavaScript, Rust, and C++. Use the 0b Prefix toggle when copying binary directly into code.',
  },
];

export default function BinaryTranslatorPage() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Binary Translator & ASCII Decoder',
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
      'Auto-detecting Text to Binary and Binary to ASCII/UTF-8 decoder with simultaneous Hexadecimal, Decimal, and Octal outputs plus an interactive 8-bit weight inspector.',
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
      { '@type': 'ListItem', position: 3, name: 'Binary Translator & Decoder', item: PAGE_URL },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07090e] text-slate-100 selection:bg-amber-400 selection:text-black">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <nav className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-6">
          <Link href="/" className="hover:text-white transition">Home</Link>
          <ChevronRight className="h-3 w-3 text-slate-600" />
          <Link href="/tools" className="hover:text-white transition">Tools</Link>
          <ChevronRight className="h-3 w-3 text-slate-600" />
          <span className="text-emerald-300 font-bold">Binary Translator &amp; Decoder</span>
        </nav>

        <header className="mb-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <Binary className="h-3.5 w-3.5" />
            <span>Tool #27 • Auto-Detect • Full UTF-8 • Zero Login</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Binary Translator &amp; ASCII Decoder
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Convert English text to binary code or decode 0s and 1s back into ASCII and UTF-8 text in real time. Includes simultaneous Hex, Decimal, and Octal outputs plus an interactive 8-bit weight inspector.
          </p>
        </header>

        <section className="mb-14">
          <BinaryTranslatorWidget />
        </section>

        {/* Quick ASCII Table */}
        <section className="mb-14 space-y-4">
          <h2 className="text-2xl font-bold text-white">Quick ASCII to Binary Reference Table</h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0e17]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-xs font-mono uppercase text-amber-300">
                  <th className="p-4">Character</th>
                  <th className="p-4">Decimal (ASCII)</th>
                  <th className="p-4">Hex</th>
                  <th className="p-4">8-Bit Binary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300 font-mono">
                {ASCII_QUICK_REF.map((row) => (
                  <tr key={row.char}>
                    <td className="p-4 font-bold text-white">{row.char}</td>
                    <td className="p-4 text-amber-300">{row.dec}</td>
                    <td className="p-4 text-sky-300">0x{row.hex}</td>
                    <td className="p-4 text-emerald-300">{row.bin}</td>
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
              Companion Guide • Blog #31
            </div>
            <h2 className="text-lg font-bold text-white">
              How to Read Binary Code: Full A-Z ASCII Chart &amp; 8-Bit Decoding Guide
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Learn the 128-64-32-16-8-4-2-1 shortcut to decode any byte by hand, plus common 7-bit vs 8-bit and UTF-8 mistakes.
            </p>
          </div>
          <Link
            href="/blog/how-to-read-and-convert-binary-code-ascii-guide"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 px-4 py-2.5 text-xs font-mono font-black text-slate-950 transition"
          >
            Read Guide <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>

        {/* Privacy Note */}
        <section className="mb-14 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] p-5 sm:p-6 flex items-start gap-4">
          <ShieldCheck className="h-6 w-6 text-emerald-300 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white">100% Local Browser Encoding (Zero Server Uploads)</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every text-to-binary conversion and uploaded .txt file is processed strictly inside your browser using native UTF-8 Web APIs. Nothing you paste ever leaves your device.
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

        {/* Related Tools */}
        <section className="rounded-3xl border border-white/10 bg-[#0b0e17] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 font-bold mb-3">
            <BookOpen className="h-4 w-4" />
            Related Text &amp; Developer Tools
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/tools/glitch-tiny-text-generator"
              className="group rounded-2xl border border-violet-400/25 bg-violet-500/[0.04] p-5 hover:border-violet-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-violet-300 mb-1">Tool #26</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-violet-300 transition">
                Glitch &amp; Tiny Text Generator
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Zalgo &amp; small caps <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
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
              href="/tools/invisible-character"
              className="group rounded-2xl border border-amber-400/25 bg-amber-500/[0.04] p-5 hover:border-amber-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Utility</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                Invisible Character Copy &amp; Paste
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Copy blank Unicode <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
