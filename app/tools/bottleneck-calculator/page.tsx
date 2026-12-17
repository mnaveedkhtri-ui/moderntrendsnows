import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import BottleneckCalculatorWidget from '../../../components/BottleneckCalculatorWidget';
import {
  Cpu,
  ChevronRight,
  HelpCircle,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Gauge,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/bottleneck-calculator';
const CHART_URL = 'https://www.moderntrendsnow.store/tools/bottleneck-calculator-chart-2026.png';

export const metadata: Metadata = {
  title: 'CPU & GPU Bottleneck Calculator (Trusted 2026 PC Build Check)',
  description:
    'Trusted CPU and GPU bottleneck calculator for 1080p, 1440p, and 4K gaming. Test RTX 5090, 5070, RX 9070 XT, and Ryzen 5 5600X or 9800X3D pairings without misleading single-digit hype.',
  keywords: [
    'bottleneck calculator',
    'cpu bottleneck calculator',
    'cpu and gpu bottleneck calculator',
    'gpu cpu bottleneck calculator',
    'trusted bottleneck calculator',
    'rx 9070 xt bottleneck calculator',
    'ryzen 5 5600x bottleneck calculator',
    'are bottleneck calculators accurate',
    'pc build bottleneck calculator',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Trusted CPU & GPU Bottleneck Calculator (1080p, 1440p, 4K)',
    description:
      'Check real CPU vs GPU balance across esports, AAA gaming, and 4K rendering with honest under-10% guidance and practical upgrade steps.',
    images: [
      {
        url: CHART_URL,
        width: 1600,
        height: 900,
        alt: '2026 CPU and GPU bottleneck shift chart comparing 1080p, 1440p, and 4K across Ryzen and RTX/RX pairings',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trusted CPU & GPU Bottleneck Calculator (2026)',
    description: 'Model CPU vs GPU load for Ryzen 5600X, 9600X, 9800X3D, RTX 5070, 5090, and RX 9070 XT.',
    images: [CHART_URL],
  },
};

const POPULAR_PAIRINGS = [
  { pair: 'Ryzen 5 5600X + RTX 4070 Super', p1080: '~18% CPU Limit', p1440: '~7% Balanced', p4k: '~2% GPU Bound', verdict: '1440p Sweet Spot' },
  { pair: 'Ryzen 5 9600X + RX 9070 XT', p1080: '~9% Balanced', p1440: '~4% Balanced', p4k: '~3% GPU Bound', verdict: 'Ideal 2026 Match' },
  { pair: 'Core i5-12400F + RTX 4060', p1080: '~5% Balanced', p1440: '~8% GPU Bound', p4k: 'GPU Limited', verdict: 'Budget 1080p Winner' },
  { pair: 'Core i5-14600K + RTX 5070', p1080: '~6% Balanced', p1440: '~4% Balanced', p4k: '~6% GPU Bound', verdict: 'Zero Upgrade Needed' },
  { pair: 'Ryzen 7 7800X3D + RTX 4080 Super', p1080: '~5% Balanced', p1440: '~3% Balanced', p4k: '~4% GPU Bound', verdict: 'Top Competitive Rig' },
  { pair: 'Ryzen 7 9800X3D + RTX 5090', p1080: '~14% CPU Cap', p1440: '~5% Balanced', p4k: '~3% Balanced', verdict: 'Built for 1440p / 4K' },
];

const FAQS = [
  {
    q: 'Are bottleneck calculators accurate?',
    a: 'No online bottleneck calculator is 100% exact because every game engine stresses CPU cores and GPU shaders differently. A trusted bottleneck calculator treats anything under 10% variance as balanced and focuses on resolution scaling and upgrade ROI instead of scaring you over a fake 4% number.',
  },
  {
    q: 'What is a safe CPU and GPU bottleneck percentage?',
    a: 'Anything between 0% and 10% is considered well balanced in real-world PC gaming. You only notice stuttering or wasted GPU budget once an imbalance crosses roughly 18% to 25% at your target resolution.',
  },
  {
    q: 'Does the Ryzen 5 5600X bottleneck modern GPUs like the RTX 4070 or 5070?',
    a: 'At 1080p, a Ryzen 5 5600X can hold back an RTX 4070 Super or 5070 by roughly 15% to 20% in CPU-heavy esports and open-world games. Moving to a 1440p monitor shifts load onto the GPU and drops that gap under 8%, making it completely fine for 1440p gaming.',
  },
  {
    q: 'What CPU pairs best with an RX 9070 XT or RTX 5070 Ti without bottlenecking?',
    a: 'A modern 6-core or 8-core chip like the Ryzen 5 9600X, Core i5-14600K, or Ryzen 7 7800X3D pairs cleanly with the RX 9070 XT and RTX 5070 Ti across 1440p and 4K with under 6% variance.',
  },
  {
    q: 'How can I fix a CPU bottleneck without buying new parts?',
    a: 'Raise your game resolution (or render scale), turn texture and shadow presets up from Low to High, close heavy browser tabs or overlays running in the background, and make sure XMP/EXPO RAM profiles are enabled in BIOS.',
  },
];

export default function BottleneckCalculatorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'CPU & GPU Bottleneck Calculator (2026)',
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
          'Calculate realistic CPU vs GPU bottleneck balance across 1080p, 1440p, and 4K for Ryzen 5600X, 9600X, 9800X3D, RTX 5090, 5070, and RX 9070 XT builds.',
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
          { '@type': 'ListItem', position: 3, name: 'Bottleneck Calculator', item: PAGE_URL },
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
          <span className="text-emerald-300">Bottleneck Calculator</span>
        </nav>

        {/* Hero */}
        <header className="mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <Cpu className="h-3.5 w-3.5" />
            Tool #15 · Honest Balance Model
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
            CPU &amp; GPU <span className="text-emerald-300">Bottleneck Calculator</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl font-light">
            Check real <strong className="text-white font-semibold">CPU and GPU balance</strong> across 1080p, 1440p, and 4K without misleading single-digit scare tactics. Test <strong className="text-white font-semibold">Ryzen 5 5600X, 9600X, 9800X3D, RTX 5070, 5090, and RX 9070 XT</strong> pairings in seconds.
          </p>
        </header>

        {/* Widget */}
        <section id="bottleneck-widget" aria-label="Interactive CPU and GPU Bottleneck Calculator" className="mb-14">
          <BottleneckCalculatorWidget />
        </section>

        {/* Direct Answer Box */}
        <section className="mb-12 rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.05] p-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold mb-2">
            <ShieldCheck className="h-4 w-4" />
            Direct Answer: When Does a PC Bottleneck Actually Matter?
          </div>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            Every PC has some bottleneck because games shift work between your CPU and GPU continuously. Anything <strong className="text-white">under 10% imbalance</strong> is a healthy, well-matched build. A bottleneck only hurts real-world performance when a weak CPU caps a fast GPU by <strong className="text-white">18% or more</strong> (causing 1% low stutters) or when a GPU runs out of VRAM.
          </p>
        </section>

        {/* Popular Pairings Table + Chart */}
        <section id="bottleneck-benchmarks" className="mb-14">
          <div className="flex items-center gap-2 mb-3">
            <Gauge className="h-5 w-5 text-amber-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">2026 Popular CPU + GPU Pairings (1080p vs 1440p vs 4K)</h2>
          </div>
          <p className="text-sm text-slate-400 mb-5 leading-relaxed">
            Higher resolutions work your graphics card harder while leaving CPU work mostly unchanged, which naturally shrinks CPU bottlenecks.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0e17] mb-6">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-mono">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.04] text-amber-300 uppercase text-[11px]">
                  <th className="p-4">CPU + GPU Pairing</th>
                  <th className="p-4">1080p</th>
                  <th className="p-4">1440p</th>
                  <th className="p-4">4K</th>
                  <th className="p-4">Verdict</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {POPULAR_PAIRINGS.map((row) => (
                  <tr key={row.pair} className="hover:bg-white/[0.02] transition">
                    <td className="p-4 font-sans font-semibold text-white">{row.pair}</td>
                    <td className="p-4 text-amber-200">{row.p1080}</td>
                    <td className="p-4 text-emerald-300">{row.p1440}</td>
                    <td className="p-4 text-sky-300">{row.p4k}</td>
                    <td className="p-4 font-sans text-slate-200">{row.verdict}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <figure className="rounded-2xl overflow-hidden border border-white/10 bg-[#0b0e17]">
            <img
              src="/tools/bottleneck-calculator-chart-2026.png"
              alt="2026 CPU and GPU bottleneck shift chart comparing 1080p, 1440p, and 4K across Ryzen and RTX/RX pairings"
              width={1600}
              height={900}
              className="w-full h-auto block"
              loading="lazy"
            />
            <figcaption className="px-4 py-3 text-xs font-mono text-slate-400 border-t border-white/10">
              Visualizing why moving from 1080p to 1440p or 4K turns a CPU-limited pairing into a balanced GPU-driven setup.
            </figcaption>
          </figure>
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
            Complete PC Build &amp; Performance Suite
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/tools/fps-calculator"
              className="group rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.04] p-5 hover:border-emerald-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Tool #13</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                PC FPS Calculator &amp; Monitor Hz Matcher
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                See Low, Avg &amp; 1% Low FPS <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/vram-calculator"
              className="group rounded-2xl border border-amber-400/25 bg-amber-500/[0.04] p-5 hover:border-amber-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Tool #14</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                VRAM Calculator (AI LLM &amp; 4K Gaming)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Check 12 GB vs 16 GB vs 24 GB <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/blog/pc-cable-management-guide"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-emerald-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Field Guide #19</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                PC Cable Management Guide (Inside Case + Behind Desk)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Optimize PSU &amp; 12VHPWR airflow <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/cps-test"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-amber-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Input Speed</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                CPS Test (Spacebar, Right Click &amp; Mouse)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Test click speed <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
