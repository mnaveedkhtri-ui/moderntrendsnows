import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import LumensToWattsCalculatorWidget from '../../../components/LumensToWattsCalculatorWidget';
import {
  Lightbulb,
  ChevronRight,
  HelpCircle,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/lumens-to-watts-calculator';
const CHART_URL = 'https://www.moderntrendsnow.store/tools/lumens-to-watts-chart-2026.png';

export const metadata: Metadata = {
  title: 'Lumens to Watts Converter & Chart (500, 800, 1055, 1100, 1600 lm)',
  description:
    'Instant lumens to watts conversion for LED, CFL, halogen & incandescent: 500lm = 6W, 800lm = 9.5W, 1055lm = 12.5W, 1100lm = 13W, 1600lm = 18W LED. Free chart & calculator.',
  keywords: [
    'lumens to watts',
    '800 lumens to watts',
    'lumens to watts conversion',
    '450 lumens to watts',
    '1000 lumens to watts',
    '1600 lumens to watts',
    '500 lumens to watts',
    '1100 lumens to watts',
    '1500 lumens to watts',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Lumens to Watts Converter & Bulb Chart (LED, CFL, Incandescent)',
    description:
      'Instant lumens to watts calculator and full 200 to 3,000 lumen reference chart. See exact LED power draw, annual electricity cost, and workspace lux levels.',
    images: [
      {
        url: CHART_URL,
        width: 1200,
        height: 675,
        alt: 'Lumens to Watts conversion chart for LED, CFL, and classic incandescent bulbs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumens to Watts Converter & Chart (LED, CFL, Incandescent)',
    description: '800 lumens equals ~9.5W on a standard LED or 60W on a classic bulb. Check any wattage live.',
    images: [CHART_URL],
  },
};

const CONVERSION_ROWS = [
  { lm: '65 lumens', led: '0.8 W', cfl: '1 W', hal: '3.5 W', inc: '5 - 7 W', fit: 'Tiny indicator LEDs, nightlight glow' },
  { lm: '120 lumens', led: '1.4 - 1.5 W', cfl: '2 W', hal: '6 W', inc: '10 W', fit: 'Nightlights, drawer & subtle bias LEDs' },
  { lm: '150 lumens', led: '1.8 - 2 W', cfl: '2.5 W', hal: '7.5 W', inc: '10 - 15 W', fit: 'Low accent strips, cabinet and night glow' },
  { lm: '200 lumens', led: '2 - 3 W', cfl: '3 - 4 W', hal: '10 W', inc: '15 W', fit: 'Nightlights, small bias glow' },
  { lm: '300 lumens', led: '3.5 - 4 W', cfl: '5 W', hal: '15 W', inc: '22 - 25 W', fit: 'Monitor backlighting, decorative lamps' },
  { lm: '450 lumens', led: '5 - 6 W', cfl: '7 - 8 W', hal: '22 - 25 W', inc: '40 W', fit: 'ScreenBar light bars, bedside sconces' },
  { lm: '480 lumens', led: '5.5 - 6 W', cfl: '8 W', hal: '24 W', inc: '40 W', fit: 'UK/EU 40W equivalent warm LED bulbs' },
  { lm: '500 lumens', led: '6 W', cfl: '8 - 9 W', hal: '25 W', inc: '40 - 45 W', fit: 'Focused keyboard and notebook reading' },
  { lm: '600 lumens', led: '7 W', cfl: '10 W', hal: '30 W', inc: '45 - 50 W', fit: 'Compact study desks, vanity accents' },
  { lm: '750 - 760 lumens', led: '9 W', cfl: '12 - 13 W', hal: '38 W', inc: '55 - 60 W', fit: 'Pendant lamps, warm office lamps' },
  { lm: '760 lumens', led: '9 W', cfl: '12.5 W', hal: '38 W', inc: '58 - 60 W', fit: 'Common compact ceiling & lamp LED' },
  { lm: '800 - 806 lumens', led: '9 - 10 W', cfl: '13 - 14 W', hal: '40 - 43 W', inc: '60 W (Standard)', fit: 'Everyday table lamps, EU/UK 60W standard' },
  { lm: '850 lumens', led: '10 W', cfl: '14 W', hal: '42 - 45 W', inc: '65 W', fit: 'Flood BR30 cans, bright desk floor lamps' },
  { lm: '900 lumens', led: '10.5 - 11 W', cfl: '15 W', hal: '45 W', inc: '65 - 70 W', fit: 'Recessed downlights, kitchen corners' },
  { lm: '1,000 lumens', led: '12 W', cfl: '16 - 17 W', hal: '50 W', inc: '70 - 75 W', fit: 'Bright home offices, workbenches' },
  { lm: '1,055 lumens', led: '12.5 W', cfl: '17 - 18 W', hal: '53 W', inc: '75 W (EU/UK)', fit: 'Official EU/UK 75W equivalent LED' },
  { lm: '1,100 lumens', led: '13 W', cfl: '18 W', hal: '55 W', inc: '75 W (Standard)', fit: 'Standard bright kitchen & study ceilings' },
  { lm: '1,200 - 1,300 lumens', led: '14 - 15 W', cfl: '20 - 22 W', hal: '60 - 65 W', inc: '85 - 90 W', fit: 'Large dual-monitor room ceiling light' },
  { lm: '1,400 lumens', led: '16 - 17 W', cfl: '23 W', hal: '70 W', inc: '90 - 100 W', fit: 'Bright home offices & kitchen fixtures' },
  { lm: '1,500 - 1,600 lumens', led: '17 - 19 W', cfl: '25 - 27 W', hal: '75 - 80 W', inc: '100 W', fit: 'High-ceiling studios, bright task rooms' },
  { lm: '2,000 lumens', led: '22 - 24 W', cfl: '33 W', hal: '100 W', inc: '150 W', fit: 'Garages, wide loft workspaces' },
  { lm: '3,000 lumens', led: '33 - 36 W', cfl: '50 W', hal: '150 W', inc: '200 - 225 W', fit: 'Shop lights, multi-fixture flood rooms' },
];

const FAQS = [
  {
    q: 'How many watts is 800 lumens?',
    a: 'An 800-lumen bulb draws roughly 9 to 10 watts on a standard LED, 13 to 14 watts on a CFL bulb, around 40 watts on a halogen bulb, or 60 watts on an old incandescent bulb.',
  },
  {
    q: 'How do you convert lumens to watts?',
    a: 'Divide the lumen rating by the bulb efficacy measured in lumens per watt (lm/W). Since standard modern LEDs produce about 85 lumens per watt, dividing 1,000 lumens by 85 gives roughly 11.8 watts.',
  },
  {
    q: 'How many watts is 1,000 to 1,100 lumens in LED?',
    a: 'Both 1,000 and 1,100 lumens match the brightness of an old 75-watt bulb. A modern LED needs only 12 to 13 watts to produce that output, while a high-efficiency 110 lm/W LED drops close to 9 to 10 watts.',
  },
  {
    q: 'How many watts is 1,600 lumens?',
    a: 'A 1,600-lumen LED bulb uses about 18 to 19 watts, replacing a traditional 100-watt incandescent bulb and cutting lighting power consumption by more than 80%.',
  },
  {
    q: 'How many watts is 760 lumens or 1,400 lumens in LED?',
    a: 'A 760-lumen LED bulb draws roughly 9 watts (about a 58W to 60W incandescent equivalent). A 1,400-lumen LED bulb draws roughly 16 to 17 watts (about a 90W to 100W incandescent equivalent).',
  },
  {
    q: 'How many watts is 806 lumens or 1,055 lumens in LED (EU/UK standard)?',
    a: 'In EU and UK bulb standards, 806 lumens equals a 60W incandescent bulb and uses roughly 9 to 10 watts on a standard LED. 1,055 lumens equals a 75W incandescent bulb and draws roughly 12.5 watts on a standard LED (or ~10W on a high-efficiency LED).',
  },
  {
    q: 'How many lumens is a 40W, 60W, or 100W incandescent bulb?',
    a: 'In classic bulb equivalence, a 40W incandescent puts out about 450 lumens (5 to 6W LED), a 60W bulb puts out 800 lumens (9 to 10W LED), and a 100W bulb puts out roughly 1,600 lumens (18 to 19W LED).',
  },
  {
    q: 'How many lumens do I need on a computer desk without causing screen glare?',
    a: 'Most monitor work feels comfortable with a 400 to 550 lumen asymmetric ScreenBar (around 5 to 7 watts over USB) aimed onto the keyboard, paired with a soft 200 to 350 lumen backlight strip behind the display.',
  },
  {
    q: 'Why can two 9-watt LED bulbs have different lumen brightness?',
    a: 'LED chips and warm phosphor coatings vary in efficiency. A warm 2700K high-CRI bulb may output 80 lm/W (720 lumens at 9W), while a cool 5000K high-efficiency chip reaches 105 lm/W (945 lumens at 9W).',
  },
];

export default function LumensToWattsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Lumens to Watts Converter & Desk Lux Calculator',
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
          'Interactive bidirectional lumens to watts converter comparing LED, CFL, halogen, and classic incandescent bulbs alongside electricity cost and desk lux estimates.',
        author: {
          '@type': 'Person',
          name: 'Muhammad Naveed Khatri',
        },
      },
      {
        '@type': 'HowTo',
        name: 'How to Convert Lumens to Watts for Any Light Bulb',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Find the lumen output on the fixture or package',
            text: 'Check the brightness rating in lumens (such as 450, 800, 1100, or 1600 lumens) instead of relying on legacy wattage labels.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Divide lumens by the bulb efficacy (lm/W)',
            text: 'Divide lumens by 85 for standard LED bulbs, 60 for CFL spirals, 20 for halogen bulbs, or 13.3 for old incandescent lamps.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Match lumen brightness to your room or desk zone',
            text: 'Use 400 to 550 lumens via an asymmetric monitor bar on desks so keyboard notes hit 500 Lux without reflecting on your monitor glass.',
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
          { '@type': 'ListItem', position: 3, name: 'Lumens to Watts Calculator', item: PAGE_URL },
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
            <span className="text-amber-400">Lumens to Watts Calculator</span>
          </nav>

          {/* Hero */}
          <header className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-amber-400/10 text-amber-400 border border-amber-400/30">
              <Lightbulb className="h-3.5 w-3.5" />
              <span>Optical Efficacy &amp; Power Calculator</span>
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Lumens to Watts Converter &amp; Bulb Brightness Chart
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-light max-w-3xl leading-relaxed">
              Check exact bulb wattage across LED, CFL, halogen, and traditional incandescent fixtures in one place. Dial in your lumen target below to estimate power draw, yearly electricity cost, and glare-free desk lux.
            </p>
          </header>

          {/* Direct Answer Snippet */}
          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/5 p-5 sm:p-6 space-y-2">
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-300 flex items-center gap-1.5">
              <Zap className="h-4 w-4" />
              <span>Quick Formula &amp; Common Equivalences</span>
            </div>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              To convert lumens to LED watts, divide lumens by roughly <strong className="text-white">85</strong> (<code className="text-emerald-300">Watts = Lumens / Efficacy</code>). At standard LED efficiency, <strong className="text-amber-300">800 lumens needs about 9.5W</strong> (replacing a 60W classic bulb), <strong className="text-white">450 lumens needs 5 to 6W</strong> (40W classic), and <strong className="text-white">1,600 lumens needs 18 to 19W</strong> (100W classic).
            </p>
          </div>

          {/* Interactive Converter */}
          <LumensToWattsCalculatorWidget />

          {/* Custom 16:9 Chart */}
          <figure className="rounded-2xl overflow-hidden border border-white/10 bg-[#0c0f18] shadow-2xl">
            <img
              src="/tools/lumens-to-watts-chart-2026.png"
              alt="Lumens to watts reference chart from 300 lumens to 3000 lumens comparing LED, CFL, and incandescent wattages"
              className="w-full h-auto block"
              width={1200}
              height={675}
            />
            <figcaption className="px-5 py-3 text-xs text-slate-400 font-mono border-t border-white/10">
              Visual Chart: Household lumens to watts equivalents and low-glare workspace lighting targets.
            </figcaption>
          </figure>

          {/* Full Conversion Matrix (Covers 200 to 3000 lm Queries) */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Complete Lumens to Watts Conversion Chart (200 to 3,000 Lumens)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-light">
              Use this table when swapping older halogen or incandescent lamps for cool-running LEDs or USB-C desk light bars:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono border border-white/10 rounded-xl overflow-hidden">
                <thead className="bg-[#121624] text-amber-400 uppercase">
                  <tr>
                    <th className="p-3 border-b border-white/10">Brightness</th>
                    <th className="p-3 border-b border-white/10">LED Watts</th>
                    <th className="p-3 border-b border-white/10">CFL Watts</th>
                    <th className="p-3 border-b border-white/10">Halogen</th>
                    <th className="p-3 border-b border-white/10">Incandescent</th>
                    <th className="p-3 border-b border-white/10">Best Workspace / Room Fit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/05 text-slate-300 bg-[#07090f]">
                  {CONVERSION_ROWS.map((r) => (
                    <tr key={r.lm} className={r.lm === '800 - 806 lumens' ? 'bg-amber-400/5' : ''}>
                      <td className="p-3 font-bold text-white">{r.lm}</td>
                      <td className="p-3 text-emerald-400 font-bold">{r.led}</td>
                      <td className="p-3">{r.cfl}</td>
                      <td className="p-3 text-slate-400">{r.hal}</td>
                      <td className="p-3 text-amber-300 font-bold">{r.inc}</td>
                      <td className="p-3 font-sans text-slate-300">{r.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Why Watts vs Lumens & Cluster Box */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Why Watts No Longer Measure Brightness</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Older filament bulbs wasted roughly 90% of their electricity as heat, so a 60W label became shorthand for bedroom brightness. Modern diodes emit far more visible light per watt (80 to 115 lm/W). Checking <strong className="text-white">lumens</strong> guarantees consistent brightness, while <strong className="text-emerald-300">watts</strong> now strictly tell you electricity draw and heat load.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                For computer monitors, avoid sticking an unshielded 800-lumen bulb beside your screen. An asymmetric light bar uses just 5W to put 450 lumens directly onto your desk surface without washing out display blacks.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-amber-400" />
                <span>Desk Lighting &amp; Setup Guides</span>
              </h2>
              <div className="flex flex-col gap-2 text-xs font-mono font-bold text-amber-400">
                <Link href="/blog/monitor-light-bar-vs-desk-lamp-eye-strain-optical-guide" className="hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>Monitor Light Bar vs Desk Lamp (Eye Strain Optics)</span>
                </Link>
                <Link href="/blog/curved-monitor-screenbar-vs-flat-monitor-light-bar-guide" className="text-cyan-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>Curved Monitor ScreenBar vs Flat Light Bar Fit</span>
                </Link>
                <Link href="/tools/monitor-viewing-distance-calculator" className="text-emerald-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>Monitor Viewing Distance &amp; Retina PPI Calculator</span>
                </Link>
                <Link href="/tools/ergonomic-desk-height-calculator" className="text-slate-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>ISO 9241-5 Ergonomic Desk Height Calculator</span>
                </Link>
                <Link href="/tools/average-typing-speed-test" className="text-amber-300 hover:underline inline-flex items-center gap-1.5">
                  <ArrowRight className="h-3 w-3" />
                  <span>Average Typing Speed &amp; Live 60s WPM Test</span>
                </Link>
              </div>
            </div>
          </div>

          {/* FAQs */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 sm:p-8 space-y-5">
            <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-amber-400" />
              <span>Lumens to Watts Frequently Asked Questions</span>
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

          {/* Standards Source Footer */}
          <div className="p-5 rounded-2xl border border-amber-400/20 bg-amber-400/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-amber-400 shrink-0" />
              <p className="text-xs text-slate-300 font-light">
                Calculations follow U.S. Department of Energy (ENERGY STAR) lumen equivalence brackets and IES RP-1 office task illuminance targets (300 to 500 Lux).
              </p>
            </div>
            <Link href="/blog/monitor-light-bar-vs-desk-lamp-eye-strain-optical-guide" className="text-xs font-mono font-bold text-amber-300 hover:underline shrink-0">
              Read Lighting Study
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
