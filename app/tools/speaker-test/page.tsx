import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import SpeakerTestWidget from '../../../components/SpeakerTestWidget';
import {
  Volume2,
  ChevronRight,
  HelpCircle,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Wrench,
  Activity,
} from 'lucide-react';

const PAGE_URL = 'https://www.moderntrendsnow.store/tools/speaker-test';
const OG_IMAGE_URL = 'https://www.moderntrendsnow.store/tools/speaker-test-frequency-chart-2026.png';

export const metadata: Metadata = {
  title: 'Speaker Test Online: Free Left & Right Stereo, Bass & Polarity Tester',
  description:
    'Run an instant online speaker test with real-time Web Audio tones. Check left and right speaker channels, polarity and phase wiring, 20Hz-20kHz bass sweeps, and blown-speaker rattle with zero downloads.',
  keywords: [
    'speaker test',
    'speaker tester',
    'left right speaker test',
    'sound test left right speaker',
    'speaker test left right',
    'online speaker test',
    'speaker polarity tester',
    'speaker phase test',
    'speaker bass test',
    'test my speaker',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Speaker Test Online: Left & Right Stereo, Bass & Polarity Tester',
    description:
      'Instant browser speaker tester for left/right channel separation, in-phase vs out-of-phase polarity, subwoofer bass sweeps, and pink/white noise.',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1600,
        height: 900,
        alt: 'Online Speaker Test frequency bands, left-right stereo panning, and phase polarity guide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Speaker Test (Left/Right, Bass & Polarity)',
    description: 'Check left/right channels, speaker phase polarity, and 20Hz-20kHz sweeps directly in your browser.',
    images: [OG_IMAGE_URL],
  },
};

const FREQUENCY_BANDS = [
  {
    band: '20 Hz - 60 Hz',
    name: 'Sub-Bass & Subwoofer Roll-Off',
    whatToHear: 'Deep physical rumble without port chuffing or flapping.',
    faultSign: 'Clicking, air whistling, or total silence on small bookshelf speakers.',
  },
  {
    band: '60 Hz - 120 Hz',
    name: 'Mid-Bass & Enclosure Rattle Check',
    whatToHear: 'Tight punchy kick-drum thump. Use 60 Hz to spot AC ground hum.',
    faultSign: 'Buzzing screws, vibrating desk items, or a torn woofer surround.',
  },
  {
    band: '250 Hz - 500 Hz',
    name: 'Lower Midrange & Warmth',
    whatToHear: 'Full-bodied acoustic tone without boxy resonance.',
    faultSign: 'Hollow sound during our Polarity Test means one speaker is wired out of phase.',
  },
  {
    band: '1,000 Hz',
    name: 'Reference Calibration Tone',
    whatToHear: 'Clean, steady pitch equal in both Left and Right channels.',
    faultSign: 'Scratching or raspy distortion points to a rubbing or blown voice coil.',
  },
  {
    band: '2,000 Hz - 6,000 Hz',
    name: 'Vocal Presence & Crossover Zone',
    whatToHear: 'Clear articulation where woofer hands off to the tweeter.',
    faultSign: 'Sudden volume dip or harsh honk indicates crossover or driver mismatch.',
  },
  {
    band: '8,000 Hz - 20,000 Hz',
    name: 'Tweeter Air & High-Frequency Limit',
    whatToHear: 'Crisp high shimmer up to 14-18 kHz depending on age and speaker.',
    faultSign: 'Muffled dullness above 8 kHz often means a blown or disconnected tweeter.',
  },
];

