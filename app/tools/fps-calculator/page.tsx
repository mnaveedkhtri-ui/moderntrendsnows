import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import FpsCalculatorWidget from '../../../components/FpsCalculatorWidget';
import {
  Cpu,
  ChevronRight,
  HelpCircle,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Gauge,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/fps-calculator';
const CHART_URL = 'https://www.moderntrendsnow.store/tools/fps-calculator-benchmarks-2026.png';

export const metadata: Metadata = {
  title: 'FPS Calculator for PC Games: Honest Low, Avg & 1% Low Ranges (2026)',
  description:
    'Estimate realistic PC and laptop FPS ranges for Valorant, CS2, Fortnite, Rust, Apex Legends, and Cyberpunk 2077 across 1080p, 1440p, and 4K. Check CPU/GPU bottleneck and ideal monitor Hz.',
  keywords: [
    'fps calculator',
    'fps calculator pc',
    'pc fps calculator',
    'game fps calculator',
    'fortnite fps calculator',
    'rust fps calculator',
    'valorant fps calculator',
    'fps calculator laptop',
    'pc build fps calculator',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'PC FPS Calculator: Honest Ranges & Monitor Hz Match (2026)',
    description:
      'Compare realistic Low, Average, and 1% Low FPS ranges with CPU/GPU bottleneck verdicts across 1080p, 1440p, and 4K.',
    images: [
      {
        url: CHART_URL,
        width: 1600,
        height: 900,
        alt: '2026 RTX 4070 Super FPS scaling chart comparing 1080p, 1440p, and 4K across six popular PC games',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PC FPS Calculator (2026): Honest FPS Ranges & Bottleneck Check',
    description: 'Stop trusting single fake FPS numbers. Model realistic Low, Avg, and 1% Low ranges plus ideal monitor refresh rate.',
    images: [CHART_URL],
  },
};

const SCALING_TABLE = [
  { game: 'Valorant (Comp Low)', f1080: '440 to 530 fps', f1440: '395 to 475 fps', f4k: '285 to 350 fps', limit: 'Mostly CPU' },
  { game: 'Counter-Strike 2 (Med)', f1080: '295 to 365 fps', f1440: '230 to 290 fps', f4k: '145 to 185 fps', limit: 'Balanced' },
  { game: 'Fortnite (Perf Mode)', f1080: '310 to 390 fps', f1440: '235 to 295 fps', f4k: '140 to 180 fps', limit: 'CPU / Preset' },
  { game: 'Apex Legends (Low-Med)', f1080: '220 to 275 fps', f1440: '165 to 210 fps', f4k: '100 to 130 fps', limit: 'GPU at 1440p+' },
  { game: 'Rust (Med-High)', f1080: '120 to 152 fps', f1440: '95 to 122 fps', f4k: '60 to 78 fps', limit: 'CPU + RAM' },
  { game: 'Cyberpunk 2077 (High)', f1080: '105 to 132 fps', f1440: '74 to 96 fps', f4k: '40 to 54 fps', limit: 'Heavily GPU' },
];

const FAQS = [
  {
    q: 'Are online FPS calculators actually accurate?',
    a: 'No web calculator can predict one exact frame rate to the single digit because patches, background apps, RAM speeds, and laptop cooling change performance by 10% to 15%. Showing a transparent Low to High range plus 1% lows is far more honest and useful for picking hardware or a monitor.',
  },
  {
    q: 'How do I check my real in-game FPS on PC?',
    a: 'Turn on the built-in FPS counter inside Steam (Settings > In-Game), NVIDIA App overlay, AMD Software, or Intel PresentMon. For full 1% low and frame-time graphs while playing, MSI Afterburner with RivaTuner remains the free standard.',
  },
  {
    q: 'Why does moving from 1080p to 1440p sometimes barely lower FPS in Valorant?',
    a: 'At 1080p, competitive shooters like Valorant and CS2 are frequently limited by your CPU preparing frames, not your GPU drawing pixels. Raising resolution to 1440p shifts extra work onto idle GPU cores with only a small FPS drop.',
  },
  {
    q: 'How much RAM helps reduce stuttering in Rust and Fortnite?',
    a: '16 GB works for light competitive play, but 32 GB significantly reduces 1% low frame drops and asset-streaming hitches on large Rust servers or crowded Fortnite matches.',
  },
  {
    q: 'What monitor refresh rate should I buy for my FPS estimate?',
    a: 'Match your monitor Hz to your typical 1% low to average FPS window. If you average 160 to 200 FPS, a 144Hz or 165Hz display feels great. Aim for 240Hz only if you regularly stay above 210 FPS in your main games.',
  },
];

export default function FpsCalculatorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'PC FPS Calculator: Honest Low, Avg & 1% Low Ranges',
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
          'Interactive PC and laptop game FPS estimator providing honest Low to High ranges, 1% low frame rates, frame time in ms, CPU/GPU bottleneck checks, and monitor refresh rate matching.',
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
          { '@type': 'ListItem', position: 3, name: 'FPS Calculator', item: PAGE_URL },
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
          <span className="text-emerald-300">FPS Calculator</span>
        </nav>

        {/* Hero */}
        <header className="mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <Cpu className="h-3.5 w-3.5" />
            Tool #13 · Transparent Range Model
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
            PC <span className="text-emerald-300">FPS Calculator</span> &amp; Monitor Hz Matcher
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl font-light">
            Skip fake single-digit predictions. Pick your GPU, CPU tier, resolution, and game to see realistic <strong className="text-white font-semibold">Low to High FPS ranges</strong>, <strong className="text-white font-semibold">1% low estimates</strong>, bottleneck status, and the right monitor refresh rate for your desk setup.
          </p>
        </header>

        {/* Widget */}
        <section id="fps-widget" aria-label="Interactive PC FPS Calculator" className="mb-14">
          <FpsCalculatorWidget />
        </section>

        {/* Direct Answer Box */}
        <section className="mb-12 rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.05] p-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold mb-2">
            <ShieldCheck className="h-4 w-4" />
            Quick Answer: Good FPS Targets in 2026
          </div>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            For smooth single-player gaming, aim for <strong className="text-white">60 FPS average</strong> with 1% lows above 45 FPS. For competitive shooters like Valorant, CS2, Fortnite, and Apex Legends, <strong className="text-white">144 to 240+ FPS</strong> delivers noticeably crisper motion clarity and lower input latency when paired with a matching high-refresh monitor.
          </p>
        </section>

        {/* Scaling Reference Table & Chart */}
        <section id="fps-benchmarks" className="mb-14">
          <div className="flex items-center gap-2 mb-3">
            <Gauge className="h-5 w-5 text-amber-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">RTX 4070 Super Reference Scaling (1080p vs 1440p vs 4K)</h2>
          </div>
          <p className="text-sm text-slate-400 mb-5 leading-relaxed">
            Notice how CPU-bound esports titles barely budge from 1080p to 1440p, while GPU-heavy games drop roughly 25% to 35% per resolution step.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0e17] mb-6">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-mono">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.04] text-amber-300 uppercase text-[11px]">
                  <th className="p-4">Game (Preset)</th>
                  <th className="p-4">1080p Range</th>
                  <th className="p-4">1440p Range</th>
                  <th className="p-4">4K Range</th>
                  <th className="p-4">Primary Limit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {SCALING_TABLE.map((row) => (
                  <tr key={row.game} className="hover:bg-white/[0.02] transition">
                    <td className="p-4 font-sans font-semibold text-white">{row.game}</td>
                    <td className="p-4 text-emerald-300">{row.f1080}</td>
                    <td className="p-4 text-sky-300">{row.f1440}</td>
                    <td className="p-4 text-amber-200">{row.f4k}</td>
                    <td className="p-4 text-slate-400">{row.limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <figure className="rounded-2xl overflow-hidden border border-white/10 bg-[#0b0e17]">
            <img
              src="/tools/fps-calculator-benchmarks-2026.png"
              alt="2026 RTX 4070 Super FPS scaling chart comparing 1080p, 1440p, and 4K across six popular PC games"
              width={1600}
              height={900}
              className="w-full h-auto block"
              loading="lazy"
            />
            <figcaption className="px-4 py-3 text-xs font-mono text-slate-400 border-t border-white/10">
              Reference baseline: RTX 4070 Super paired with a modern 8-core CPU at native resolution (no ray tracing).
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
            Pair Your Frame Rate With Your Desk Setup
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/tools/ultrawide-vs-dual-monitor-calculator"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-emerald-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Display Size</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                34&quot; Ultrawide vs Dual 27&quot; Monitor Calculator
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Compare screen area &amp; fit <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/edpi-calculator"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-amber-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Aim Parity</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                eDPI Calculator &amp; cm/360° Converter
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Match Valorant &amp; CS2 sens <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/cps-test"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-emerald-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Input Speed</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                CPS Test: Mouse, Spacebar &amp; Right Click
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Benchmark click speed <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/vram-calculator"
              className="group rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.04] p-5 hover:border-emerald-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Tool #14</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                VRAM Calculator (AI LLM &amp; 4K Gaming)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Check 12 GB vs 16 GB vs 24 GB fit <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/bottleneck-calculator"
              className="group rounded-2xl border border-sky-400/25 bg-sky-500/[0.04] p-5 hover:border-sky-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-sky-300 mb-1">Tool #15</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-sky-300 transition">
                CPU &amp; GPU Bottleneck Calculator
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Verify 1080p, 1440p &amp; 4K balance <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/blog/cable-management-box-vs-under-desk-tray-guide"
              className="group rounded-2xl border border-amber-400/25 bg-amber-500/[0.04] p-5 hover:border-amber-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">New Field Guide #18</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                Cable Management Box vs Under-Desk Tray (2026)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Hide power bricks safely <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
