import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import StepsToMilesCalculatorWidget from '../../../components/StepsToMilesCalculatorWidget';
import {
  ChevronRight,
  Footprints,
  Calculator,
  HelpCircle,
  BookOpen,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/steps-to-miles-calculator';
const OG_IMAGE = 'https://www.moderntrendsnow.store/tools/steps-to-miles-chart-2026.png';

export const metadata: Metadata = {
  title: '10,000 Steps to Miles, City Blocks & Calories Calculator (2026)',
  description:
    '10,000 steps = 4.0 to 5.0 miles (~80-100 city blocks) & 300-500 kcal. Convert any step count into exact miles, km, walking time & calories by height.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: '10,000 Steps to Miles, Time & Calories Calculator (2026)',
    description:
      'Height-calibrated steps to miles converter, walking duration estimator (1.0–4.5 mph), and ACSM MET calorie & monthly weight-loss calculator.',
    url: PAGE_URL,
    type: 'website',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 675,
        alt: '10,000 Steps to Miles, Walking Time, and Calories Burned Reference Chart by Height',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '10,000 Steps to Miles, Time & Calories Calculator (2026)',
    description:
      'How many miles is 10,000 steps? Calculate exact distance, time, and calories burned by height and walking pad speed.',
    images: [OG_IMAGE],
  },
};

const DISTANCE_BY_HEIGHT = [
  { height: '4\'10" (147 cm)', stepAvg: '23.7"', womenMi: '3.6 mi (5.8 km)', menMi: '3.8 mi (6.1 km)', stepsPerMi: '~2,680' },
  { height: '5\'0" (152 cm)', stepAvg: '24.5"', womenMi: '3.7 mi (6.0 km)', menMi: '3.9 mi (6.3 km)', stepsPerMi: '~2,586' },
  { height: '5\'2" (157 cm)', stepAvg: '25.5"', womenMi: '3.8 mi (6.1 km)', menMi: '4.0 mi (6.4 km)', stepsPerMi: '~2,485' },
  { height: '5\'4" (163 cm)', stepAvg: '26.4"', womenMi: '4.0 mi (6.4 km)', menMi: '4.2 mi (6.8 km)', stepsPerMi: '~2,400' },
  { height: '5\'6" (168 cm)', stepAvg: '27.3"', womenMi: '4.1 mi (6.6 km)', menMi: '4.3 mi (6.9 km)', stepsPerMi: '~2,320' },
  { height: '5\'8" (173 cm)', stepAvg: '28.1"', womenMi: '4.2 mi (6.8 km)', menMi: '4.4 mi (7.1 km)', stepsPerMi: '~2,255' },
  { height: '5\'9" (175 cm)', stepAvg: '28.5"', womenMi: '4.3 mi (6.9 km)', menMi: '4.5 mi (7.2 km)', stepsPerMi: '~2,223' },
  { height: '5\'10" (178 cm)', stepAvg: '28.9"', womenMi: '4.3 mi (6.9 km)', menMi: '4.6 mi (7.4 km)', stepsPerMi: '~2,192' },
  { height: '6\'0" (183 cm)', stepAvg: '29.8"', womenMi: '4.5 mi (7.2 km)', menMi: '4.7 mi (7.6 km)', stepsPerMi: '~2,126' },
  { height: '6\'2" (188 cm)', stepAvg: '30.6"', womenMi: '4.6 mi (7.4 km)', menMi: '4.8 mi (7.7 km)', stepsPerMi: '~2,070' },
  { height: '6\'4" (193 cm)', stepAvg: '31.5"', womenMi: '4.7 mi (7.6 km)', menMi: '5.0 mi (8.0 km)', stepsPerMi: '~2,011' },
];