const TROUBLESHOOTING_STEPS = [
  {
    title: 'No Sound on Windows 11 / 10',
    fix: 'Click the speaker icon in the taskbar, verify the active output device matches your speakers or DAC, and ensure Volume Mixer is not muted for your browser tab. Disable Mono Audio under Settings > Accessibility > Audio so Left/Right panning works properly.',
  },
  {
    title: 'No Sound on macOS',
    fix: 'Open System Settings > Sound > Output and confirm your speakers or headphones are selected. Check Audio MIDI Setup to ensure the L/R balance slider is centered and neither channel is muted.',
  },
  {
    title: 'No Sound on iPhone or Android',
    fix: 'Turn off Silent/Mute switch or raise Media Volume (separate from Ringer volume). Disconnect forgotten Bluetooth headphones or earbuds from Settings > Bluetooth before re-running the test.',
  },
  {
    title: 'Left & Right Channels Are Swapped',
    fix: 'First check if your headphones are worn backwards (L/R markings). For powered bookshelf speakers, swap the RCA (red/white) cable or speaker wire between the Left and Right terminals.',
  },
  {
    title: 'Crackling or Buzzing at 80-100 Hz',
    fix: 'Lower volume to 40% and run the 100 Hz preset. If the buzz stops when you press lightly on the speaker cabinet or desk, it is mechanical vibration. If crackling comes from inside the cone at low volume, test the voice coil with a multimeter.',
  },
  {
    title: 'Weak Bass & Hollow Center Sound',
    fix: 'Switch to the Polarity & Phase tab above. If Out-of-Phase sounds fuller than In-Phase, one of your speaker cables has positive (+) and negative (-) reversed. Flip the red and black leads on one speaker only.',
  },
];

const FAQS = [
  {
    q: 'How does this online speaker test work without downloading files?',
    a: 'This tool uses your browser built-in Web Audio API to synthesize real-time stereo chimes, spoken channel cues, correlated pink noise for phase testing, and sample-accurate sine waves from 20 Hz to 20,000 Hz directly on your device with zero external downloads.',
  },
  {
    q: 'Why do both speakers play when I click Left Only or Right Only?',
    a: 'If both speakers play during a Left-only test, your computer or phone likely has Mono Audio enabled in accessibility settings, or your speaker cable is a mono TRS/TS plug or loose 3.5mm jack that is shorting the left and right rings together.',
  },
  {
    q: 'How do I check speaker polarity and phase?',
    a: 'Open the Polarity & Phase tab and click Play In-Phase Test. Correctly wired speakers lock the sound tightly in the exact center between the speakers with solid bass. If the sound feels wide, unfocused, and thin compared to Out-of-Phase, swap the positive and negative wires on one speaker.',
  },
  {
    q: 'What frequency is best to test for a blown speaker or rattle?',
    a: 'Run the 60 Hz or 100 Hz preset at moderate volume, or start the 20 Hz to 250 Hz Subwoofer Sweep. A damaged voice coil or torn surround usually buzzes or clicks cleanly on pure sine waves between 50 Hz and 150 Hz.',
  },
  {
    q: 'Can I use this speaker tester for headphones, earbuds, and Bluetooth speakers?',
    a: 'Yes. The Left/Right channel check, stereo balance slider, frequency sweep, and pink/white noise generators work on wired headphones, AirPods, Bluetooth speakers, soundbars, laptop speakers, and studio monitors.',
  },
  {
    q: 'What is the difference between Pink Noise and White Noise for speaker testing?',
    a: 'White noise has equal energy at every frequency (Hertz), so it sounds bright and hissy and is great for testing tweeters. Pink noise drops 3 dB per octave so each octave carries equal perceived energy, making it the studio standard for matching Left/Right speaker volume and tonal balance.',
  },
  {
    q: 'Why is 15,000 Hz or 18,000 Hz silent to me?',
    a: 'High-frequency hearing naturally rolls off with age (presbycusis), and many laptop or phone speakers drop sharply above 14-16 kHz. Lower your volume before testing high frequencies so you do not fatigue your ears or stress tweeters.',
  },
  {
    q: 'How do I confirm if a silent speaker is physically dead or just a software issue?',
    a: 'First test the speaker on a second device (like a phone). If it stays silent or raspy, unplug it and measure DC resistance across the terminals with a digital multimeter using our step-by-step multimeter speaker test guide.',
  },
];

