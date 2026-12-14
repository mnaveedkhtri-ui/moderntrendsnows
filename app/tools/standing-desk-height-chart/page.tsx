import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import DeskHeightCalculatorWidget from '../../../components/DeskHeightCalculatorWidget';
import { ChevronRight, CheckCircle2, HelpCircle, Calculator, ArrowRight, ShieldCheck } from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/standing-desk-height-chart';

export const metadata: Metadata = {
  title: 'Standing Desk Height Chart (5ft 0in–6ft 4in in Cm & Inches)',
  description:
    'Exact sitting & standing desk height chart from 5ft 0in (152cm) to 6ft 4in (193cm) in cm & inches, aligned with UK HSE DSE, EN 527 & Safe Work Australia posture rules.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Standing Desk Height Chart & Sit-Stand Calculator (2026)',
    description:
      'Verified ISO 9241-5 and UK HSE DSE sitting vs standing desk heights in inches and centimeters for every stature.',
    url: PAGE_URL,
    type: 'website',
    images: [
      {
        url: 'https://www.moderntrendsnow.store/blog/ergonomic-desk-height-chart.png',
        width: 1200,
        height: 630,
        alt: '2026 Standing Desk Height Chart and Sit-Stand Matrix',
      },
    ],
  },
};

const HEIGHT_CHART_ROWS = [
  { ft: "5'0\"", cm: '152 cm', chair: '15.2" / 38.6 cm', sit: '24.7" / 62.7 cm', stand: '37.4" / 95.0 cm', screen: '+17.1"' },
  { ft: "5'2\"", cm: '157 cm', chair: '15.7" / 39.9 cm', sit: '25.2" / 64.0 cm', stand: '38.6" / 98.0 cm', screen: '+18.0"' },
  { ft: "5'4\"", cm: '163 cm', chair: '16.2" / 41.1 cm', sit: '25.8" / 65.5 cm', stand: '39.9" / 101.3 cm', screen: '+18.9"' },
  { ft: "5'6\"", cm: '168 cm', chair: '16.8" / 42.7 cm', sit: '26.3" / 66.8 cm', stand: '41.2" / 104.6 cm', screen: '+19.8"' },
  { ft: "5'8\"", cm: '173 cm', chair: '17.3" / 43.9 cm', sit: '26.8" / 68.1 cm', stand: '42.4" / 107.7 cm', screen: '+20.6"' },
  { ft: "5'9\"", cm: '175 cm', chair: '17.5" / 44.5 cm', sit: '27.0" / 68.6 cm', stand: '42.9" / 109.0 cm', screen: '+21.0"' },
  { ft: "5'10\"", cm: '178 cm', chair: '17.8" / 45.2 cm', sit: '27.3" / 69.3 cm', stand: '43.6" / 110.7 cm', screen: '+21.5"' },
  { ft: "6'0\"", cm: '183 cm', chair: '18.3" / 46.5 cm', sit: '27.8" / 70.6 cm', stand: '44.8" / 113.8 cm', screen: '+22.4"' },
  { ft: "6'2\"", cm: '188 cm', chair: '18.8" / 47.8 cm', sit: '28.3" / 71.9 cm', stand: '46.1" / 117.1 cm', screen: '+23.3"' },
  { ft: "6'4\"", cm: '193 cm', chair: '19.3" / 49.0 cm', sit: '28.8" / 73.2 cm', stand: '47.3" / 120.1 cm', screen: '+24.2"' },
];

const FAQS = [
  {
    q: 'What is the ideal standing desk height for a 5ft 9in person?',
    a: 'For a 5ft 9in (175 cm) user in flat shoes, ideal standing desk height averages 42.9 inches (109.0 cm) and sitting height averages 27.0 inches (68.6 cm), keeping elbows bent cleanly at 90 degrees.',
  },
  {
    q: 'How high should a standing desk be under UK HSE DSE guidance?',
    a: 'UK HSE DSE standards specify positioning your keyboard just below elbow height with relaxed shoulders, neutral straight wrists, and the top of the monitor roughly level with your eyes at 500–700 mm distance.',
  },
  {
    q: 'Does footwear or an anti-fatigue mat change standing desk height?',
    a: 'Yes. Add the sole or standing mat thickness (typically 0.5 to 1.0 inch / 1.3 to 2.5 cm) to your barefoot height before dialing in your motorized standing desk preset.',
  },
  {
    q: 'What is the best daily sit-stand posture ratio?',
    a: 'Alternate every 30 to 45 minutes using a 2:1 or 1:1 cycle (such as 40 minutes seated followed by 20 minutes standing) rather than standing stiffly for hours at a time.',
  },
];