const PACE_TABLE = [
  { mode: 'Slow Desk Typing (1.2 mph / 1.9 km/h)', cadence: '~70–75 spm', time10k: '~2 hr 50 min – 3 hr 45 min', cal165lb: '~300 kcal', note: 'Best for focused coding, typing & spreadsheets' },
  { mode: 'Desk Typing Sweet Spot (1.5 mph / 2.4 km/h)', cadence: '~80–85 spm', time10k: '~3 hr 00 min', cal165lb: '~325 kcal', note: 'Effortless Slack, writing & video calls' },
  { mode: 'Moderate Steady Stroll (2.5 mph / 4.0 km/h)', cadence: '~95–100 spm', time10k: '~1 hr 50 min', cal165lb: '~345 kcal', note: 'Ideal for meetings, reading & daily step goals' },
  { mode: 'Brisk Walking Pad Pace (3.5 mph / 5.6 km/h)', cadence: '~115–122 spm', time10k: '~1 hr 18 min', cal165lb: '~420 kcal', note: 'Zone 2 cardio walk (arms swinging, off keyboard)' },
];

const FAQS = [
  {
    q: 'How many miles is 10,000 steps?',
    a: 'For most adults, 10,000 steps equals 4.0 to 5.0 miles (6.4 to 8.0 km), averaging roughly 4.5 miles (7.2 km). Exact distance scales with height and stride length: a 5ft 2in walker covers roughly 3.8–4.0 miles, whereas a 6ft 2in walker covers about 4.8 miles.',
  },
  {
    q: 'How long does it take to walk 10,000 steps?',
    a: 'Walking 10,000 steps takes roughly 1 hour 40 minutes to 1 hour 50 minutes at a moderate 2.5 mph pace, or 1 hour 15 minutes to 1 hour 25 minutes at a brisk 3.5 mph workout pace. While typing slowly on an under-desk walking pad at 1.5 mph, hitting 10,000 steps spreads cleanly over ~3 hours across your workday.',
  },
  {
    q: 'How many calories does 10,000 steps burn?',
    a: 'Walking 10,000 steps typically burns between 300 and 500 calories depending on your body weight and walking pace. Using ACSM MET formulas, a 165 lb (75 kg) adult burns roughly 325 to 420 kcal across 4.5 miles of walking.',
  },
  {
    q: 'How much weight can you lose walking 10,000 steps daily per month?',
    a: 'Burning ~330 to 430 extra calories per day through 10,000 steps generates roughly 10,000 to 13,000 kcal over 30 days—equivalent to about 2.8 to 3.7 lbs (1.3 to 1.7 kg) of fat energy per month assuming stable nutrition.',
  },
  {
    q: 'How far is 10,000 steps for a 5ft 4in woman vs a 5ft 10in man?',
    a: 'A 5ft 4in woman has an estimated step length near 25.6 inches (~2,475 steps per mile), putting 10,000 steps right around 4.04 miles (6.5 km). A 5ft 10in man averages a ~29.0-inch step length (~2,185 steps per mile), covering roughly 4.58 miles (7.4 km).',
  },
  {
    q: 'Can you hit 10,000 steps while working at a standing desk on a walking pad?',
    a: 'Yes—splitting workday tasks into two 60-minute typing blocks at 1.5 mph plus a brisk 30-minute call block at 2.5–3.0 mph clears 10,000+ steps before 5:00 PM. Always raise your standing desk preset by +4 to +6 inches for walking pad deck height and check carpet airflow requirements.',
  },
  {
    q: 'How do I measure my personal step length manually?',
    a: 'Walk a known 50-foot or 100-foot distance at your normal pace while counting total steps. Divide total inches (e.g., 1,200 inches for 100 ft) by your step count to find exact personal step length, then toggle Custom Stride inside the calculator above.',
  },
  {
    q: 'How many city blocks is 10,000 steps?',
    a: 'Using the standard 20 short city blocks per mile grid, 10,000 steps equals roughly 80 to 100 city blocks (averaging ~90 blocks at 4.5 miles). In suburban neighborhoods with longer 12-blocks-per-mile streets, 10k steps covers around 50 to 58 blocks.',
  },
  {
    q: 'How many miles is 8,500 steps, 17,300 steps, or 26,000 steps?',
    a: 'For an average adult (~2,200 steps per mile), 8,500 steps equals about 3.8 miles (6.1 km), 17,300 steps equals roughly 7.8 miles (12.6 km), and 26,000 steps covers roughly 11.7 miles (18.8 km), close to a half-marathon day.',
  },
  {
    q: 'How many miles is 10,000 steps for a 5\'2", 5\'3", or 5\'4" woman vs a 5\'10" man?',
    a: 'At 5\'2", 10,000 steps is roughly 3.8 to 4.0 miles (6.1 to 6.4 km). At 5\'3", it is about 3.9 to 4.1 miles. At 5\'4", it is about 4.0 miles (6.4 km). For a 5\'10" man, 10,000 steps covers roughly 4.6 miles (7.4 km). Typical calorie burn ranges from 300 to 500 kcal depending on body weight and pace.',
  },
];

