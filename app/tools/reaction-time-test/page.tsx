import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import ReactionTimeWidget from '../../../components/ReactionTimeWidget';
import {
  Zap,
  ChevronRight,
  HelpCircle,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Trophy,
  Monitor,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/reaction-time-test';
const OG_IMAGE_URL = 'https://www.moderntrendsnow.store/tools/reaction-time-benchmarks-2026.png';

export const metadata: Metadata = {
  title: 'Reaction Time Test: Visual, F1 Lights, Sound Beep & Spacebar Reflex (2026)',
  description:
    'Test your millisecond reaction time online across 4 modes: Human Benchmark Visual (Mouse or Spacebar), F1 5-Lights-Out start, Auditory Sound Beep, and Color Choice, plus a Ruler Drop cm-to-ms converter.',
  keywords: [
    'reaction time test',
    'human benchmark reaction time test',
    'reaction time test f1',
    'f1 reaction time test',
    'reaction time test spacebar',
    'auditory reaction time test',
    'sound reaction time test',
    'color reaction time test',
    'valorant reaction time test',
    'ruler drop test for reaction time',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: '4-in-1 Reaction Time Test (Visual, F1, Sound & Spacebar)',
    description:
      'Measure true millisecond reflex speed with 5-round average, Valorant/F1 benchmarks, and a built-in ruler drop converter.',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1600,
        height: 900,
        alt: 'Reaction Time Test 2026 benchmarks comparing F1 drivers, esports pros, average humans, and monitor refresh rate latency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '4-in-1 Reaction Time Test (2026)',
    description: 'Visual, F1 Lights Out, Auditory Beep, and Color Choice reflex tests in one fast browser tool.',
    images: [OG_IMAGE_URL],
  },
};

const BENCHMARKS = [
  { group: 'F1 Drivers (Lights-Out Start)', range: '170 - 220 ms', note: 'Pure visual launch reflex under race pressure' },
  { group: 'Valorant / CS2 Esports Pros', range: '140 - 180 ms', note: 'Trained on 240Hz-360Hz OLED monitors + low-latency mice' },
  { group: 'Auditory (Sound Beep) Average', range: '160 - 200 ms', note: 'Sound reaches the brain faster than visual cues (~40ms quicker)' },
  { group: 'Visual Human Benchmark Average', range: '240 - 270 ms', note: 'Typical desktop mouse score across millions of tests' },
  { group: 'Mobile Touchscreen Average', range: '280 - 340 ms', note: 'Higher due to touch digitizer polling and display lag' },
];

const LATENCY_FACTORS = [
  {
    title: '60Hz vs 144Hz vs 240Hz Monitor Lag',
    detail: 'A 60Hz display takes 16.7 ms per frame to show the green screen, while a 240Hz display updates every 4.2 ms. Upgrading from 60Hz to 240Hz can shave 12 to 25 ms off your visual test score without changing your biology.',
  },
  {
    title: 'Wired Mouse vs Bluetooth Latency',
    detail: 'Modern 2.4GHz wireless and wired gaming mice operate at 1000Hz (1 ms polling). Standard Bluetooth office mice poll near 125Hz (8 ms), adding noticeable delay to millisecond tests.',
  },
  {
    title: 'Auditory vs Visual Pathways',
    detail: 'In lab studies, auditory reaction time (160 to 200 ms) consistently beats visual reaction time (240 to 270 ms) because the cochlea processes sound waves faster than the retina encodes light changes.',
  },
  {
    title: 'Sleep, Hydration & Warm-Up',
    detail: 'Losing 2 hours of sleep can slow average reaction times by 20 to 40 ms. Run 2 warm-up sets before judging your true peak speed.',
  },
];

const FAQS = [
  {
    q: 'What is a good human benchmark reaction time test score?',
    a: 'The average human visual reaction time on a desktop computer is roughly 240 to 270 milliseconds. Scoring under 200 ms places you in the top 10% of users, while 140 to 180 ms matches competitive esports pro territory.',
  },
  {
    q: 'Why is the sound (auditory) reaction time test faster than the green screen test?',
    a: 'Your auditory cortex processes sound stimuli in about 8 to 10 ms, whereas visual cortex processing takes 20 to 40 ms. Because of this neural shortcut, most people score 30 to 50 ms faster on the Sound Beep tab.',
  },
  {
    q: 'How does the F1 5-Lights-Out reaction time test work?',
    a: 'Just like a Formula 1 race start, five red lights illuminate sequentially, hold for a randomized interval between 0.9 and 3.5 seconds, and extinguish simultaneously. Clicking before lights out counts as a jump start.',
  },
  {
    q: 'Can I use the Spacebar instead of my mouse?',
    a: 'Yes. Every mode in this reaction time test supports both left mouse clicks and Spacebar presses so you can measure keyboard switch latency or avoid accidental mouse movement.',
  },
  {
    q: 'How do I convert a physical ruler drop test from cm to milliseconds?',
    a: 'Use the built-in Ruler Drop slider at the bottom of the widget. It applies the free-fall physics equation t = sqrt(2d / g), where d is the catch distance in meters and g is 9.80665 m/s squared.',
  },
  {
    q: 'Does a 144Hz or 240Hz monitor really improve my reaction time score?',
    a: 'Yes. Higher refresh rates reduce frame-display latency and motion blur. Moving from 60Hz to 240Hz routinely lowers visual test readings by 10 to 25 ms.',
  },
  {
    q: 'What is the world record for human reaction time?',
    a: 'On standard visual reflex tests without pre-anticipation, elite human performers occasionally average 120 to 145 ms. In official track and field or F1 starts, reacting under 100 ms is flagged as a false start because the nervous system cannot reliably respond faster than ~100 ms.',
  },
  {
    q: 'Why is my mobile phone reaction time slower than my PC?',
    a: 'Touchscreens add digitizer scan delay and OS gesture-debouncing latency, typically adding 40 to 80 ms compared to a wired 1000Hz gaming mouse on a PC monitor.',
  },
];

export default function ReactionTimeTestPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: '4-in-1 Reaction Time Test (Visual, F1 Lights, Sound Beep & Color)',
        applicationCategory: 'GameApplication',
        operatingSystem: 'Any (Web Browser)',
        url: PAGE_URL,
        image: OG_IMAGE_URL,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description:
          'Test your millisecond reaction time across Visual (Mouse/Spacebar), F1 5-Lights-Out, Auditory Sound Beep, and Color Choice modes with live 5-round average and Ruler Drop converter.',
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
          { '@type': 'ListItem', position: 2, name: 'Workspace Tools', item: 'https://www.moderntrendsnow.store/tools' },
          { '@type': 'ListItem', position: 3, name: 'Reaction Time Test', item: PAGE_URL },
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
          <span className="text-emerald-300">Reaction Time Test</span>
        </nav>

        {/* Hero */}
        <header className="mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <Zap className="h-3.5 w-3.5" />
            Tool #19 · 4-Mode Reflex Studio
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
            <span className="text-emerald-300">Reaction Time Test</span>: Visual, F1 Lights, Sound &amp; Spacebar
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl font-light">
            Measure true millisecond reflexes with our <strong className="text-white font-semibold">Human Benchmark Visual test</strong>, <strong className="text-white font-semibold">F1 5-Lights-Out start simulator</strong>, <strong className="text-white font-semibold">Auditory Sound Beep mode</strong>, and <strong className="text-white font-semibold">Color Choice challenge</strong>.
          </p>
        </header>

        {/* Interactive Widget */}
        <section aria-label="Interactive Reaction Time Test" className="mb-14">
          <ReactionTimeWidget />
        </section>

        {/* Benchmark Table */}
        <section className="mb-14 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold mb-1">
              <Trophy className="h-4 w-4" />
              Global Reflex Benchmarks
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              How Your Reaction Time Compares (F1, Esports &amp; Human Average)
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0e17]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-white/[0.04] text-slate-300 font-mono uppercase text-[11px]">
                <tr>
                  <th className="px-4 py-3.5">Benchmark Group</th>
                  <th className="px-4 py-3.5">Typical Range</th>
                  <th className="px-4 py-3.5">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {BENCHMARKS.map((b) => (
                  <tr key={b.group} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5 font-semibold text-white">{b.group}</td>
                    <td className="px-4 py-3.5 font-mono font-bold text-emerald-300 whitespace-nowrap">{b.range}</td>
                    <td className="px-4 py-3.5">{b.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Hardware Latency Section */}
        <section className="mb-14 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-300 font-bold mb-1">
              <Monitor className="h-4 w-4" />
              Hardware &amp; Biology Factors
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Why Monitor Hz, Mouse Polling &amp; Sound Change Your Score
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LATENCY_FACTORS.map((item) => (
              <article key={item.title} className="rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-2">
                <h3 className="font-bold text-white text-base">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Timing Accuracy Note */}
        <section className="mb-14 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] p-5 sm:p-6 flex items-start gap-4">
          <ShieldCheck className="h-6 w-6 text-emerald-300 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white">High-Resolution Browser Timing</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              This tool uses <span className="font-mono text-emerald-200">performance.now()</span> monotonic timestamps instead of coarse clocks, ensuring consistent sub-millisecond elapsed readings across all 4 modes with zero server lag.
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
            Related Gaming, Aim &amp; Audio Tools
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/blog/ruler-drop-reaction-time-test-chart-and-human-benchmark-guide"
              className="group rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.04] p-5 hover:border-emerald-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Field Guide #24</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                Ruler Drop Reaction Time Test Chart (cm to ms) + Benchmarks
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Read physics formula &amp; chart <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/cps-test"
              className="group rounded-2xl border border-amber-400/25 bg-amber-500/[0.04] p-5 hover:border-amber-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Tool #12</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                CPS Test (Spacebar, Right Click &amp; Mouse)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Test click speed <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/fps-calculator"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-emerald-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Tool #13</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                PC FPS Calculator &amp; Monitor Hz Matcher
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Lower visual latency <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/speaker-test"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-sky-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Tool #16</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-sky-300 transition">
                Online Speaker Test &amp; Stereo Polarity Tester
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Verify audio cue latency <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