export default function SpeakerTestPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Online Speaker Test & Stereo Polarity Tester',
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Any (Web Browser)',
        url: PAGE_URL,
        image: OG_IMAGE_URL,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description:
          'Free browser-based speaker tester for left/right stereo separation, speaker polarity and phase verification, 20Hz-20kHz bass sweeps, and blown-speaker diagnostics.',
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
          { '@type': 'ListItem', position: 3, name: 'Speaker Test', item: PAGE_URL },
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
          <span className="text-emerald-300">Speaker Test</span>
        </nav>

        {/* Hero */}
        <header className="mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            <Volume2 className="h-3.5 w-3.5" />
            Tool #16 · Studio Audio Diagnostic
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
            Online <span className="text-emerald-300">Speaker Test</span> &amp; Stereo Polarity Tester
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl font-light">
            Verify <strong className="text-white font-semibold">left and right speaker channels</strong>, check <strong className="text-white font-semibold">in-phase vs out-of-phase polarity</strong>, sweep <strong className="text-white font-semibold">20 Hz to 20,000 Hz bass &amp; treble</strong>, and spot blown drivers directly in your browser.
          </p>
        </header>

        {/* Interactive Web Audio Studio Widget */}
        <section aria-label="Interactive Speaker Tester" className="mb-14">
          <SpeakerTestWidget />
        </section>

        {/* Frequency Reference Chart & Table */}
        <section className="mb-14 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold mb-1">
                <Activity className="h-4 w-4" />
                Acoustic Diagnostic Reference
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                What Each Frequency Band Reveals About Your Speakers
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-400">20 Hz - 20 kHz Guide</span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0e17]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-white/[0.04] text-slate-300 font-mono uppercase text-[11px]">
                <tr>
                  <th className="px-4 py-3.5">Frequency Band</th>
                  <th className="px-4 py-3.5">Audio Zone</th>
                  <th className="px-4 py-3.5">Healthy Output</th>
                  <th className="px-4 py-3.5">Warning Sign</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {FREQUENCY_BANDS.map((row) => (
                  <tr key={row.band} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5 font-mono font-bold text-emerald-300 whitespace-nowrap">{row.band}</td>
                    <td className="px-4 py-3.5 font-semibold text-white">{row.name}</td>
                    <td className="px-4 py-3.5">{row.whatToHear}</td>
                    <td className="px-4 py-3.5 text-amber-200/90">{row.faultSign}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Troubleshooting Guide */}
        <section className="mb-14 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-300 font-bold mb-1">
              <Wrench className="h-4 w-4" />
              Instant Fixes
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              How to Fix Common Speaker &amp; Stereo Issues
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TROUBLESHOOTING_STEPS.map((item) => (
              <article key={item.title} className="rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-2">
                <h3 className="font-bold text-white text-base">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.fix}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Hearing & Hardware Safety Note */}
        <section className="mb-14 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] p-5 sm:p-6 flex items-start gap-4">
          <ShieldCheck className="h-6 w-6 text-emerald-300 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white">Safe Testing Guidelines for Headphones &amp; Tweeters</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Always start with the master volume slider at 35% to 45% before running pure sine waves or high-frequency sweeps above 8,000 Hz. Continuous square or sawtooth waves at maximum volume can overheat delicate tweeters and fatigue your ears.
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
            Related Hardware Diagnostics &amp; Guides
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/blog/how-to-test-speaker-with-multimeter-and-blown-voice-coil-guide"
              className="group rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.04] p-5 hover:border-emerald-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">Field Guide #21</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                How to Test a Speaker With a Multimeter (Ohms, Polarity &amp; Blown Coil)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Read multimeter &amp; battery pop guide <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/blog/how-to-fix-mouse-double-clicking-guide"
              className="group rounded-2xl border border-amber-400/25 bg-amber-500/[0.04] p-5 hover:border-amber-400/60 transition"
            >
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">Field Guide #20</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-amber-300 transition">
                How to Fix Mouse Double Clicking (Switch &amp; Debounce Guide)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Diagnose peripheral switch wear <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/cps-test"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-emerald-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Tool #12</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-emerald-300 transition">
                CPS Test (Mouse, Right Click &amp; Spacebar)
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Test click speed &amp; switch bounce <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
            <Link
              href="/tools/fps-calculator"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-sky-400/50 transition"
            >
              <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Tool #13</div>
              <div className="font-bold text-white text-sm sm:text-base mb-1 group-hover:text-sky-300 transition">
                PC FPS Calculator &amp; Monitor Hz Matcher
              </div>
              <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                Check gaming performance <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