export default function StepsToMilesCalculatorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Modern Trends Now 10,000 Steps to Miles, Time & Calories Calculator',
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Web',
        url: PAGE_URL,
        datePublished: '2026-12-11',
        dateModified: '2026-12-11',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author: {
          '@type': 'Person',
          name: 'Muhammad Naveed Khatri',
          url: 'https://www.moderntrendsnow.store/about',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'HowTo',
        name: 'How to Calculate Your Exact Personal Step Length & Steps-to-Miles Conversion',
        totalTime: 'PT3M',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Measure a Known Track Distance',
            text: 'Mark out a flat 50-foot (600 in) or 100-foot (1,200 in) hallway, driveway, or walking pad belt stretch.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Count Natural Steps Across the Distance',
            text: 'Walk at your everyday pace from start to finish and record the exact number of steps taken.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Divide Distance by Steps and Multiply',
            text: 'Divide total inches by steps taken to find personal step length, then multiply by your step goal and divide by 63,360 inches per mile.',
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.moderntrendsnow.store' },
          { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.moderntrendsnow.store/tools' },
          { '@type': 'ListItem', position: 3, name: 'Steps to Miles Calculator', item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07090e] text-slate-100 selection:bg-amber-400 selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="border-b border-white/10 bg-[#05070d]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-3.5">
            <nav className="flex items-center gap-2 text-xs font-mono text-slate-400 overflow-x-auto whitespace-nowrap">
              <Link href="/" className="hover:text-white transition">Home</Link>
              <ChevronRight className="h-3 w-3 text-slate-600 shrink-0" />
              <Link href="/tools" className="hover:text-white transition">Tools</Link>
              <ChevronRight className="h-3 w-3 text-slate-600 shrink-0" />
              <span className="text-amber-400 font-bold">10,000 Steps to Miles Calculator</span>
            </nav>
          </div>
        </div>

        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 text-left space-y-10">
          {/* Header + Direct Answer Snippet */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono font-bold text-emerald-300 mb-4">
              <Footprints className="h-3.5 w-3.5 text-emerald-400" />
              <span>Height-Calibrated Stride + ACSM MET Burn Engine</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4">
              10,000 Steps to Miles, Time &amp; Calories Calculator
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-3xl font-light mb-5 leading-relaxed">
              Convert any step count into exact distance in miles and kilometers, calculate walking time across desk-typing (1.5 mph) or brisk workout speeds (3.5 mph), and model ACSM calorie burn and monthly fat loss.
            </p>

            {/* Quick Answer Featured Snippet / AI Overview Block */}
            <div className="rounded-2xl border border-amber-400/30 bg-amber-400/5 p-5 max-w-4xl text-xs sm:text-sm text-slate-200 leading-relaxed">
              <strong className="text-amber-300 font-mono uppercase tracking-wider text-[11px] block mb-1.5">
                Quick Answer: How Far &amp; How Long Is 10,000 Steps?
              </strong>
              For most adults, <strong className="text-white">10,000 steps equals 4.0 to 5.0 miles (6.4 to 8.0 km)</strong>—averaging{' '}
              <strong className="text-white">~4.5 miles (7.2 km or ~90 city blocks)</strong> at roughly 2,200 steps per mile. Walking 10,000 steps takes{' '}
              <strong className="text-white">1 hr 40 min to 1 hr 50 min</strong> at a moderate 2.5 mph pace (<strong className="text-white">1 hr 18 min</strong> brisk at 3.5 mph) and burns{' '}
              <strong className="text-white">300 to 500 calories</strong>.
            </div>
          </div>

          {/* Interactive Tool Widget */}
          <StepsToMilesCalculatorWidget />

          {/* Visual Reference Chart */}
          <figure className="rounded-2xl overflow-hidden border border-white/10 bg-[#0d101b] shadow-2xl">
            <img
              src="/tools/steps-to-miles-chart-2026.png"
              alt="10,000 steps to miles chart by height for women and men alongside walking pad speed duration and monthly calories burned"
              className="w-full h-auto object-cover"
              loading="lazy"
            />
            <figcaption className="p-4 text-xs text-slate-300 font-mono border-t border-white/10 bg-[#080b12] leading-relaxed">
              <strong className="text-amber-400 font-bold uppercase tracking-wider">Reference Blueprint:</strong> Height drives step length (~24&quot; to 31.5&quot;), shifting 10,000 steps from 3.6 miles (4&apos;10&quot;) up to 5.0 miles (6&apos;4&quot;).
            </figcaption>
          </figure>

          {/* Complete 10,000 Steps Chart by Height */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-white">
              How Many Miles Is 10,000 Steps? (Complete Chart by Height)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-light">
              Average adult walking step length equals roughly <code className="text-amber-300">Height &times; 0.415</code> for men and <code className="text-amber-300">Height &times; 0.400</code> for women. Use your height row below or enter custom step measurements above:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono border border-white/10 rounded-xl overflow-hidden">
                <thead className="bg-[#121624] text-amber-400 uppercase">
                  <tr>
                    <th className="p-3 border-b border-white/10">Height</th>
                    <th className="p-3 border-b border-white/10">Avg Step Length</th>
                    <th className="p-3 border-b border-white/10">10K Steps (Women)</th>
                    <th className="p-3 border-b border-white/10">10K Steps (Men)</th>
                    <th className="p-3 border-b border-white/10">Steps / Mile</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/05 text-slate-300 bg-[#07090f]">
                  {DISTANCE_BY_HEIGHT.map((row) => (
                    <tr key={row.height} className={row.height.startsWith("5'9\"") ? 'bg-amber-400/5' : ''}>
                      <td className="p-3 font-bold text-white">{row.height}</td>
                      <td className="p-3">{row.stepAvg}</td>
                      <td className="p-3 text-cyan-300 font-bold">{row.womenMi}</td>
                      <td className="p-3 text-emerald-400 font-bold">{row.menMi}</td>
                      <td className="p-3 text-slate-400">{row.stepsPerMi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Walking Pad Speed vs Time Matrix */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-white">
              How Long Does It Take to Walk 10,000 Steps? (Walking Pad Speed Table)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-light">
              Time depends directly on belt speed. Most remote workers spread 10,000 steps across slow typing blocks (1.2–1.8 mph) instead of one steep workout session:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono border border-white/10 rounded-xl overflow-hidden">
                <thead className="bg-[#121624] text-amber-400 uppercase">
                  <tr>
                    <th className="p-3 border-b border-white/10">Walking Speed</th>
                    <th className="p-3 border-b border-white/10">Cadence</th>
                    <th className="p-3 border-b border-white/10">10,000 Steps Time</th>
                    <th className="p-3 border-b border-white/10">Est. Burn (165 lb)</th>
                    <th className="p-3 border-b border-white/10">Best Work / Exercise Fit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/05 text-slate-300 bg-[#07090f]">
                  {PACE_TABLE.map((p) => (
                    <tr key={p.mode}>
                      <td className="p-3 font-bold text-white">{p.mode}</td>
                      <td className="p-3">{p.cadence}</td>
                      <td className="p-3 text-emerald-400 font-bold">{p.time10k}</td>
                      <td className="p-3 text-amber-300 font-bold">{p.cal165lb}</td>
                      <td className="p-3 font-sans text-slate-300">{p.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Equations & Calibration Method */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Biomechanical Formulas &amp; Manual Stride Test</span>
              </h2>
              <div className="space-y-2.5 text-xs font-mono bg-[#07090f] p-4 rounded-xl border border-white/10 text-amber-300">
                <div>Miles = (Steps &times; Step_Length_Inches) &divide; 63,360</div>
                <div>Minutes = (Miles &divide; Speed_MPH) &times; 60</div>
                <div>Calories = [(MET &times; 3.5 &times; Weight_kg) &divide; 200] &times; Minutes</div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                Want lab-grade precision? Walk 100 feet (1,200 inches) at a relaxed pace, count your steps, and divide 1,200 by that count. For example, 42 steps across 100 feet gives a <strong className="text-white">28.6-inch</strong> exact step length (<code className="text-emerald-300">4.51 miles</code> per 10,000 steps).
              </p>
            </div>

            {/* Walking Pad Cluster Links */}
            <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-amber-400" />
                <span>Complete Walking Pad &amp; Ergonomics Guides</span>
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                Hitting 10,000 steps under a standing desk safely requires proper desk elevation (+4&ndash;6 inches), silicone belt maintenance, and motor weight headroom:
              </p>
              <div className="flex flex-col gap-2 text-xs font-mono font-bold text-amber-400">
                <Link href="/blog/standing-desk-height-with-walking-pad-setup-guide" className="hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>Standing Desk + Walking Pad Height Guide (+4–6&quot;)</span>
                </Link>
                <Link href="/blog/can-you-run-on-a-walking-pad-speed-motor-guide" className="text-emerald-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>Can You Run on a Walking Pad? Speed &amp; Motor Limits</span>
                </Link>
                <Link href="/blog/how-to-lubricate-and-oil-a-walking-pad-guide" className="text-cyan-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>How to Lubricate a Walking Pad (30-Hour Silicone Rule)</span>
                </Link>
                <Link href="/blog/can-you-use-a-walking-pad-on-carpet-guide" className="text-amber-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>Can You Use a Walking Pad on Carpet? Heat &amp; Mat Rules</span>
                </Link>
                <Link href="/tools/ergonomic-desk-height-calculator" className="text-slate-300 hover:underline inline-flex items-center gap-1.5">
                  <Calculator className="h-3 w-3" />
                  <span>Ergonomic Desk Height Calculator (Sit &amp; Stand In/Cm)</span>
                </Link>
                <Link href="/tools/average-typing-speed-test" className="text-cyan-300 hover:underline inline-flex items-center gap-1.5">
                  <Calculator className="h-3 w-3" />
                  <span>Average Typing Speed Test (Benchmark WPM While Walking)</span>
                </Link>
              </div>
            </div>
          </div>

          {/* FAQs */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 sm:p-8 space-y-5">
            <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-amber-400" />
              <span>10,000 Steps Frequently Asked Questions</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FAQS.map((f) => (
                <div key={f.q} className="p-4 rounded-xl bg-[#07090f] border border-white/10">
                  <h3 className="font-bold text-white text-sm mb-1.5">{f.q}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-light">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Official Scientific Citations */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 space-y-3">
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-amber-400">
              Health &amp; Metabolic Citations (E-E-A-T)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <a
                href="https://www.cdc.gov/physical-activity-basics/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-white/10 bg-[#07090f] hover:border-amber-400/40 flex items-center justify-between gap-2 text-slate-300"
              >
                <span>CDC Physical Activity &amp; Walking Guidelines</span>
                <ExternalLink className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              </a>
              <a
                href="https://pacompendium.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-white/10 bg-[#07090f] hover:border-amber-400/40 flex items-center justify-between gap-2 text-slate-300"
              >
                <span>Compendium of Physical Activities (MET Tables)</span>
                <ExternalLink className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              </a>
              <a
                href="https://www.iso.org/standard/51349.html"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-white/10 bg-[#07090f] hover:border-amber-400/40 flex items-center justify-between gap-2 text-slate-300"
              >
                <span>ISO 9241-5 Workstation Posture Standards</span>
                <ExternalLink className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
