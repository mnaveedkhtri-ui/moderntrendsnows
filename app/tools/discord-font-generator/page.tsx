import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import DiscordFontWidget from '../../../components/DiscordFontWidget';
import {
  Type,
  ChevronRight,
  HelpCircle,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/discord-font-generator';
const OG_IMAGE_URL = 'https://www.moderntrendsnow.store/tools/discord-font-generator-og-2026.jpg';

export const metadata: Metadata = {
  title: 'Discord Font Generator: Gothic, Freaky, Bubble & Markdown (2026)',
  description:
    'Free copy-paste Discord font generator with live dark-mode profile preview, 32-character UTF-16 byte meter, screen-reader safety badges, and a built-in Discord Markdown builder. Supports Gothic, Freaky cursive, Bubble, Small Caps, Bold, Italic, Numbers, and Glitch styles.',
  keywords: [
    'discord fonts',
    'discord font generator',
    'fonts for discord',
    'freaky font generator',
    'gothic font generator',
    'bubble alphabet fonts',
    'small font generator',
    'italic font generator',
    'number fonts',
    'discord text formatting',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Discord Font Generator: Gothic, Freaky, Bubble & Markdown Builder',
    description:
      'Preview custom Unicode fonts inside a live Discord dark-mode card with real 32-char UTF-16 limits and native Markdown shortcuts.',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1600,
        height: 900,
        alt: 'Discord Font Generator with live dark-mode preview and UTF-16 character limit meter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Discord Font Generator & Markdown Builder (2026)',
    description:
      'Copy-paste Gothic, Freaky, Bubble, Small Caps, and Bold/Italic fonts with live Discord profile preview.',
    images: [OG_IMAGE_URL],
  },
};

const QUICK_RULES = [
  {
    title: 'Display Names vs. @usernames',
    detail:
      'Unicode fonts work in Display Names, server nicknames, About Me bios, and channel names. Unique @usernames only permit lowercase a-z, 0-9, periods, and underscores.',
  },
  {
    title: 'The 32-Character UTF-16 Trap',
    detail:
      'Discord caps display names at 32 characters. Most fancy fonts sit in Mathematical Unicode blocks that count as 2 UTF-16 code units per letter, so 16 bold letters can max out your limit.',
  },
  {
    title: 'Screen-Reader Accessibility',
    detail:
      'Screen readers read mathematical Unicode letters by their technical names (for example, "Mathematical Sans-Serif Bold Capital M"). Stick to native Markdown in chat and clean plain text in public server nicknames.',
  },
  {
    title: 'Search & @Mention Parity',
    detail:
      'Searching "admin" inside Discord will not match a stylized nickname using Unicode symbols. Always use plain characters or native Markdown when searchability matters.',
  },
];

const FAQS = [
  {
    q: 'How do Discord font generators work without installing fonts?',
    a: 'They map standard ASCII letters to look-alike Unicode symbols (such as Mathematical Bold, Fraktur/Gothic, Script, and Enclosed Alphanumerics). Because these are real text characters rather than font files, you can copy and paste them directly into Discord, Instagram, Roblox, and TikTok.',
  },
  {
    q: 'Why does my fancy Discord display name get cut off before 32 letters?',
    a: 'Many stylized Unicode glyphs use UTF-16 surrogate pairs, meaning one visible letter counts as two code units behind the scenes. Our live preview meter tracks both UTF-16 units and visible glyphs so you know before pasting.',
  },
  {
    q: 'Should I use Unicode fonts or Markdown inside Discord chat messages?',
    a: 'Always prefer Discord Markdown (**bold**, *italic*, __underline__, -# subtext, ||spoiler||) inside chat messages. Markdown stays searchable, renders identically across Windows/Mac/iOS/Android, and works properly with screen readers.',
  },
  {
    q: 'Which Unicode font style is safest for Discord mobile and auto-mod bots?',
    a: 'Small Caps, Circled/Bubble, and Fullwidth styles use single UTF-16 codepoints with minimal clipping risk. Heavy Zalgo and combining-mark glitch styles frequently get stripped or flagged by server moderation bots.',
  },
  {
    q: 'Can I make a completely blank Discord display name too?',
    a: 'Yes. Standard spaces get trimmed by Discord, so use our Invisible Character Copy Paste tool to grab a U+3164 (Hangul Filler) or U+200C character that passes Discord validation.',
  },
];

export default function DiscordFontGeneratorPage() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Discord Font Generator & Markdown Builder',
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
      'Interactive Unicode font generator and native Markdown builder for Discord display names, bios, and server channels with live dark-mode preview and UTF-16 byte meter.',
    featureList: [
      '30+ Gothic, Freaky, Cursive, Bubble, Small Caps, Number, Glitch, and Frame styles',
      'Live Discord dark-mode Display Name and About Me preview',
      'Real-time 32-character UTF-16 code unit limit meter',
      'Built-in Discord Markdown builder (**bold**, *italic*, -# subtext, ||spoiler||)',
      'Local starred favorites and one-click clipboard copy',
    ],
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
      { '@type': 'ListItem', position: 3, name: 'Discord Font Generator', item: PAGE_URL },
    ],
  };

  return (
    <div className="min-h-screen bg-[#05070c] text-slate-200 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono text-slate-400 mb-6">
          <Link href="/" className="hover:text-amber-300 transition">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/tools" className="hover:text-amber-300 transition">Tools</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-emerald-300">Discord Font Generator</span>
        </nav>

        {/* Hero */}
        <header className="mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <Type className="h-3.5 w-3.5" />
            Tool #21 • Free Browser Utility
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
            Discord Font Generator: Gothic, Freaky, Bubble &amp; Markdown Builder
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Convert any text into copy-paste Unicode fonts for Discord display names, server channels, and bios, or switch to the native Markdown builder for searchable chat formatting. Includes a live dark-mode preview card, UTF-16 32-character meter, and screen-reader safety badges.
          </p>
        </header>

        {/* Interactive Widget */}
        <section className="mb-14">
          <DiscordFontWidget />
        </section>

        {/* Rules & Technical Insights */}
        <section className="mb-14 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 font-bold mb-1">
              <AlertTriangle className="h-4 w-4" />
              Compatibility &amp; Limits
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              4 Rules Most Discord Font Generators Never Tell You
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {QUICK_RULES.map((rule) => (
              <article key={rule.title} className="rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-2">
                <h3 className="font-bold text-white text-base">{rule.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{rule.detail}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Privacy Note */}
        <section className="mb-14 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] p-5 sm:p-6 flex items-start gap-4">
          <ShieldCheck className="h-6 w-6 text-emerald-300 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white">100% Client-Side Conversion &amp; Local Favorites</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every Unicode mapping and starred favorite stays inside your own browser memory (`localStorage`). Zero text you enter is sent to or stored on any external server.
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
            Complete Discord &amp; Text Styling Cluster
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/blog/discord-fonts-text-formatting-markdown-unicode-guide"
              className="group rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.04] p-5 hover:border-emerald-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Field Guide #26</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                Discord Fonts &amp; Text Formatting Guide (Markdown + Unicode 2026)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Read full cheat sheet <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/invisible-character"
              className="group rounded-2xl border border-sky-400/25 bg-sky-500/[0.04] p-5 hover:border-sky-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-sky-300 mb-1">Tool #17</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-sky-300 transition">
                Invisible Character Copy Paste (Blank Discord Names)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Copy U+3164 blank text <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/qr-code-generator"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-amber-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Tool #20</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                Static QR Code Generator (No Expiration)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Share server invites <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/average-typing-speed-test"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-emerald-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Typing Tool</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                Average Typing Speed &amp; WPM Test
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Benchmark your WPM <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
