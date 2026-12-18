import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import InvisibleCharWidget from '../../../components/InvisibleCharWidget';
import {
  Sparkles,
  ChevronRight,
  HelpCircle,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Gamepad2,
  Code2,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/invisible-character';
const OG_IMAGE_URL = 'https://www.moderntrendsnow.store/tools/invisible-character-unicode-chart-2026.png';

export const metadata: Metadata = {
  title: 'Invisible Character Copy Paste: Blank Text Generator & AI Detector (2026)',
  description:
    'Copy and paste invisible Unicode characters (U+3164, U+2800, U+200B) in one click for Discord, Fortnite, Roblox, WhatsApp, and Instagram, plus inspect and strip hidden ChatGPT/AI characters.',
  keywords: [
    'invisible character',
    'invisible character copy paste',
    'invisible character games',
    'invisible space character',
    'invisible character detector',
    'invisible character viewer',
    'invisible character roblox',
    'invisible character fortnite',
    'ai invisible character remover',
    'discord invisible character',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Invisible Character Copy Paste & Hidden AI Text Detector',
    description:
      'One-click blank text generator for Discord, Fortnite, Roblox, and Instagram bios, plus a live Unicode detector to strip hidden zero-width characters.',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1600,
        height: 900,
        alt: 'Invisible Character Unicode compatibility chart for U+3164, U+2800, U+200B, and U+FEFF',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Invisible Character Copy Paste & AI Detector (2026)',
    description: 'Copy blank text for games and social apps or reveal and remove hidden Unicode characters.',
    images: [OG_IMAGE_URL],
  },
};

const UNICODE_TABLE = [
  {
    code: 'U+3164',
    name: 'Hangul Filler',
    html: '&#12644;',
    alt: 'Alt + 3164 (Hex)',
    useCase: 'Discord blank names, Fortnite, Roblox, Steam, WhatsApp empty messages',
  },
  {
    code: 'U+2800',
    name: 'Braille Pattern Blank',
    html: '&#10240;',
    alt: 'Alt + 10240',
    useCase: 'Instagram bio line breaks, TikTok spacing, centered social captions',
  },
  {
    code: 'U+200B',
    name: 'Zero-Width Space',
    html: '&#8203;',
    alt: 'Zero-width',
    useCase: 'Invisible word-break markers, code testing, X/Twitter spacing',
  },
  {
    code: 'U+200C',
    name: 'Zero-Width Non-Joiner',
    html: '&#8204;',
    alt: 'ZWNJ',
    useCase: 'Prevent auto-linking URLs, Telegram & Discord nickname tricks',
  },
  {
    code: 'U+00A0',
    name: 'Non-Breaking Space',
    html: '&nbsp;',
    alt: 'Alt + 0160 / 255',
    useCase: 'Keep two words together in HTML, Google Docs, Word, and Slack',
  },
  {
    code: 'U+FEFF',
    name: 'Byte Order Mark (BOM)',
    html: '&#65279;',
    alt: 'Zero-width',
    useCase: 'Common hidden artifact inside AI outputs and UTF-8 CSV exports',
  },
];

const PLATFORM_GUIDES = [
  {
    title: 'Discord Invisible Name & Blank Messages',
    detail: 'Copy U+3164 (Hangul Filler) or U+200C above and paste it into your Discord display name or chat box. Normal spacebar presses get trimmed automatically, whereas Hangul Filler is treated as a valid character.',
  },
  {
    title: 'Fortnite & Epic Games Blank Display Name',
    detail: 'Epic Games blocks standard spaces and U+200B in display names. Use U+3164 (Hangul Filler) once or twice, and test it in our Live Clipboard Box before saving your Epic account name.',
  },
  {
    title: 'Roblox & Minecraft Invisible Text',
    detail: 'Roblox chat and display filters vary by region, so try U+3164 first and U+2800 (Braille Blank) as fallback. In Minecraft signs and books, U+200B creates clean hidden spacing without dots.',
  },
  {
    title: 'Instagram & TikTok Bio Line Breaks',
    detail: 'Instagram strips empty lines typed with Enter. Paste one U+2800 (Braille Pattern Blank) on each empty line to lock clean vertical spacing between bio lines.',
  },
  {
    title: 'WhatsApp & Telegram Empty Messages',
    detail: 'Normally the Send button stays hidden if you only type spaces. Paste 1x or 5x U+3164 Hangul Filler and Send appears immediately for clean blank messages.',
  },
  {
    title: 'Stripping Hidden ChatGPT & AI Characters',
    detail: 'Text copied from AI assistants, PDFs, or rich editors often hides Narrow No-Break Spaces (U+202F) or Zero-Width Spaces (U+200B) that break code or CMS slugs. Switch to our AI Detector tab to highlight and remove them.',
  },
];

const FAQS = [
  {
    q: 'What is an invisible character and why does it work when Spacebar fails?',
    a: 'Apps like Discord, WhatsApp, and Fortnite automatically strip standard ASCII spaces (U+0020). An invisible character such as Hangul Filler (U+3164) or Braille Blank (U+2800) is classified as a letter or symbol in Unicode, so apps render it as blank space without trimming it.',
  },
  {
    q: 'Which invisible character is best for Fortnite, Roblox, and Discord?',
    a: 'U+3164 (Hangul Filler) has the highest compatibility across Discord, Fortnite, Roblox, Steam, and WhatsApp. If a platform blocks U+3164, try U+2800 (Braille Pattern Blank) or U+200C (Zero-Width Non-Joiner).',
  },
  {
    q: 'How do I copy and paste an invisible character on iPhone or Android?',
    a: 'Simply tap the Copy U+3164 button on this page. It copies the blank character directly to your mobile clipboard, ready to paste into WhatsApp, Instagram, Roblox, or Discord.',
  },
  {
    q: 'How do I detect and remove hidden invisible characters from ChatGPT or AI text?',
    a: 'Click the AI / ChatGPT Hidden Character Detector & Remover tab at the top of the tool, paste your text, and every invisible codepoint (such as U+200B, U+202F, or U+FEFF) is highlighted immediately. Click Strip Hidden Chars or Copy Clean Text to export sanitized text.',
  },
  {
    q: 'Does an invisible character show up as a box or question mark on some devices?',
    a: 'Modern Windows 11, macOS, iOS, and Android fonts render U+3164, U+2800, and U+200B cleanly as blank space. Very old embedded fonts in legacy games may display a faint dotted box for U+3164, in which case U+200B or U+00A0 works cleanly.',
  },
  {
    q: 'Can I type an invisible character using a Windows Alt code?',
    a: 'Yes. Hold Alt and type 0160 or 255 on your numeric keypad for a Non-Breaking Space (U+00A0), or hold Alt and type 10240 in apps that support decimal Unicode input for Braille Blank (U+2800). Browser copy-paste is faster on laptops without a numpad.',
  },
  {
    q: 'Why do spreadsheets or code editors break when invisible characters are pasted?',
    a: 'Hidden Zero-Width Spaces (U+200B) and Byte Order Marks (U+FEFF) look identical to normal text but break exact string matching, Excel VLOOKUPs, CSV headers, and URL slugs. Running suspicious text through our Detector tab catches them in one second.',
  },
  {
    q: 'Is using an invisible character safe for gaming accounts?',
    a: 'Standard Unicode whitespace characters do not modify game files. However, some competitive tournaments or strict servers require readable display names, so check individual server rules before changing your primary handle.',
  },
];

export default function InvisibleCharacterPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Invisible Character Copy Paste & Hidden AI Text Detector',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (Web Browser)',
        url: PAGE_URL,
        image: OG_IMAGE_URL,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description:
          'Copy and paste invisible Unicode characters (U+3164, U+2800, U+200B) for games and social apps, and detect or remove hidden zero-width characters from AI or PDF text.',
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
          { '@type': 'ListItem', position: 3, name: 'Invisible Character', item: PAGE_URL },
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
          <span className="text-emerald-300">Invisible Character</span>
        </nav>

        {/* Hero */}
        <header className="mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <Sparkles className="h-3.5 w-3.5" />
            Tool #17 · Unicode Generator &amp; Detector
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
            <span className="text-emerald-300">Invisible Character</span> Copy Paste &amp; Hidden Text Detector
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl font-light">
            Copy verified <strong className="text-white font-semibold">blank text characters (U+3164, U+2800, U+200B)</strong> in one click for Discord, Fortnite, Roblox, WhatsApp, and Instagram, or switch to our <strong className="text-white font-semibold">AI Hidden Character Detector</strong> to reveal and strip invisible Unicode artifacts.
          </p>
        </header>

        {/* Interactive Widget */}
        <section aria-label="Invisible Character Generator and Detector" className="mb-14">
          <InvisibleCharWidget />
        </section>

        {/* Unicode Reference Table */}
        <section className="mb-14 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold mb-1">
              <Code2 className="h-4 w-4" />
              Unicode Reference Matrix
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              All Invisible Unicode Characters, HTML Entities &amp; Alt Codes
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0e17]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-white/[0.04] text-slate-300 font-mono uppercase text-[11px]">
                <tr>
                  <th className="px-4 py-3.5">Codepoint</th>
                  <th className="px-4 py-3.5">Unicode Name</th>
                  <th className="px-4 py-3.5">HTML Entity</th>
                  <th className="px-4 py-3.5">Alt / Input</th>
                  <th className="px-4 py-3.5">Best Use Case</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {UNICODE_TABLE.map((row) => (
                  <tr key={row.code} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5 font-mono font-bold text-emerald-300 whitespace-nowrap">{row.code}</td>
                    <td className="px-4 py-3.5 font-semibold text-white whitespace-nowrap">{row.name}</td>
                    <td className="px-4 py-3.5 font-mono text-amber-300 whitespace-nowrap">{row.html}</td>
                    <td className="px-4 py-3.5 font-mono text-slate-400 whitespace-nowrap">{row.alt}</td>
                    <td className="px-4 py-3.5">{row.useCase}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Platform Guide */}
        <section className="mb-14 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-300 font-bold mb-1">
              <Gamepad2 className="h-4 w-4" />
              Platform Compatibility
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Where &amp; How to Use Invisible Characters (Games, Social &amp; AI)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PLATFORM_GUIDES.map((g) => (
              <article key={g.title} className="rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-2">
                <h3 className="font-bold text-white text-base">{g.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{g.detail}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Privacy Note */}
        <section className="mb-14 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] p-5 sm:p-6 flex items-start gap-4">
          <ShieldCheck className="h-6 w-6 text-emerald-300 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white">100% Client-Side Privacy for Text Inspection</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every character copy, repeat count, and hidden Unicode scan runs locally inside your browser memory. Nothing you paste into the AI Detector or Test Box is ever uploaded or logged on any server.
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
            Related Gaming &amp; Utility Tools
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/blog/invisible-character-discord-fortnite-roblox-ai-guide"
              className="group rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.04] p-5 hover:border-emerald-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Field Guide #22</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                Invisible Character Guide: Discord, Fortnite, Roblox &amp; AI Cleanup
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Read platform rules &amp; codepoints <ArrowRight className="h-3.5 w-3.5" />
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
              href="/tools/speaker-test"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-emerald-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Tool #16</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                Online Speaker Test &amp; Stereo Polarity Tester
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Check L/R audio &amp; bass <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/average-typing-speed-test"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-sky-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Typing Utility</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-sky-300 transition">
                Average Typing Speed &amp; WPM Test
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Measure WPM &amp; accuracy <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