export default function StandingDeskHeightChartPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: '2026 Standing Desk Height Chart & Calculator',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    datePublished: '2026-12-07',
    dateModified: '2026-12-10',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.moderntrendsnow.store' },
      { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.moderntrendsnow.store/tools' },
      { '@type': 'ListItem', position: 3, name: 'Standing Desk Height Chart', item: PAGE_URL },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07090e] text-slate-100 selection:bg-amber-400 selection:text-black">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Navbar />

      <main className="flex-1">
        <div className="border-b border-white/10 bg-[#05070d]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-3.5">
            <nav className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Link href="/" className="hover:text-white transition">Home</Link>
              <ChevronRight className="h-3 w-3 text-slate-600" />
              <Link href="/tools" className="hover:text-white transition">Tools</Link>
              <ChevronRight className="h-3 w-3 text-slate-600" />
              <span className="text-amber-400 font-bold">Standing Desk Height Chart</span>
            </nav>
          </div>
        </div>

        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 text-left space-y-10">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">
              Standing Desk Height Chart &amp; Sit-Stand Calculator (2026)
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl font-light">
              Direct ISO 9241-5 and UK HSE DSE height reference chart from 5&apos;0&quot; (152 cm) to 6&apos;4&quot; (193 cm). Lock in exact sitting, standing, chair seat, and monitor bezel heights for pain-free 8-hour workdays.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/5 p-5 text-sm text-slate-200 leading-relaxed">
            <strong className="text-emerald-300 font-mono text-xs uppercase tracking-wider block mb-1">Standard Desk Height UK (BS EN 527 &amp; HSE DSE Quick Answer)</strong>
            The standard fixed office <strong>desk height in the UK is 72 to 76 cm (28.3 to 30 in)</strong>, with 74 cm being the most common commercial desk height. Height-adjustable UK sit-stand desks typically range from <strong>65 cm to 125 cm</strong> to support users from 5&apos;0&quot; to 6&apos;4&quot; with knees and elbows at 90 degrees.
          </div>

          {/* Complete 10-Point Height Matrix First for Instant Snippet Visibility */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-black text-white mb-2">
              2026 Sitting &amp; Standing Desk Height Chart (Inches &amp; Centimeters)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mb-5 font-light">
              Assumes flat indoor footwear (+0.5&quot; / 1.3 cm) and relaxed 90-degree elbow alignment. Add mat height if standing on a thick anti-fatigue pad.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono border border-white/10 rounded-xl overflow-hidden">
                <thead className="bg-[#121624] text-amber-400 uppercase">
                  <tr>
                    <th className="p-3 border-b border-white/10">Height (ft/in)</th>
                    <th className="p-3 border-b border-white/10">Height (cm)</th>
                    <th className="p-3 border-b border-white/10">Chair Pan</th>
                    <th className="p-3 border-b border-white/10">Sitting Desk</th>
                    <th className="p-3 border-b border-white/10">Standing Desk</th>
                    <th className="p-3 border-b border-white/10">Eye Datum (+Desk)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/05 text-slate-300 bg-[#07090f]">
                  {HEIGHT_CHART_ROWS.map((row) => (
                    <tr key={row.ft}>
                      <td className="p-3 font-bold text-white">{row.ft}</td>
                      <td className="p-3 text-slate-400">{row.cm}</td>
                      <td className="p-3">{row.chair}</td>
                      <td className="p-3 text-amber-400 font-bold">{row.sit}</td>
                      <td className="p-3 text-emerald-400 font-bold">{row.stand}</td>
                      <td className="p-3 text-cyan-400">{row.screen}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <DeskHeightCalculatorWidget />

          {/* UK HSE Display Screen Equipment (DSE) Workstation Standards */}
          <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-black text-white flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <span>UK HSE Display Screen Equipment (DSE) Posture Checklist</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-light">
              Since standard UK/EU fixed desks measure 720–740 mm (28.3–29.1 inches), HSE guidelines anchor chair height to elbow level first and adjust screen elevation and foot support to match:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-300">
              <div className="p-4 rounded-xl bg-[#07090f] border border-white/10 flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Forearms &amp; Keyboard</strong>
                  Position keyboard just below elbow height so forearms stay parallel or angled gently downward with straight wrists.
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#07090f] border border-white/10 flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">2–3 cm Knee Clearance</strong>
                  Leave a two-finger gap behind knees, keep thighs roughly horizontal, and use a footrest if feet lift off the floor.
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#07090f] border border-white/10 flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Arm&apos;s Length Monitor (500–700 mm)</strong>
                  Align the top edge of the active screen roughly level with your horizontal eye gaze directly ahead of your torso.
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#07090f] border border-white/10 flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Laptop Riser Rule</strong>
                  For sustained laptop work, pair an external keyboard and mouse with a fixed stand so your neck never drops downward.
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Calculator className="h-4 w-4 text-amber-400" />
                <span>Related Ergonomic Calculators</span>
              </h2>
              <div className="flex flex-col gap-2 text-xs font-mono font-bold text-emerald-300">
                <Link href="/blog/standing-desk-height-with-walking-pad-setup-guide" className="text-amber-300 hover:underline inline-flex items-center gap-1">
                  <span>Standing Desk + Walking Pad Height Guide (+4–6&quot;)</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
                <Link href="/tools/steps-to-miles-calculator" className="text-emerald-300 hover:underline inline-flex items-center gap-1 font-bold">
                  <span>10,000 Steps to Miles &amp; Walking Pad Burn Calculator</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
                <Link href="/tools/ultrawide-vs-dual-monitor-calculator" className="hover:underline inline-flex items-center gap-1">
                  <span>34&quot; Ultrawide vs Dual 27&quot; Size Calculator</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
                <Link href="/tools/ergonomic-desk-height-calculator" className="hover:underline inline-flex items-center gap-1">
                  <span>Full Ergonomic Desk Height Calculator</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
                <Link href="/tools/chair-footrest-height-calculator" className="hover:underline inline-flex items-center gap-1">
                  <span>Desk Chair &amp; Footrest Lift Calculator</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
                <Link href="/tools/standing-desk-cable-slack-calculator" className="hover:underline inline-flex items-center gap-1">
                  <span>Standing Desk Cable Slack Calculator</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
                <Link href="/research/2026-ergonomic-desk-standards" className="text-amber-400 hover:underline inline-flex items-center gap-1">
                  <span>ISO 9241-5 Open Benchmark Dataset (CSV/JSON)</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6">
              <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-amber-400" />
                <span>Standing Desk Height FAQs</span>
              </h2>
              <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                {FAQS.map((f, i) => (
                  <div key={i}>
                    <div className="font-bold text-white mb-0.5">{f.q}</div>
                    <p className="text-slate-400">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
