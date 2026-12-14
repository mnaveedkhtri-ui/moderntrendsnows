import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import EdpiCalculatorWidget from '../../../components/EdpiCalculatorWidget';
import {
  Crosshair,
  ChevronRight,
  HelpCircle,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Gauge,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/edpi-calculator';
const CHART_URL = 'https://www.moderntrendsnow.store/tools/edpi-sensitivity-chart-2026.png';

export const metadata: Metadata = {
  title: 'eDPI Calculator & Mouse cm/360 Converter (Valorant, CS2, 2026)',
  description:
    'Calculate exact eDPI (Mouse DPI x Sensitivity), convert between Valorant, CS2, Overwatch 2, Apex, and Fortnite, and measure cm/360 desk mat sweep distance.',
  keywords: [
    'edpi calculator',
    'edpi',
    'what is edpi',
    'valorant edpi calculator',
    'edpi calculator cs2',
    'how to calculate edpi',
    'edpi converter',
    'cm per 360 calculator',
    'valorant pro average edpi 2026',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'eDPI Calculator & Cross-Game Mouse Sensitivity Converter (2026)',
    description:
      'Find your true eDPI across Valorant, Counter-Strike 2, Fortnite, and Overwatch 2 plus physical cm/360 mousepad clearance.',
    images: [
      {
        url: CHART_URL,
        width: 1200,
        height: 675,
        alt: '2026 Pro eDPI benchmarks and cm/360 physical mousepad sweep guide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'eDPI Calculator & Mouse cm/360 Converter (2026)',
    description: 'Multiply mouse DPI by sensitivity, convert Valorant to CS2 by 3.18x, and check desk pad sweep space.',
    images: [CHART_URL],
  },
};

const PRO_BENCHMARKS = [
  { game: 'Valorant (Unreal)', proRange: '200 - 400 eDPI', avgSens800: '0.25 - 0.50', turn360: '32 - 65 cm (12.6 - 25.6 in)', yaw: '0.070 deg/count' },
  { game: 'Counter-Strike 2 (CS2)', proRange: '650 - 1,000 eDPI', avgSens800: '0.81 - 1.25', turn360: '41 - 63 cm (16.1 - 24.8 in)', yaw: '0.022 deg/count' },
  { game: 'Apex Legends (Source)', proRange: '800 - 1,400 eDPI', avgSens800: '1.00 - 1.75', turn360: '29 - 52 cm (11.4 - 20.5 in)', yaw: '0.022 deg/count' },
  { game: 'Overwatch 2', proRange: '2,800 - 4,800 eDPI', avgSens800: '3.50 - 6.00', turn360: '28 - 49 cm (11.0 - 19.3 in)', yaw: '0.0066 deg/count' },
  { game: 'Fortnite (Slider %)', proRange: '4,000 - 7,200 eDPI', avgSens800: '5.0% - 9.0%', turn360: '22 - 40 cm (8.7 - 15.7 in)', yaw: '0.00556 deg/%' },
];

const FAQS = [
  {
    q: 'What is eDPI?',
    a: 'eDPI stands for Effective Dots Per Inch. It combines your mouse hardware DPI with your in-game sensitivity into one true speed number (eDPI = Mouse DPI x In-Game Sensitivity), making it easy to compare mouse speeds fairly across players.',
  },
  {
    q: 'How do you calculate eDPI?',
    a: 'Multiply your mouse DPI setting by your in-game sensitivity multiplier. For example, 800 DPI multiplied by 0.35 Valorant sensitivity equals 280 eDPI, and 1,600 DPI multiplied by 0.175 gives the exact same 280 eDPI.',
  },
  {
    q: 'What is a good Valorant eDPI in 2026?',
    a: 'Most competitive Valorant players sit between 200 and 400 eDPI (averaging near 260 to 300 eDPI), which corresponds to roughly 43 to 52 cm for a full 360-degree turn and gives steady micro-aim precision.',
  },
  {
    q: 'What is the average CS2 pro eDPI?',
    a: 'Counter-Strike 2 pros typically play between 650 and 1,000 eDPI (median near 800 eDPI, such as 800 DPI at 1.0 sensitivity or 400 DPI at 2.0 sensitivity), translating to roughly 40 to 63 cm per 360-degree spin.',
  },
  {
    q: 'How do I convert CS2 sensitivity to Valorant?',
    a: 'Because CS2 uses a 0.022 yaw value and Valorant uses 0.07, divide your CS2 sensitivity by 3.1818 to match identical physical mouse travel in Valorant. Multiply Valorant sensitivity by 3.1818 to move back to CS2.',
  },
  {
    q: 'Should I use 800 DPI or 1600 DPI at the same eDPI?',
    a: 'If you keep eDPI identical by halving in-game sensitivity when doubling DPI (800 DPI x 0.40 becomes 1600 DPI x 0.20), 1600 DPI captures subtle initial hand motion slightly sooner with smoother pixel reporting and zero cursor speed change.',
  },
  {
    q: 'How wide should my desk mat be for low eDPI sensitivity?',
    a: 'If your full 360-degree spin takes 40 cm or more, pick an XXL desk mat (at least 36 x 17 inches) paired with a compact 75% or TKL keyboard so your mouse hand retains 18+ inches of clear horizontal swipe space.',
  },
];

export default function EdpiCalculatorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'eDPI Calculator & Cross-Game Mouse Sensitivity Converter',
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
          'Calculate mouse eDPI, convert sensitivity between Valorant, CS2, Overwatch 2, Apex Legends, and Fortnite, and verify cm/360 mousepad space.',
        author: {
          '@type': 'Person',
          name: 'Muhammad Naveed Khatri',
        },
      },
      {
        '@type': 'HowTo',
        name: 'How to Calculate Your eDPI and Match Sensitivity Across Games',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Check your mouse hardware DPI',
            text: 'Open your mouse driver software or press your underside DPI button to confirm your active sensor step (commonly 400, 800, or 1600 DPI).',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Multiply hardware DPI by in-game sensitivity',
            text: 'Multiply both numbers together to get true eDPI, ensuring Windows pointer precision stays off and raw input stays enabled.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Verify clear desk mat swipe space',
            text: 'Check your physical cm/180 flick distance so you have enough mouse room beside a 75% keyboard without hitting bezels.',
          },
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
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.moderntrendsnow.store/' },
          { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.moderntrendsnow.store/tools' },
          { '@type': 'ListItem', position: 3, name: 'eDPI Calculator', item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#07090f] text-slate-100 flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-400 flex-wrap">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/tools" className="hover:text-white transition">Tools</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-amber-400">eDPI Calculator</span>
          </nav>

          {/* Hero */}
          <header className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-amber-400/10 text-amber-400 border border-amber-400/30">
              <Crosshair className="h-3.5 w-3.5" />
              <span>Mouse Sensitivity &amp; Desk Pad Ergonomics</span>
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              eDPI Calculator &amp; Mouse cm/360&deg; Desk Sweep Converter
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-light max-w-3xl leading-relaxed">
              Calculate your true Effective DPI across Valorant, CS2, Overwatch 2, Apex Legends, and Fortnite. Check pro sensitivity ranges, convert settings at 800 or 1600 DPI, and verify physical mousepad sweep clearance.
            </p>
          </header>

          {/* Quick Formula Card */}
          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/5 p-5 sm:p-6 space-y-2">
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-300 flex items-center gap-1.5">
              <Gauge className="h-4 w-4" />
              <span>Direct Formula: How to Calculate eDPI</span>
            </div>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              <strong className="text-white">eDPI = Mouse DPI x In-Game Sensitivity</strong>. For example, <strong className="text-amber-300">800 DPI x 0.35 = 280 Valorant eDPI</strong> (about 46.7 cm per 360-degree turn). Most competitive pros stay between <strong className="text-emerald-300">200 and 400 eDPI in Valorant</strong> and <strong className="text-emerald-300">650 to 1,000 eDPI in CS2</strong>.
            </p>
          </div>

          {/* Interactive Calculator */}
          <EdpiCalculatorWidget />

          {/* Visual Chart */}
          <figure className="rounded-2xl overflow-hidden border border-white/10 bg-[#0c0f18] shadow-2xl">
            <img
              src="/tools/edpi-sensitivity-chart-2026.png"
              alt="2026 pro eDPI sensitivity chart for Valorant, CS2, Overwatch 2, Apex Legends and physical cm/360 desk pad width guide"
              className="w-full h-auto block"
              width={1200}
              height={675}
            />
            <figcaption className="px-5 py-3 text-xs text-slate-400 font-mono border-t border-white/10">
              Visual Reference: 2026 Pro eDPI ranges, 360-degree physical swipe length, and desk mat clearance sizing.
            </figcaption>
          </figure>

          {/* Pro Benchmarks Table */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-white">
              2026 Average Pro eDPI &amp; Engine Yaw Benchmarks
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-light">
              Different engines apply different yaw scaling per mouse count, which is why Valorant eDPI cannot be copied directly into Counter-Strike 2 or Overwatch:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono border border-white/10 rounded-xl overflow-hidden">
                <thead className="bg-[#121624] text-amber-400 uppercase">
                  <tr>
                    <th className="p-3 border-b border-white/10">Game / Engine</th>
                    <th className="p-3 border-b border-white/10">Pro eDPI Band</th>
                    <th className="p-3 border-b border-white/10">800 DPI Sens</th>
                    <th className="p-3 border-b border-white/10">Physical 360 Turn</th>
                    <th className="p-3 border-b border-white/10">Engine Yaw</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/05 text-slate-300 bg-[#07090f]">
                  {PRO_BENCHMARKS.map((b) => (
                    <tr key={b.game}>
                      <td className="p-3 font-bold text-white">{b.game}</td>
                      <td className="p-3 text-emerald-400 font-bold">{b.proRange}</td>
                      <td className="p-3">{b.avgSens800}</td>
                      <td className="p-3 text-cyan-300">{b.turn360}</td>
                      <td className="p-3 text-slate-400">{b.yaw}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Cluster Connections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Why Surface Cleanliness Changes Mouse eDPI Feel</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Dust, palm oils, and worn weave fibers increase static friction right under PTFE mouse skates. Even if your numerical eDPI stays fixed, a dirty center patch causes micro-hitching during slow tracking adjustments. Gentle cool-water washing restores consistent glide without warping rubber backing.
              </p>
              <Link href="/blog/how-to-clean-desk-mat-and-mousepad-guide" className="text-xs font-mono font-bold text-emerald-300 hover:underline inline-flex items-center gap-1.5">
                <span>Read How to Clean a Desk Mat &amp; Mousepad Safely</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-amber-400" />
                <span>Related Desk, Keyboard &amp; Ergonomic Tools</span>
              </h2>
              <div className="flex flex-col gap-2 text-xs font-mono font-bold text-amber-400">
                <Link href="/tools/desk-mat-keyboard-fit-calculator" className="hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>XXL Desk Mat &amp; 75% Keyboard Sweep Planner</span>
                </Link>
                <Link href="/tools/average-typing-speed-test" className="text-cyan-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>Average Typing Speed &amp; Live 60s WPM Test</span>
                </Link>
                <Link href="/tools/cps-test" className="text-emerald-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>CPS Test (Mouse, Spacebar &amp; Right Click Speed)</span>
                </Link>
                <Link href="/blog/leather-vs-suede-desk-mat-material-comparison-guide" className="text-slate-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>Leather vs Suede Mousepad Glide Comparison</span>
                </Link>
                <Link href="/tools/lumens-to-watts-calculator" className="text-amber-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>Lumens to Watts &amp; Desk Lighting Lux Calculator</span>
                </Link>
              </div>
            </div>
          </div>

          {/* FAQs */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 sm:p-8 space-y-5">
            <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-amber-400" />
              <span>eDPI &amp; Sensitivity Frequently Asked Questions</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {FAQS.map((f) => (
                <div key={f.q} className="space-y-1.5">
                  <h3 className="font-bold text-white text-sm">{f.q}</h3>
                  <p className="text-slate-400 font-light">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* E-E-A-T Note */}
          <div className="p-5 rounded-2xl border border-amber-400/20 bg-amber-400/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-amber-400 shrink-0" />
              <p className="text-xs text-slate-300 font-light">
                Yaw constants calibrated against Unreal/Riot (0.07 deg/count), Source/CS2 (0.022 deg/count), Overwatch 2 (0.0066 deg/count), and raw-input 1:1 mouse telemetry benchmarks.
              </p>
            </div>
            <Link href="/tools/desk-mat-keyboard-fit-calculator" className="text-xs font-mono font-bold text-amber-300 hover:underline shrink-0">
              Size Your Desk Pad
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
