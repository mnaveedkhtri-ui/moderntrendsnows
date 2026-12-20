import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import WattageCalculatorWidget from '../../../components/WattageCalculatorWidget';
import {
  Zap,
  ChevronRight,
  HelpCircle,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Calculator,
  Gauge,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/wattage-calculator';
const OG_IMAGE_URL = 'https://www.moderntrendsnow.store/tools/wattage-calculator-chart-2026.png';

export const metadata: Metadata = {
  title: 'Wattage Calculator: Volts & Amps to Watts, kWh Cost & Generator Sizing (2026)',
  description:
    'Free all-in-one wattage calculator for DC, AC single-phase, and 3-phase power. Convert volts and amps to watts (120V US/CA, 220V PH, 230V IE/NZ/UK/AU), estimate electricity cost per kWh, and size backup generators or solar batteries.',
  keywords: [
    'wattage calculator',
    'wattage amps calculator',
    'amp to wattage calculator',
    'wattage to amperage calculator',
    'generator wattage calculator',
    'solar panel wattage calculator',
    'calculate wattage from volts and amps',
    'household wattage calculator',
    'pc psu wattage calculator',
    'ac wattage calculator',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Wattage Calculator: Volts, Amps, Electricity Cost & Generator Load',
    description:
      'Calculate Watts, Amps, Volts, monthly kWh cost in USD/PHP/EUR/NZD/GBP, and backup generator or solar load in seconds.',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1600,
        height: 900,
        alt: 'Wattage calculator reference table comparing 120V US/CA, 220V Philippines, and 230V Ireland/New Zealand/UK power ratings',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All-in-One Wattage Calculator (2026)',
    description: 'Convert Volts & Amps to Watts, estimate kWh cost, and size generators or solar setups.',
    images: [OG_IMAGE_URL],
  },
};

const VOLTAGE_CHART = [
  { amps: '5 A', v120: '600 W', v220: '1,100 W', v230: '1,150 W', example: 'LED lighting, fans, laptops, monitors' },
  { amps: '10 A', v120: '1,200 W', v220: '2,200 W', v230: '2,300 W', example: 'Gaming PC, toaster, small microwave' },
  { amps: '15 A', v120: '1,800 W', v220: '3,300 W', v230: '3,450 W', example: 'Space heater, 1.5HP AC, kettle' },
  { amps: '20 A', v120: '2,400 W', v220: '4,400 W', v230: '4,600 W', example: 'Kitchen outlet circuit, workshop tools' },
  { amps: '30 A', v120: '3,600 W', v220: '6,600 W', v230: '6,900 W', example: 'Water heater, dryer, RV hookup' },
];

const FORMULAS = [
  {
    name: 'DC Power (Solar / 12V / Batteries)',
    formula: 'Watts = Volts x Amps',
    note: 'Used for solar panels, car batteries, USB-C chargers, and LED strips (Power Factor is always 1.0).',
  },
  {
    name: 'AC Single-Phase (Homes & Offices)',
    formula: 'Watts = Volts x Amps x Power Factor',
    note: 'Resistive heaters have PF near 1.0. Motors, refrigerators, and PC PSUs typically range from 0.75 to 0.98.',
  },
  {
    name: 'AC Three-Phase (Line-to-Line)',
    formula: 'Watts = 1.732 x Volts x Amps x Power Factor',
    note: 'Common for commercial HVAC, EV chargers, and industrial machinery.',
  },
  {
    name: 'Electricity Usage (kWh)',
    formula: 'kWh = (Watts x Hours) / 1,000',
    note: 'Multiply kWh by your utility rate (USD, PHP, EUR, NZD, GBP, CAD, or AUD) to find real running cost.',
  },
];

const FAQS = [
  {
    q: 'How do I calculate wattage from volts and amps?',
    a: 'For DC circuits (like 12V solar or USB), multiply Volts by Amps (W = V x A). For standard AC home appliances, multiply Volts by Amps by Power Factor (typically 0.85 to 1.0). For example, 10 A on a 230V Ireland or New Zealand outlet draws about 2,300 W for resistive loads.',
  },
  {
    q: 'How many watts can a 15-amp or 20-amp breaker handle safely?',
    a: 'Under continuous load rules (80% guideline), a 120V 15A US/Canada circuit safely runs up to 1,440 W continuous (1,800 W peak), and a 20A circuit handles 1,920 W continuous. On 220V Philippines or 230V Ireland/New Zealand/UK circuits, a 15A breaker supports roughly 2,640 W to 2,760 W continuous.',
  },
  {
    q: 'What is the difference between running watts and starting (surge) watts?',
    a: 'Running watts are the steady power an appliance draws while operating. Motor-driven devices like refrigerators, air conditioners, and pumps draw 2x to 3x more power for 1 to 2 seconds during startup. Always size a backup generator to handle peak surge watts plus a 25% buffer.',
  },
  {
    q: 'How do I calculate how much electricity my gaming PC or AC costs per month?',
    a: 'Open the Electricity Cost (kWh) tab above, choose your region and currency (USD, PHP, EUR, NZD, GBP, CAD, or AUD), select your appliance preset, and adjust hours used per day. The tool outputs daily, monthly, and yearly kWh and running cost instantly.',
  },
  {
    q: 'What is Power Factor (PF) and when does it matter?',
    a: 'Power Factor measures how efficiently a device converts apparent power (VA) into useful real power (Watts). Pure heating elements like water heaters and kettles have PF = 1.0. Inductive loads such as AC compressors, fans, and older power supplies have PF between 0.70 and 0.95.',
  },
  {
    q: 'How many solar panels do I need for my backup load?',
    a: 'Switch to the Generator & Solar Load tab, add your appliances and backup hours, and review the Solar / Battery card. The estimate assumes 4 peak sun hours per day and accounts for 85% inverter and battery efficiency.',
  },
  {
    q: 'Does a 1000W PC power supply always draw 1000W from the wall?',
    a: 'No. A 1000W PSU rating is its maximum safe DC output capacity. A gaming PC browsing the web often pulls only 60W to 100W from the wall, and 350W to 550W while gaming.',
  },
  {
    q: 'How do I convert watts back to amps?',
    a: 'Select Amps under What to Calculate in the top tab. For DC power, Amps = Watts / Volts. For AC single-phase, Amps = Watts / (Volts x Power Factor).',
  },
];

export default function WattageCalculatorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'All-in-One Wattage Calculator (Volts, Amps, kWh Cost & Generator Sizing)',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'Any (Web Browser)',
        url: PAGE_URL,
        image: OG_IMAGE_URL,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description:
          'Convert volts and amps to watts across DC, AC single-phase, and 3-phase circuits, calculate monthly electricity cost in USD/PHP/EUR/NZD/GBP/CAD/AUD, and size generators or solar battery banks.',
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
          { '@type': 'ListItem', position: 3, name: 'Wattage Calculator', item: PAGE_URL },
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
          <span className="text-emerald-300">Wattage Calculator</span>
        </nav>

        {/* Hero */}
        <header className="mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <Zap className="h-3.5 w-3.5" />
            Tool #18 · Power, Cost &amp; Load Suite
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
            <span className="text-emerald-300">Wattage Calculator</span>: Volts, Amps, kWh Cost &amp; Generator Sizing
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl font-light">
            Instantly convert <strong className="text-white font-semibold">Volts and Amps to Watts</strong> for DC, AC single-phase, and 3-phase power, estimate <strong className="text-white font-semibold">monthly electricity cost (USD, PHP, EUR, NZD, GBP, CAD, AUD)</strong>, and size backup generators or solar batteries.
          </p>
        </header>

        {/* Interactive Widget */}
        <section aria-label="Interactive Wattage Calculator" className="mb-14">
          <WattageCalculatorWidget />
        </section>

        {/* Regional Voltage Chart */}
        <section className="mb-14 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold mb-1">
              <Gauge className="h-4 w-4" />
              Global Voltage Reference
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Amps to Watts Chart: 120V (US/CA) vs 220V (PH) vs 230V (IE/NZ/UK/AU)
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0e17]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-white/[0.04] text-slate-300 font-mono uppercase text-[11px]">
                <tr>
                  <th className="px-4 py-3.5">Current (Amps)</th>
                  <th className="px-4 py-3.5">120V (US / CA)</th>
                  <th className="px-4 py-3.5">220V (Philippines)</th>
                  <th className="px-4 py-3.5">230V (IE / NZ / UK / AU)</th>
                  <th className="px-4 py-3.5">Typical Devices</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {VOLTAGE_CHART.map((row) => (
                  <tr key={row.amps} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5 font-mono font-bold text-emerald-300">{row.amps}</td>
                    <td className="px-4 py-3.5 font-mono text-white">{row.v120}</td>
                    <td className="px-4 py-3.5 font-mono text-sky-300">{row.v220}</td>
                    <td className="px-4 py-3.5 font-mono text-amber-300">{row.v230}</td>
                    <td className="px-4 py-3.5">{row.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Formulas */}
        <section className="mb-14 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-300 font-bold mb-1">
              <Calculator className="h-4 w-4" />
              Electrical Engineering Formulas
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              How Wattage Is Calculated (DC, AC Single-Phase &amp; 3-Phase)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FORMULAS.map((f) => (
              <article key={f.name} className="rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-2">
                <h3 className="font-bold text-white text-base">{f.name}</h3>
                <div className="font-mono text-sm font-bold text-emerald-300 bg-white/[0.03] border border-white/10 rounded-xl px-3 py-2 inline-block">
                  {f.formula}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{f.note}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Safety Note */}
        <section className="mb-14 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] p-5 sm:p-6 flex items-start gap-4">
          <ShieldCheck className="h-6 w-6 text-emerald-300 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white">80% Continuous Circuit Safety Rule</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Avoid running any wall circuit or power strip at 100% of its breaker rating for more than 3 hours continuously. Leave at least 20% headroom on breakers, extension leads, and backup generators to prevent overheating.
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
            Related Power, PC &amp; Workspace Calculators
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/blog/how-to-calculate-wattage-from-volts-amps-and-appliance-chart-guide"
              className="group rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.04] p-5 hover:border-emerald-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Field Guide #23</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                How to Calculate Wattage From Volts &amp; Amps + Appliance Chart
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Read complete formula &amp; surge guide <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/lumens-to-watts-calculator"
              className="group rounded-2xl border border-amber-400/25 bg-amber-500/[0.04] p-5 hover:border-amber-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Lighting Converter</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                Lumens to Watts Calculator (LED &amp; Halogen)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Convert brightness to power <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/bottleneck-calculator"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-emerald-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Tool #15</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                CPU &amp; GPU Bottleneck Calculator (1080p-4K)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Check PC build balance <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/vram-calculator"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-sky-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Tool #14</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-sky-300 transition">
                VRAM Calculator (AI LLM &amp; 4K Gaming)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Plan GPU memory &amp; specs <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
