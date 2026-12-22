import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import TypingSpeedTestWidget from '../../../components/TypingSpeedTestWidget';
import {
  Keyboard,
  ChevronRight,
  HelpCircle,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Gauge,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/average-typing-speed-test';
const CHART_URL = 'https://www.moderntrendsnow.store/tools/average-typing-speed-chart-2026.png';

export const metadata: Metadata = {
  title: 'Average Typing Speed (40 WPM): WPM Bell Curve Chart & 60s Test',
  description:
    'The global average typing speed is 40 WPM (55-70 WPM is good). See where 34, 40, 54 & 80 WPM rank on the bell curve percentile chart and take our free 60s test.',
  keywords: [
    'average typing speed',
    'what is the average typing speed',
    'what is a good typing speed',
    'average wpm typing speed',
    'whats the average typing speed',
    'what is a fast typing speed',
    'typing speed test',
    'mechanical keyboard typing speed',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Average Typing Speed Chart (2026) & Free Live 60s WPM Test',
    description:
      'Compare your WPM score against global averages (40 WPM), office standards (55–70 WPM), developers (75–95 WPM), and switch ergonomics.',
    images: [
      {
        url: CHART_URL,
        width: 1200,
        height: 675,
        alt: '2026 Average Typing Speed (WPM) Benchmarks by Skill Tier and Keyboard Setup',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Average Typing Speed in 2026 (WPM Chart + Live Typing Test)',
    description: 'Global average is 40 WPM; good professional speed is 55–70 WPM. Measure your Net WPM live.',
    images: [CHART_URL],
  },
};

const SKILL_BENCHMARKS = [
  { tier: 'Beginner / Hunt & Peck', wpm: '20 – 34 WPM', cpm: '100 – 170 CPM', accuracy: '85% – 90%', percentile: 'Bottom 25%', profile: 'Two-finger typing, frequent key lookdowns' },
  { tier: 'Global Average Adult', wpm: '38 – 45 WPM (40 Avg)', cpm: '190 – 225 CPM', accuracy: '92%+', percentile: '50th Percentile', profile: 'Everyday desktop email & casual web use' },
  { tier: 'Good / Office Benchmark', wpm: '55 – 70 WPM', cpm: '275 – 350 CPM', accuracy: '94%+', percentile: 'Top 25% – 30%', profile: 'Admin, remote ops, customer support & writers' },
  { tier: 'Fast / Programmer Average', wpm: '75 – 95 WPM', cpm: '375 – 475 CPM', accuracy: '95% – 97%', percentile: 'Top 10%', profile: 'Software engineers, editors & power touch-typists' },
  { tier: 'Elite / Competitive', wpm: '100 – 140+ WPM', cpm: '500 – 700+ CPM', accuracy: '97%+', percentile: 'Top 1%', profile: 'Stenographers, speed typists & tuned mechanical setups' },
];

const AGE_ROLE_ROWS = [
  { group: 'Teens & College (Ages 16–24)', desktop: '52 – 65 WPM', mobile: '38 WPM', note: 'Highest native thumb speed + touch-typing comfort' },
  { group: 'Working Professionals (Ages 25–44)', desktop: '44 – 58 WPM', mobile: '32 WPM', note: 'Peak keyboard fluency in daily remote work roles' },
  { group: 'Experienced Adults (Ages 45–64)', desktop: '35 – 46 WPM', mobile: '24 WPM', note: 'Strong accuracy; slows slightly if never trained touch-typing' },
  { group: 'Data Entry & Transcription Roles', desktop: '65 – 85 WPM', mobile: 'N/A', note: 'Usually verified via 3-minute employment WPM screeners' },
  { group: 'Walking Pad Desk Typing (1.5 mph)', desktop: '90%–95% of Seated WPM', mobile: 'N/A', note: 'Maintain +4–6 in desk lift & padded wrist support' },
];

const FAQS = [
  {
    q: 'What is the average typing speed?',
    a: 'The global average typing speed for adults on a standard desktop or laptop keyboard is 40 words per minute (WPM), which equals roughly 200 characters per minute (CPM) at 92% accuracy. On smartphones, average thumb typing speed drops to around 36–38 WPM.',
  },
  {
    q: 'What is a good typing speed in WPM?',
    a: 'A good typing speed for modern office jobs, remote customer support, and content writing is 55 to 70 WPM with at least 94% accuracy. Reaching 60+ WPM puts you comfortably faster than ~75% of all computer users.',
  },
  {
    q: 'What is considered a fast typing speed?',
    a: 'Any net score above 75 to 80 WPM is considered fast (roughly the top 10% worldwide). Sustained speeds over 100 WPM place a typist inside the top 1% elite bracket.',
  },
  {
    q: 'What is the average WPM typing speed for programmers and writers?',
    a: 'Full-time writers, journalists, and experienced software developers typically average between 65 and 85 WPM on prose, though real-world coding speed drops 15%–25% when typing brackets, camelCase identifiers, and syntax symbols.',
  },
  {
    q: 'How is Net WPM calculated in typing tests?',
    a: 'Standardized tests treat 5 keystrokes (including spaces) as 1 word. Gross WPM equals (Total Keystrokes / 5) divided by minutes elapsed, while Net WPM counts only correctly matched characters per 5 keystrokes so rushing with typos does not inflate your score.',
  },
  {
    q: 'Do mechanical keyboards make you type faster than laptop keyboards?',
    a: 'Yes, for most touch-typists, properly matched mechanical switches (42g–50g tactile or linear stems with gasket cushioning) reduce bottom-out finger fatigue and cut accidental double-presses compared to flat laptop scissor keys, lifting consistency by 5–12 WPM over long sessions.',
  },
  {
    q: 'Can you keep your normal typing speed while walking on a walking pad?',
    a: 'Yes, if you keep your under-desk walking pad between 1.0 and 1.8 mph and raise your standing desk +4 to +6 inches to restore a neutral 90-degree forearm angle, most workers retain 90% to 95% of their seated WPM.',
  },
  {
    q: 'What does the typing speed bell curve look like?',
    a: 'Adult typing speeds follow a classic right-skewed bell curve peaking around 38 to 45 WPM (roughly 40% of all people cluster in this middle band). About 25% score under 35 WPM, roughly 25% reach 55 to 74 WPM, 9% sustain 75 to 95 WPM, and only the top 1% type over 100 WPM.',
  },
  {
    q: 'Is 34 WPM or 54 WPM a good typing speed?',
    a: '34 WPM sits just below the 40 WPM adult average (typical for two-finger or casual typists), while 54 WPM is faster than roughly 65% of computer users and is solid for everyday office work and remote roles.',
  },
];

export default function AverageTypingSpeedPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Average Typing Speed Benchmark & Live WPM Test (2026)',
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
          'Interactive 15s, 30s, and 60s live typing speed test measuring Net WPM, CPM, accuracy percentage, and global percentile ranking against 2026 benchmarks.',
        author: {
          '@type': 'Person',
          name: 'Muhammad Naveed Khatri',
        },
      },
      {
        '@type': 'HowTo',
        name: 'How to Measure and Improve Your Average Typing Speed',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Align keyboard deck with bent elbow height',
            text: 'Set your desk surface between 24 and 28.5 inches seated so forearms sit parallel to the floor and wrists remain neutral without upward extension.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Run a 30-second or 60-second Standard Prose test',
            text: 'Type smoothly without looking down at the keycaps and prioritize 94%+ accuracy so uncorrected typos do not drag down Net WPM.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Benchmark and upgrade switch feedback',
            text: 'Compare your WPM score against the 40 WPM global average and test tactile or balanced 45g mechanical switches with a neutral wrist rest to eliminate finger strain.',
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
          { '@type': 'ListItem', position: 3, name: 'Average Typing Speed & WPM Test', item: PAGE_URL },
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
            <span className="text-amber-400">Average Typing Speed &amp; WPM Test</span>
          </nav>

          {/* Hero */}
          <header className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-amber-400/10 text-amber-400 border border-amber-400/30">
              <Keyboard className="h-3.5 w-3.5" />
              <span>2026 WPM Benchmark + Live Speed Test</span>
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Average Typing Speed (2026): WPM Chart &amp; Live Typing Test
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-light max-w-3xl leading-relaxed">
              Check how your typing speed stacks up worldwide. Test your live <strong className="text-white">Net WPM, CPM, and Accuracy</strong> below, inspect age and profession benchmarks, and optimize mechanical switch ergonomics for faster zero-fatigue output.
            </p>
          </header>

          {/* Direct Answer AI Overview Box */}
          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/5 p-5 sm:p-6 space-y-2">
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-300 flex items-center gap-1.5">
              <Gauge className="h-4 w-4" />
              <span>Direct Answer: What Is the Average Typing Speed?</span>
            </div>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              The global <strong className="text-white">average typing speed is 40 words per minute (WPM)</strong>, or roughly 200 characters per minute at 92% accuracy. A <strong className="text-emerald-300">good typing speed</strong> for remote office work and jobs is <strong className="text-emerald-300">55 to 70 WPM</strong>, while programmers and fast touch-typists typically sustain <strong className="text-amber-300">75 to 95+ WPM</strong>.
            </p>
          </div>

          {/* Interactive Typing Speed Widget */}
          <TypingSpeedTestWidget />

          {/* Custom 16:9 Visual Reference Chart */}
          <figure className="rounded-2xl overflow-hidden border border-white/10 bg-[#0c0f18] shadow-2xl">
            <img
              src="/tools/average-typing-speed-chart-2026.png"
              alt="2026 Average Typing Speed (WPM) Chart comparing Beginner, Global Average 40 WPM, Office 55-70 WPM, Fast 75-95 WPM, and Mechanical Switch setups"
              className="w-full h-auto block"
              width={1200}
              height={675}
            />
            <figcaption className="px-5 py-3 text-xs text-slate-400 font-mono border-t border-white/10">
              Visual Reference: 2026 WPM skill tiers, target accuracy rules, and hardware + walking pad impact.
            </figcaption>
          </figure>

          {/* Skill Tiers Table */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-white">
              What Is a Good Typing Speed? Full WPM &amp; Percentile Matrix (2026)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-light">
              Every 5 characters (including spaces and punctuation) counts as 1 standardized word:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono border border-white/10 rounded-xl overflow-hidden">
                <thead className="bg-[#121624] text-amber-400 uppercase">
                  <tr>
                    <th className="p-3 border-b border-white/10">Typing Tier</th>
                    <th className="p-3 border-b border-white/10">Speed (WPM)</th>
                    <th className="p-3 border-b border-white/10">Characters / Min</th>
                    <th className="p-3 border-b border-white/10">Target Acc.</th>
                    <th className="p-3 border-b border-white/10">Global Rank</th>
                    <th className="p-3 border-b border-white/10">Typical Profile</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/05 text-slate-300 bg-[#07090f]">
                  {SKILL_BENCHMARKS.map((row) => (
                    <tr key={row.tier} className={row.tier.includes('Global Average') ? 'bg-amber-400/5' : ''}>
                      <td className="p-3 font-bold text-white">{row.tier}</td>
                      <td className="p-3 text-emerald-400 font-bold">{row.wpm}</td>
                      <td className="p-3">{row.cpm}</td>
                      <td className="p-3 text-cyan-300 font-bold">{row.accuracy}</td>
                      <td className="p-3 text-amber-300">{row.percentile}</td>
                      <td className="p-3 font-sans text-slate-300">{row.profile}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Typing Speed Bell Curve Distribution (Percentiles) */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-white">
              2026 Typing Speed Bell Curve Distribution (Where Most People Fall)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-light">
              Typing speeds form a right-skewed normal bell curve centered right around 40 WPM, with a long tail of fast touch-typists above 75 WPM:
            </p>
            <div className="space-y-3 pt-1">
              {[
                { band: 'Under 25 WPM (Hunt & Peck)', pct: '8%', bar: 'w-[18%] bg-slate-500' },
                { band: '25 to 34 WPM (Casual Beginner)', pct: '17%', bar: 'w-[38%] bg-cyan-500/60' },
                { band: '35 to 50 WPM (Bell Curve Peak / 40 WPM Median)', pct: '40%', bar: 'w-[85%] bg-amber-400' },
                { band: '51 to 74 WPM (Office & Remote Writers)', pct: '25%', bar: 'w-[56%] bg-emerald-400/80' },
                { band: '75 to 99 WPM (Developers & Fast Touch-Typists)', pct: '9%', bar: 'w-[22%] bg-emerald-400' },
                { band: '100+ WPM (Elite Top 1% Speed Typists)', pct: '1%', bar: 'w-[6%] bg-cyan-300' },
              ].map((b) => (
                <div key={b.band} className="space-y-1 text-xs font-mono">
                  <div className="flex justify-between text-slate-300">
                    <span>{b.band}</span>
                    <strong className="text-white">{b.pct} of typists</strong>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#07090f] overflow-hidden border border-white/10">
                    <div className={`h-full rounded-full ${b.bar}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Age Group & Role Table */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Average Typing Speed by Age Group, Profession &amp; Walking Desk Setup
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono border border-white/10 rounded-xl overflow-hidden">
                <thead className="bg-[#121624] text-amber-400 uppercase">
                  <tr>
                    <th className="p-3 border-b border-white/10">Group / Role</th>
                    <th className="p-3 border-b border-white/10">Desktop / Laptop WPM</th>
                    <th className="p-3 border-b border-white/10">Mobile Thumb Avg</th>
                    <th className="p-3 border-b border-white/10">Ergonomic Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/05 text-slate-300 bg-[#07090f]">
                  {AGE_ROLE_ROWS.map((r) => (
                    <tr key={r.group}>
                      <td className="p-3 font-bold text-white">{r.group}</td>
                      <td className="p-3 text-emerald-400 font-bold">{r.desktop}</td>
                      <td className="p-3 text-cyan-300">{r.mobile}</td>
                      <td className="p-3 font-sans text-slate-300">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Ergonomics & Related Cluster Box */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>3 Hardware Fixes That Add +10 WPM Fast</span>
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                <li>
                  <strong className="text-white">1. Fix Desk Height First:</strong> A 29-inch fixed desk bends your wrists upward, slowing finger travel. Calibrate elbow height inside our{' '}
                  <Link href="/tools/ergonomic-desk-height-calculator" className="text-amber-400 underline font-semibold">Ergonomic Desk Height Calculator</Link>.
                </li>
                <li>
                  <strong className="text-white">2. Tune Switch Weight &amp; Acoustics:</strong> Light 45g linear or crisp tactile mechanical switches register faster than mushy membranes. Read our{' '}
                  <Link href="/blog/mechanical-keyboard-switch-types-acoustic-dampening-thock-guide" className="text-emerald-300 underline font-semibold">Mechanical Switch &amp; Thock Guide</Link>.
                </li>
                <li>
                  <strong className="text-white">3. Anchor Your Desk Pad &amp; Wrist Rest:</strong> Check exact mouse swing + 75% keyboard overhang inside our{' '}
                  <Link href="/tools/desk-mat-keyboard-fit-calculator" className="text-cyan-300 underline font-semibold">Desk Mat &amp; Keyboard Fit Calculator</Link>.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-amber-400" />
                <span>Related Desk, Keyboard &amp; Walking Tools</span>
              </h2>
              <div className="flex flex-col gap-2 text-xs font-mono font-bold text-amber-400">
                <Link href="/blog/mechanical-keyboard-switch-types-acoustic-dampening-thock-guide" className="hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>Mechanical Keyboard Switch Types &amp; Acoustic Guide</span>
                </Link>
                <Link href="/tools/desk-mat-keyboard-fit-calculator" className="text-cyan-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>XXL Desk Mat &amp; Keyboard Fit Calculator</span>
                </Link>
                <Link href="/tools/ergonomic-desk-height-calculator" className="text-emerald-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>ISO 9241-5 Ergonomic Desk Height Calculator</span>
                </Link>
                <Link href="/tools/steps-to-miles-calculator" className="text-emerald-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>10,000 Steps to Miles &amp; Walking Pad Burn Tool</span>
                </Link>
                <Link href="/blog/standing-desk-height-with-walking-pad-setup-guide" className="text-slate-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>Walking Pad Typing Speed &amp; Standing Desk Guide</span>
                </Link>
                <Link href="/tools/lumens-to-watts-calculator" className="text-amber-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>Lumens to Watts &amp; Desk Lux Calculator</span>
                </Link>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 sm:p-8 space-y-5">
            <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-amber-400" />
              <span>Frequently Asked Questions: Average &amp; Good Typing Speed</span>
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

          {/* E-E-A-T Sources Footer */}
          <div className="p-5 rounded-2xl border border-amber-400/20 bg-amber-400/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-amber-400 shrink-0" />
              <p className="text-xs text-slate-300 font-light">
                Calibrated against ISO 9241-410 keyboard ergonomics principles and large-scale 136M+ keystroke touch-typing research datasets (Aalto University / University of Cambridge).
              </p>
            </div>
            <Link href="/research/2026-ergonomic-desk-standards" className="text-xs font-mono font-bold text-amber-300 hover:underline shrink-0">
              View Open Dataset
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
