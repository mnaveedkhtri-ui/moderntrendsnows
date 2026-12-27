import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import PrintTestPageWidget from '../../../components/PrintTestPageWidget';
import {
  Printer,
  ChevronRight,
  HelpCircle,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Wrench,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/print-test-page';
const OG_IMAGE_URL = 'https://www.moderntrendsnow.store/tools/print-test-page-og-2026.jpg';

export const metadata: Metadata = {
  title: 'Print Test Page: Color CMYK, Black & White & Nozzle Purge (Free)',
  description:
    'Print a free printer test page in one click: full color CMYK calibration, black and white grayscale, eco low-ink check, alignment grid, and single-color nozzle purge sheets (A4 & US Letter).',
  keywords: [
    'print test page',
    'test print',
    'printer test print',
    'test print page',
    'color printer test page',
    'black and white test page',
    'cmyk test page',
    'nozzle purge print page',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Free Print Test Page: Color CMYK, B&W, Alignment & Nozzle Purge',
    description:
      'Instant browser-based printer test sheets for US Letter and A4 with zero downloads, zero watermarks, and single-channel ink purge pages.',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1600,
        height: 900,
        alt: 'Free Printer Test Page with CMYK color bars, grayscale ramp, and nozzle check',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Print Test Page (Color CMYK, B&W & Eco Quick Test)',
    description: 'Diagnose clogged nozzles, streaks, low ink, and misaligned printheads in one click.',
    images: [OG_IMAGE_URL],
  },
};

const SYMPTOMS = [
  {
    symptom: 'White horizontal lines / banding across bars',
    cause: 'Partially clogged inkjet printhead nozzles',
    fix: 'Run your printer built-in Head Cleaning cycle once, then print the matching single-color Purge Sheet (Cyan, Magenta, Yellow, or Black).',
  },
  {
    symptom: 'One entire color is missing or looks washed out',
    cause: 'Empty cartridge, dry tank, or air bubble in ink tube',
    fix: 'Check ink tank level, remove protective vent tape on new cartridges, and print a single-channel purge sheet twice.',
  },
  {
    symptom: 'Text looks doubled, fuzzy, or stair-stepped',
    cause: 'Printhead misalignment or skewed paper feed',
    fix: 'Print the Alignment Grid sheet above and run the Printhead Alignment utility in Windows/macOS printer settings.',
  },
  {
    symptom: 'Colors print white/blank in Chrome or Edge',
    cause: '"Background graphics" option is turned off in print dialog',
    fix: 'Inside the browser Print dialog, click More settings and check Background graphics before hitting Print.',
  },
  {
    symptom: 'Edges or borders are cropped on one side',
    cause: 'Wrong paper size selected (A4 vs US Letter)',
    fix: 'Match our toggle above to the exact paper loaded inside your tray and set Scale to 100% (Actual Size).',
  },
];

const FAQS = [
  {
    q: 'How do I print a test page directly from my browser without downloading a PDF?',
    a: 'Select your preferred sheet (Full Color CMYK, Black & White, Eco Low-Ink, Alignment Grid, or Single-Color Purge), match US Letter or A4, and click the green Print Test Page button. Our print CSS hides the site menu and footer automatically.',
  },
  {
    q: 'Why did my color test page print without solid color blocks?',
    a: 'Modern browsers disable CSS background colors by default to save ink. Open More settings inside your Print dialog and turn ON "Background graphics" (Chrome/Edge) or "Print backgrounds" (Firefox).',
  },
  {
    q: 'Which test page uses the least amount of ink?',
    a: 'Select the Eco Low-Ink mode. It prints thin color indicator bars and a small connection block using less than 1% ink or toner, making it ideal for quick Wi-Fi or USB checks.',
  },
  {
    q: 'How do single-color nozzle purge sheets unclog a printer?',
    a: 'If only Cyan or Yellow shows streaks, printing a solid full-color sheet wastes the other three inks. Printing the matching single-color purge sheet forces liquid ink strictly through the blocked nozzle bank to clear minor dried clogs.',
  },
  {
    q: 'Does this test page work on HP, Epson, Canon, Brother, and laser printers?',
    a: 'Yes. Standard browser printing works with every USB, Wi-Fi, and AirPrint inkjet or laser printer from HP, Epson, Canon, Brother, Samsung, and Xerox on Windows, macOS, ChromeOS, iOS, and Android.',
  },
];

export default function PrintTestPage() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Free Online Print Test Page (CMYK, B&W, Alignment & Nozzle Purge)',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    image: OG_IMAGE_URL,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description:
      'One-click browser printer diagnostic tool featuring 8 printable test sheets: Full Color CMYK, Black & White grayscale, Eco low-ink check, Alignment grid, and individual Cyan/Magenta/Yellow/Black purge sheets.',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.moderntrendsnow.store' },
      { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.moderntrendsnow.store/tools' },
      { '@type': 'ListItem', position: 3, name: 'Print Test Page', item: PAGE_URL },
    ],
  };

  return (
    <div className="min-h-screen bg-[#05070c] text-slate-200 flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <nav aria-label="Breadcrumb" className="no-print flex items-center gap-1.5 text-xs font-mono text-slate-400 mb-6">
          <Link href="/" className="hover:text-amber-300 transition">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/tools" className="hover:text-amber-300 transition">Tools</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-emerald-300">Print Test Page</span>
        </nav>

        <header className="no-print mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <Printer className="h-3.5 w-3.5" />
            Tool #22 • Zero Downloads • US Letter &amp; A4
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
            Print Test Page: Color CMYK, B&amp;W &amp; Single-Channel Nozzle Purge
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Run an instant printer diagnostic straight from your browser. Choose full CMYK color bars, grayscale sharpness, an Eco low-ink check, an alignment grid, or targeted single-color purge sheets to unclog HP, Epson, Canon, and Brother nozzles without wasting extra ink.
          </p>
        </header>

        <section className="mb-14">
          <PrintTestPageWidget />
        </section>

        {/* Diagnostic Table */}
        <section className="no-print mb-14 space-y-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 font-bold mb-1">
              <Wrench className="h-4 w-4" />
              Print Quality Troubleshooting
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              How to Read Your Printer Test Sheet Results
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0e17]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-xs font-mono uppercase text-amber-300">
                  <th className="p-4">What You See on Paper</th>
                  <th className="p-4">Likely Cause</th>
                  <th className="p-4">Recommended Fix</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {SYMPTOMS.map((row) => (
                  <tr key={row.symptom}>
                    <td className="p-4 font-semibold text-white">{row.symptom}</td>
                    <td className="p-4">{row.cause}</td>
                    <td className="p-4">{row.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Privacy Note */}
        <section className="no-print mb-14 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] p-5 sm:p-6 flex items-start gap-4">
          <ShieldCheck className="h-6 w-6 text-emerald-300 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white">100% Local Browser Printing (Zero Downloads)</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every test sheet renders locally inside your browser using clean print stylesheets. Nothing is downloaded, no driver software is required, and ads/navigation are automatically hidden on paper.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="no-print mb-14 space-y-6">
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

        {/* Related Home Office Tools */}
        <section className="no-print rounded-3xl border border-white/10 bg-[#0b0e17] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 font-bold mb-3">
            <BookOpen className="h-4 w-4" />
            Related Home Office &amp; Desk Tools
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/tools/qr-code-generator"
              className="group rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.04] p-5 hover:border-emerald-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Tool #20</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                Free Static QR Code Generator (Printable PNG/SVG)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Create printable QR labels <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/wattage-calculator"
              className="group rounded-2xl border border-amber-400/25 bg-amber-500/[0.04] p-5 hover:border-amber-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Tool #18</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                Wattage &amp; Electricity Cost Calculator
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Estimate office power draw <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
