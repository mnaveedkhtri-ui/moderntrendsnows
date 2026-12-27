import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import ReadingSpeedTestWidget from '../../../components/ReadingSpeedTestWidget';
import {
  BookOpen,
  ChevronRight,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Gauge,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/reading-speed-test';
const OG_IMAGE_URL = 'https://www.moderntrendsnow.store/tools/reading-speed-test-og-2026.jpg';

export const metadata: Metadata = {
  title: 'Reading Speed Test (Free WPM + Comprehension Quiz & RSVP Trainer)',
  description:
    'Measure your true reading speed (Effective WPM) with our free timed passages, 3-question comprehension quiz, custom text mode, and built-in RSVP speed-reader trainer (200 to 700 WPM).',
  keywords: [
    'reading speed test',
    'free reading speed test',
    'wpm reading test',
    'average reading speed',
    'reading speed test with comprehension',
    'speed reading trainer',
    'rsvp reader online',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Reading Speed Test: Effective WPM, Comprehension Quiz & RSVP Trainer',
    description:
      'Find out how fast you really read. Timed passages with comprehension quiz plus a built-in 200 to 700 WPM RSVP speed-reading trainer.',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1600,
        height: 900,
        alt: 'Reading Speed Test with live WPM timer, comprehension quiz, and RSVP trainer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Reading Speed Test (Effective WPM + Quiz)',
    description: 'Stop measuring fake skimming. Test true WPM with comprehension plus RSVP speed training.',
    images: [OG_IMAGE_URL],
  },
};

const BENCHMARKS = [
  { group: 'Elementary Student', wpm: '100 to 180 WPM', note: 'Building word recognition & decoding skills' },
  { group: 'Average Adult (Non-Fiction)', wpm: '200 to 250 WPM', note: 'Standard comfortable reading with high retention' },
  { group: 'Average Adult (Fiction)', wpm: '250 to 300 WPM', note: 'Natural flow with fewer technical terms' },
  { group: 'College Student / Fast Reader', wpm: '300 to 400 WPM', note: 'Efficient studying and article scanning' },
  { group: 'Trained Speed Reader', wpm: '400 to 600 WPM', note: 'Chunking phrases with minimal backward regression' },
];

const FAQS = [
  {
    q: 'What is the average adult reading speed in WPM?',
    a: 'Most adults read non-fiction between 200 and 250 words per minute (WPM) and fiction between 250 and 300 WPM with good comprehension. Anything above 300 WPM with strong accuracy is considered fast.',
  },
  {
    q: 'What is Effective WPM vs Raw WPM?',
    a: 'Raw WPM only measures how quickly you finished the text, which rewards skimming. Effective WPM multiplies your raw speed by your comprehension quiz accuracy (for example, 360 WPM at 67% comprehension equals 241 Effective WPM).',
  },
  {
    q: 'How does the RSVP speed-reader trainer work?',
    a: 'RSVP (Rapid Serial Visual Presentation) flashes one word at a time in a fixed spot at your chosen speed (180 to 700 WPM). It eliminates wasted eye jumps and backward re-reading so you can practice smoother pacing.',
  },
  {
    q: 'Can I test my reading speed with my own article or book text?',
    a: 'Yes. Click "Paste Your Own Text" above the test window, paste any text of 10 or more words, and use either the live stopwatch or the RSVP trainer.',
  },
  {
    q: 'How many books per year can I read at 250 WPM?',
    a: 'Reading just 20 minutes per day at 250 Effective WPM covers 5,000 words daily, or roughly 1.8 million words per year. At ~70,000 words per average non-fiction book, that equals about 26 books a year.',
  },
];

export default function ReadingSpeedTestPage() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Reading Speed Test & RSVP Speed-Reader Trainer',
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
      'Interactive reading speed calculator featuring timed passages, 3-question comprehension quiz for Effective WPM, custom text input, books-per-year estimator, and built-in RSVP speed-reader trainer.',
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
      { '@type': 'ListItem', position: 3, name: 'Reading Speed Test', item: PAGE_URL },
    ],
  };

  return (
    <div className="min-h-screen bg-[#05070c] text-slate-200 flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono text-slate-400 mb-6">
          <Link href="/" className="hover:text-amber-300 transition">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/tools" className="hover:text-amber-300 transition">Tools</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-emerald-300">Reading Speed Test</span>
        </nav>

        <header className="mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <Gauge className="h-3.5 w-3.5" />
            Tool #23 • Free WPM + Quiz + RSVP
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
            Reading Speed Test: Effective WPM, Comprehension Quiz &amp; RSVP Trainer
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Measure your true reading speed without rewarding blind skimming. Read a timed passage, pass a 3-question quiz to calculate Effective WPM, paste your own articles, or train faster pacing with our built-in RSVP word flasher.
          </p>
        </header>

        <section className="mb-14">
          <ReadingSpeedTestWidget />
        </section>

        {/* Benchmarks Table */}
        <section className="mb-14 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Average Reading Speed Benchmarks (2026)
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0e17]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-xs font-mono uppercase text-amber-300">
                  <th className="p-4">Reader Group</th>
                  <th className="p-4">Typical WPM</th>
                  <th className="p-4">What It Means</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {BENCHMARKS.map((row) => (
                  <tr key={row.group}>
                    <td className="p-4 font-semibold text-white">{row.group}</td>
                    <td className="p-4 font-mono text-emerald-300">{row.wpm}</td>
                    <td className="p-4">{row.note}</td>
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
            <h2 className="text-base font-bold text-white">100% Private, Zero Sign-Up Required</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Your timer, quiz answers, and any custom text you paste stay strictly inside your own browser session. Nothing is uploaded or stored.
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

        {/* Cluster Cross-Links */}
        <section className="rounded-3xl border border-white/10 bg-[#0b0e17] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 font-bold mb-3">
            <BookOpen className="h-4 w-4" />
            Related Productivity &amp; Speed Tests
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/tools/average-typing-speed-test"
              className="group rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.04] p-5 hover:border-emerald-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Productivity Tool</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                Average Typing Speed Test &amp; WPM Bell Curve
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Compare your typing WPM <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/reaction-time-test"
              className="group rounded-2xl border border-amber-400/25 bg-amber-500/[0.04] p-5 hover:border-amber-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Tool #19</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                Reaction Time Test (4-Mode Reflex Studio)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Test visual &amp; sound speed <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
