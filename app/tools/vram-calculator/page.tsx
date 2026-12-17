import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import VramCalculatorWidget from '../../../components/VramCalculatorWidget';
import {
  HardDrive,
  ChevronRight,
  HelpCircle,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Monitor,
  CheckCircle2,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/vram-calculator';
const CHART_URL = 'https://www.moderntrendsnow.store/tools/vram-calculator-benchmarks-2026.png';

export const metadata: Metadata = {
  title: 'VRAM Calculator: AI LLM & Gaming GPU Memory + How to Check VRAM (2026)',
  description:
    'Calculate exact GPU VRAM needed for DeepSeek R1 14B, Llama, Qwen, and 1080p/1440p/4K gaming. Includes RTX 5090, 5080, 5070, and 4090 VRAM specs plus how to check VRAM on Windows 11.',
  keywords: [
    'vram calculator',
    'how to check vram',
    'how much vram do i have',
    '5070 vram',
    '4090 vram',
    'rtx 5090 vram',
    '5070 ti vram',
    'deepseek r1 14b quantized vram requirement',
    'vram vs ram',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'VRAM Calculator (Local AI + Gaming) & GPU Specs (2026)',
    description:
      'Size GPU memory for quantized LLMs (Q4, Q8, FP16) and 4K ray-traced gaming, compare RTX 5070 vs 4090 vs 5090 VRAM, and check how much VRAM your PC has.',
    images: [
      {
        url: CHART_URL,
        width: 1600,
        height: 900,
        alt: '2026 VRAM requirements chart comparing DeepSeek R1 14B, Llama 8B, Qwen 32B, and 4K gaming against modern GPUs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VRAM Calculator: Local AI & Gaming GPU Memory (2026)',
    description: 'Estimate model weights + KV cache + Windows overhead, compare 5070/4090/5090 VRAM, and check your PC VRAM in 10 seconds.',
    images: [CHART_URL],
  },
};

const GPU_SPECS = [
  { gpu: 'NVIDIA RTX 5090', vram: '32 GB GDDR7', bus: '512-bit', aiSweetSpot: '32B Q4/Q6 + long context', gaming: '4K Max + Path Tracing' },
  { gpu: 'NVIDIA RTX 5080', vram: '16 GB GDDR7', bus: '256-bit', aiSweetSpot: '14B Q4-Q8 / 24B Q4', gaming: '4K High / 1440p Ultra' },
  { gpu: 'NVIDIA RTX 5070 Ti', vram: '16 GB GDDR7', bus: '256-bit', aiSweetSpot: '14B Q4-Q8 / 24B Q4', gaming: '1440p Ultra / 4K High' },
  { gpu: 'NVIDIA RTX 5070', vram: '12 GB GDDR7', bus: '192-bit', aiSweetSpot: '8B Q8 / 14B Q4 (4K-8K ctx)', gaming: '1440p High / 1080p Max' },
  { gpu: 'NVIDIA RTX 4090', vram: '24 GB GDDR6X', bus: '384-bit', aiSweetSpot: '32B Q4 / 14B FP16 tight', gaming: '4K Ultra + RT' },
  { gpu: 'NVIDIA RTX 4080 / Super', vram: '16 GB GDDR6X', bus: '256-bit', aiSweetSpot: '14B Q4-Q8', gaming: '1440p Ultra / 4K High' },
  { gpu: 'NVIDIA RTX 3080 (10/12 GB)', vram: '10 or 12 GB GDDR6X', bus: '320/384-bit', aiSweetSpot: '8B Q4-Q6 / 14B Q4 (12GB)', gaming: '1440p Med-High' },
  { gpu: 'NVIDIA RTX 4060', vram: '8 GB GDDR6', bus: '128-bit', aiSweetSpot: '7B-8B Q4', gaming: '1080p High (DLSS)' },
];

const FAQS = [
  {
    q: 'How do I check how much VRAM I have on Windows 11?',
    a: 'Press Ctrl + Shift + Esc to open Task Manager, click the Performance tab, and select your GPU to view Dedicated GPU memory at the bottom. You can also press Win + R, type dxdiag, and check Display Memory (VRAM) under the Display tab.',
  },
  {
    q: 'How much VRAM does DeepSeek R1 14B quantized need?',
    a: 'At Q4_K_M (4-bit quantization), DeepSeek R1 14B weights take roughly 8.5 to 9 GB. Adding an 8K context window KV cache and 1.5 GB for Windows desktop overhead brings total VRAM to about 11.5 to 12 GB, meaning it fits tightly on a 12 GB RTX 5070 and comfortably on a 16 GB RTX 5070 Ti or 5080.',
  },
  {
    q: 'How much VRAM do RTX 5070, 5070 Ti, 5080, and 5090 have?',
    a: 'The RTX 5070 ships with 12 GB GDDR7, the RTX 5070 Ti and RTX 5080 both ship with 16 GB GDDR7, and the flagship RTX 5090 jumps to 32 GB GDDR7. The RTX 4090 sits between them at 24 GB GDDR6X.',
  },
  {
    q: 'What is the difference between VRAM and system RAM?',
    a: 'System RAM feeds your CPU and operating system, while VRAM is ultra-fast memory soldered right beside your GPU chip for textures, frame buffers, and AI model weights. If an AI model or 4K game overflows VRAM into regular system RAM, speed drops sharply.',
  },
  {
    q: 'Is 12 GB VRAM enough for 1440p and 4K gaming in 2026?',
    a: '12 GB is plenty for 1080p and 1440p High in nearly all games. At 4K Ultra with Ray Tracing and Frame Generation enabled, demanding titles often push past 12 GB into 14 to 16 GB territory.',
  },
];

export default function VramCalculatorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'VRAM Calculator: AI LLM & Gaming GPU Memory Estimator',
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
          'Calculate VRAM requirements for quantized local LLMs (DeepSeek R1 14B, Llama 8B, Qwen 32B) and 1080p/1440p/4K gaming, compare RTX 5090, 5080, 5070, and 4090 specs, and learn how to check VRAM on Windows 11.',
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
          { '@type': 'ListItem', position: 3, name: 'VRAM Calculator', item: PAGE_URL },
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
          <span className="text-emerald-300">VRAM Calculator</span>
        </nav>

        {/* Hero */}
        <header className="mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <HardDrive className="h-3.5 w-3.5" />
            Tool #14 · Local AI + Gaming Memory
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
            <span className="text-emerald-300">VRAM Calculator</span>: AI Models, Gaming &amp; How to Check VRAM
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl font-light">
            Find out exactly how much GPU memory you need for <strong className="text-white font-semibold">DeepSeek R1 14B, Llama, and Qwen</strong> or <strong className="text-white font-semibold">1080p, 1440p, and 4K gaming</strong>. Compare RTX 5070, 5080, 4090, and 5090 specs and check how much VRAM your PC currently has.
          </p>
        </header>

        {/* Interactive Widget */}
        <section id="vram-widget" aria-label="Interactive VRAM Calculator" className="mb-14">
          <VramCalculatorWidget />
        </section>

        {/* Direct Answer Box */}
        <section className="mb-12 rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.05] p-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold mb-2">
            <ShieldCheck className="h-4 w-4" />
            Direct Answer: How Much VRAM Do You Need in 2026?
          </div>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            For 1080p gaming and 8B quantized AI models, <strong className="text-white">8 to 12 GB VRAM</strong> is enough. For 1440p Ultra gaming or running <strong className="text-white">DeepSeek R1 14B (Q4)</strong> smoothly with a longer context window, <strong className="text-white">12 to 16 GB</strong> is the sweet spot. For 32B local coding models and maxed-out 4K Path Tracing, step up to <strong className="text-white">24 GB (RTX 4090) or 32 GB (RTX 5090)</strong>.
          </p>
        </section>

        {/* How to Check VRAM on Windows 11 */}
        <section id="how-to-check-vram" className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <Monitor className="h-5 w-5 text-sky-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">How to Check Your VRAM on Windows 11 (3 Fast Ways)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-2">
              <div className="text-xs font-mono uppercase text-emerald-300 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" /> 1. Task Manager (Fastest)
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Press <strong className="text-white">Ctrl + Shift + Esc</strong>, open <strong className="text-white">Performance</strong>, and click <strong className="text-white">GPU</strong>. Look at <strong className="text-white">Dedicated GPU memory</strong> at the bottom to see both active usage and total GB.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-2">
              <div className="text-xs font-mono uppercase text-amber-300 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" /> 2. DirectX (`dxdiag`)
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Press <strong className="text-white">Win + R</strong>, type <strong className="text-white">dxdiag</strong>, and press Enter. Open the <strong className="text-white">Display</strong> tab and read <strong className="text-white">Display Memory (VRAM)</strong> in megabytes (12288 MB = 12 GB).
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-2">
              <div className="text-xs font-mono uppercase text-sky-300 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" /> 3. Windows Settings
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Open <strong className="text-white">Settings &gt; System &gt; Display &gt; Advanced display</strong>, click <strong className="text-white">Display adapter properties</strong>, and read <strong className="text-white">Dedicated Video Memory</strong>.
              </p>
            </div>
          </div>
        </section>

        {/* GPU Specs Table & Chart */}
        <section id="gpu-vram-table" className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">RTX 5090, 5080, 5070 &amp; 4090 VRAM Comparison</h2>
          <p className="text-sm text-slate-400 mb-5 leading-relaxed">
            Compare physical VRAM capacity, memory bus width, and practical AI + gaming ceilings across current graphics cards.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0e17] mb-6">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-mono">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.04] text-amber-300 uppercase text-[11px]">
                  <th className="p-4">Graphics Card</th>
                  <th className="p-4">VRAM Size &amp; Type</th>
                  <th className="p-4">Bus</th>
                  <th className="p-4">Local AI Sweet Spot</th>
                  <th className="p-4">Gaming Sweet Spot</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {GPU_SPECS.map((row) => (
                  <tr key={row.gpu} className="hover:bg-white/[0.02] transition">
                    <td className="p-4 font-sans font-semibold text-white">{row.gpu}</td>
                    <td className="p-4 text-emerald-300">{row.vram}</td>
                    <td className="p-4 text-slate-400">{row.bus}</td>
                    <td className="p-4 font-sans text-slate-200">{row.aiSweetSpot}</td>
                    <td className="p-4 font-sans text-amber-200">{row.gaming}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <figure className="rounded-2xl overflow-hidden border border-white/10 bg-[#0b0e17]">
            <img
              src="/tools/vram-calculator-benchmarks-2026.png"
              alt="2026 VRAM requirements chart comparing DeepSeek R1 14B, Llama 8B, Qwen 32B, and 4K gaming against modern GPUs"
              width={1600}
              height={900}
              className="w-full h-auto block"
              loading="lazy"
            />
            <figcaption className="px-4 py-3 text-xs font-mono text-slate-400 border-t border-white/10">
              VRAM footprint breakdown including model weights, 8K context KV cache, and 1.5 GB Windows desktop memory reserve.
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
            Related PC Build &amp; Performance Tools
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
                Estimate 1080p, 1440p &amp; 4K FPS <ArrowRight className="h-3.5 w-3.5" />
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
                Check CPU vs GPU balance <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/blog/pc-cable-management-guide"
              className="group rounded-2xl border border-amber-400/25 bg-amber-500/[0.04] p-5 hover:border-amber-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Field Guide #19</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                PC Cable Management Guide (Inside Case + Behind Desk)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Clean 12VHPWR &amp; PSU routing <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/ultrawide-vs-dual-monitor-calculator"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-emerald-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Display Fit</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                34&quot; Ultrawide vs Dual 27&quot; Monitor Calculator
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Check desk depth &amp; pixel area <ArrowRight className="h-3.5 w-3.5" />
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
                Benchmark click speed <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
