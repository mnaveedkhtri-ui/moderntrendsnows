import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import CpsTestWidget from '../../../components/CpsTestWidget';
import {
  MousePointerClick,
  ChevronRight,
  HelpCircle,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Gauge,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/cps-test';
const CHART_URL = 'https://www.moderntrendsnow.store/tools/cps-test-benchmarks-2026.png';

export const metadata: Metadata = {
  title: 'CPS Test: Spacebar, Right Click & Keyboard Clicks Per Second (2026)',
  description:
    'Free online CPS test (clicks per second) with Spacebar CPS, Right Click CPS, Left Click Mouse, and Any Key Keyboard modes. Test 1s, 5s, 10s, 30s & 60s with anti-repeat accuracy and live burst telemetry.',
  keywords: [
    'cps test',
    'spacebar cps test',
    'cps test right click',
    'right click cps test',
    'cps test spacebar',
    'cps test 1 second',
    '1 second cps test',
    'keyboard cps test',
    'any key cps test',
    'left click cps test',
    'mouse cps test',
    'cps test mobile',
    'clicks per second test',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'CPS Test: Mouse, Spacebar, Right Click & Keyboard (2026)',
    description:
      'Measure your true clicks per second across Left Click, Right Click, Spacebar, and Any Key modes with live burst curve, consistency %, and anti-repeat guard.',
    images: [
      {
        url: CHART_URL,
        width: 1200,
        height: 675,
        alt: '2026 CPS Test benchmark chart comparing mouse clicking methods vs spacebar CPS scores',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CPS Test: Spacebar, Right Click & Keyboard (2026)',
    description: 'Test 1s, 5s, 10s, 30s & 60s clicks per second with real-time telemetry and anti-hold key protection.',
    images: [CHART_URL],
  },
};

const BENCHMARKS = [
  { method: 'Regular Mouse Click (Single Finger)', cps1s: '7 – 9 CPS', cps5s: '6 – 8 CPS', cps10s: '5 – 7 CPS', strain: 'Low Strain' },
  { method: 'Spacebar CPS (Single Hand)', cps1s: '8 – 11 CPS', cps5s: '7 – 9 CPS', cps10s: '6 – 8.5 CPS', strain: 'Low Strain' },
  { method: 'Spacebar CPS (Two-Hand Alternating)', cps1s: '12 – 16 CPS', cps5s: '11 – 14 CPS', cps10s: '10 – 13 CPS', strain: 'Low – Medium' },
  { method: 'Jitter Clicking (Mouse)', cps1s: '12 – 16 CPS', cps5s: '11 – 14 CPS', cps10s: '10 – 13 CPS', strain: 'Medium – High' },
  { method: 'Butterfly Clicking (Mouse)', cps1s: '16 – 22 CPS', cps5s: '15 – 20 CPS', cps10s: '14 – 19 CPS', strain: 'Medium' },
  { method: 'Drag Clicking (Low Debounce)', cps1s: '20 – 35+ CPS', cps5s: '18 – 28 CPS', cps10s: '15 – 24 CPS', strain: 'Low (Hardware)' },
];

const FAQS = [
  {
    q: 'What is a good CPS test score?',
    a: 'For regular single-finger mouse clicking, 6 to 7 CPS is average and 8 to 10 CPS is fast. On a Spacebar CPS test, single-hand users average 7 to 9 CPS while two-hand alternating hits 10 to 14 CPS. Jitter clicking typically scores 11 to 14 CPS, and butterfly clicking reaches 15 to 20 CPS.',
  },
  {
    q: 'How does the Spacebar CPS test prevent cheating?',
    a: 'Our Spacebar CPS and Keyboard CPS modes enforce a strict anti-repeat guard (ignoring browser key-repeat events). Simply holding down the Spacebar only counts as 1 press, ensuring every score reflects genuine mechanical taps.',
  },
  {
    q: 'How do I take a Right Click CPS test?',
    a: 'Select the Right Click tab above the test pad and click rapidly with your middle finger. The browser context menu is automatically disabled inside the pad so your right-click streak is never interrupted.',
  },
  {
    q: 'Is the 1 second CPS test accurate for peak burst speed?',
    a: 'Yes. The 1 second CPS test measures pure reaction acceleration and peak burst speed before forearm fatigue sets in. Most players score 15% to 25% higher on a 1s test than on a 10s or 60s endurance run.',
  },
  {
    q: 'Does mouse polling rate or keyboard switch type affect CPS?',
    a: 'Yes. Higher polling rates (1000Hz vs 125Hz) report switch actuations with less jitter, and mice with adjustable debounce delay allow faster rapid clicks. On keyboards, low-profile linear switches with shorter actuation travel let fingers rebound noticeably faster during Spacebar and Any Key CPS tests.',
  },
  {
    q: 'Can I take this CPS test on mobile phones?',
    a: 'Yes. Switch to the Left Click tab and tap rapidly with one or two thumbs. Touch-zoom delay is disabled on the interactive pad so every mobile tap registers immediately.',
  },
];

export default function CpsTestPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'CPS Test: Mouse, Spacebar, Right Click & Keyboard Clicks Per Second',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'Any (Web Browser)',
        url: PAGE_URL,
        image: CHART_URL,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description:
          'Interactive clicks per second (CPS) speed test with Left Click, Right Click, Spacebar CPS (anti-repeat guard), and Any Key Keyboard modes across 1s, 5s, 10s, 30s, and 60s timers.',
        author: {
          '@type': 'Person',
          name: 'Muhammad Naveed Khatri',
          url: 'https://www.moderntrendsnow.store/about',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Modern Trends Now',
          url: 'https://www.moderntrendsnow.store',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.moderntrendsnow.store' },
          { '@type': 'ListItem', position: 2, name: 'Workspace Calculators', item: 'https://www.moderntrendsnow.store/tools' },
          { '@type': 'ListItem', position: 3, name: 'CPS Test', item: PAGE_URL },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#07090f] text-white selection:bg-emerald-500/30 selection:text-emerald-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-6 flex-wrap">
          <Link href="/" className="hover:text-white transition">Home</Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
          <Link href="/tools" className="hover:text-white transition">Workspace Tools</Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
          <span className="text-emerald-300">CPS Test</span>
        </nav>

        {/* Hero */}
        <header className="mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <MousePointerClick className="h-3.5 w-3.5" />
            Tool #12 · Anti-Repeat Verified
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
            CPS Test: Mouse, <span className="text-emerald-300">Spacebar</span>, Right Click &amp; Keyboard
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl font-light">
            Measure your real <strong className="text-white font-semibold">clicks per second (CPS)</strong> in four clean modes: Left Click, <strong className="text-white font-semibold">Spacebar CPS test</strong>, <strong className="text-white font-semibold">Right Click CPS test</strong>, and <strong className="text-white font-semibold">Any Key keyboard CPS</strong>. Pick a 1s, 5s, 10s, 30s, or 60s timer and see your live burst curve as you tap.
          </p>
        </header>

        {/* Interactive Widget */}
        <section id="cps-widget" aria-label="Interactive CPS Test" className="mb-14">
          <CpsTestWidget />
        </section>

        {/* Quick Answer Box (AI Overview / Featured Snippet Ready) */}
        <section className="mb-12 rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.05] p-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold mb-2">
            <ShieldCheck className="h-4 w-4" />
            Direct Answer: What Is the Average CPS Score?
          </div>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            The average human scores <strong className="text-white">6.0 to 7.0 CPS</strong> on a standard 5-second left-click mouse test, <strong className="text-white">7.0 to 9.0 CPS</strong> on a single-hand Spacebar CPS test, and <strong className="text-white">10.0 to 14.0 CPS</strong> when alternating two hands on the spacebar. Scores above 12 CPS on a mouse typically require jitter clicking (11–14 CPS), butterfly clicking (15–20 CPS), or drag clicking (20–30+ CPS).
          </p>
        </section>

        {/* Benchmarks Table */}
        <section id="cps-benchmarks" className="mb-14">
          <div className="flex items-center gap-2 mb-3">
            <Gauge className="h-5 w-5 text-amber-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">2026 CPS Benchmark Chart (1s vs 5s vs 10s)</h2>
          </div>
          <p className="text-sm text-slate-400 mb-5 leading-relaxed">
            Compare your personal best across click methods and test durations. Fatigue typically drops scores by 15%–25% moving from a <strong className="text-slate-200">1 second CPS test</strong> to a 10-second run.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0e17] mb-6">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-mono">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.04] text-amber-300 uppercase text-[11px]">
                  <th className="p-4">Clicking Method / Mode</th>
                  <th className="p-4">1s Burst</th>
                  <th className="p-4">5s Standard</th>
                  <th className="p-4">10s Endurance</th>
                  <th className="p-4">Wrist Strain</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {BENCHMARKS.map((row) => (
                  <tr key={row.method} className="hover:bg-white/[0.02] transition">
                    <td className="p-4 font-sans font-semibold text-white">{row.method}</td>
                    <td className="p-4 text-emerald-300">{row.cps1s}</td>
                    <td className="p-4 text-white">{row.cps5s}</td>
                    <td className="p-4 text-slate-300">{row.cps10s}</td>
                    <td className="p-4 text-amber-200">{row.strain}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <figure className="rounded-2xl overflow-hidden border border-white/10 bg-[#0b0e17]">
            <img
              src="/tools/cps-test-benchmarks-2026.png"
              alt="2026 CPS Test benchmark chart comparing regular mouse clicks, spacebar CPS, jitter clicking, butterfly clicking, and drag clicking"
              width={1200}
              height={675}
              className="w-full h-auto block"
              loading="lazy"
            />
            <figcaption className="px-4 py-3 text-xs font-mono text-slate-400 border-t border-white/10">
              Modern Trends Now Reference: Typical 1s–10s clicks-per-second ranges across mouse &amp; keyboard techniques.
            </figcaption>
          </figure>
        </section>

        {/* How Each Mode Works (Easy Keyword Depth) */}
        <section className="mb-14 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-6 space-y-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Spacebar CPS Test Tips
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed font-light">
              Keep wrists relaxed and level with your desk edge so your thumbs or index fingers rebound off the stabilizer bar smoothly. Alternating two fingers boosts <strong className="text-white">spacebar CPS</strong> from ~8 CPS to 12–14 CPS without straining one tendon.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-6 space-y-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Right Click &amp; 1 Second CPS Test
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed font-light">
              Your middle finger shares tendon control with your ring finger, so a <strong className="text-white">right click cps test</strong> usually lands 5% to 10% below your left click score at first. A crisp micro-switch helps even them out. Use the <strong className="text-white">1s timer</strong> when you just want raw burst speed without fatigue.
            </p>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="mb-14">
          <div className="flex items-center gap-2 mb-5">
            <HelpCircle className="h-5 w-5 text-emerald-400" />
            <h2 className="text-2xl font-bold text-white">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-white/10 bg-[#0b0e17] p-5 transition hover:border-emerald-400/30"
              >
                <summary className="cursor-pointer list-none font-bold text-white text-sm sm:text-base flex items-center justify-between gap-4">
                  <span>{f.q}</span>
                  <ChevronRight className="h-4 w-4 text-slate-500 transition group-open:rotate-90 shrink-0" />
                </summary>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed font-light">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Cluster Cross-Links */}
        <section className="rounded-3xl border border-white/10 bg-[#0b0e17] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 font-bold mb-3">
            <BookOpen className="h-4 w-4" />
            Related Benchmarks &amp; Guides
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/blog/good-cps-score-benchmarks-mouse-vs-spacebar-guide"
              className="group rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.05] p-5 hover:border-emerald-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Field Guide #17</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                What Is a Good CPS Score? Mouse vs Spacebar Benchmarks
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Read full analysis <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/edpi-calculator"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-amber-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Tool #11</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                eDPI Calculator &amp; cm/360° Desk Converter
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Dial in mouse sensitivity <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/average-typing-speed-test"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-amber-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Tool #9</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                Average Typing Speed Chart &amp; Live WPM Test
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Test keyboard WPM <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/desk-mat-keyboard-fit-calculator"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-amber-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Tool #4</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                Desk Mat &amp; Keyboard Clear Width Planner
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Check desk sweep space <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
