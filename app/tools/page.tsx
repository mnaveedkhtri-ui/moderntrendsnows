import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Ruler, Monitor, Keyboard, Cable, Armchair, Footprints, Lightbulb, Crosshair, MousePointerClick, Cpu, HardDrive, Volume2, Sparkles, Zap, Timer, QrCode, Type, Printer, BookOpen, BookMarked, ArrowRight, ChevronRight, Calculator } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Ergonomic Desk & Walking Pad Calculators (2026)',
  description:
    'Free ISO 9241-5 desk height calculator, CPU & GPU bottleneck calculator, VRAM calculator (AI LLM & gaming), PC FPS calculator, CPS test (mouse, spacebar, right click & keyboard), eDPI mouse sensitivity & cm/360 converter, lumens to watts converter, average typing speed WPM test, 10,000 steps to miles converter, standing desk height chart, chair footrest lift, monitor PPI, and cable slack tools.',
  alternates: {
    canonical: 'https://www.moderntrendsnow.store/tools',
  },
  openGraph: {
    title: 'Workspace Engineering Calculators | Modern Trends Now',
    description:
      'Interactive ISO 9241-5 ergonomic desk height, monitor PPI distance, keyboard clearance, and cable slack calculators.',
    url: 'https://www.moderntrendsnow.store/tools',
    type: 'website',
  },
};

const TOOLS = [
  {
    slug: '/tools/ultrawide-vs-dual-monitor-calculator',
    badge: 'New 2026 Tool',
    title: '34" Ultrawide vs Dual 27" Monitor Size Calculator',
    desc: 'Compare horizontal screen span, pixel area (+49%), Retina PPI, 24" desk depth fit, and steel reinforcement clamp limits side-by-side.',
    icon: Monitor,
    guideLink: '/blog/dual-monitor-desk-shelf-vs-monitor-arm-setup-blueprint',
    guideLabel: 'Read Monitor Shelf vs Arm Blueprint',
  },
  {
    slug: '/tools/ergonomic-desk-height-calculator',
    badge: 'ISO 9241-5 Geometry',
    title: 'Ergonomic Desk Height & Eye-Level Calculator',
    desc: 'Compute exact sitting desk height, standing desk elevation, chair seat height, footrest gap, and monitor riser clearance for your stature.',
    icon: Ruler,
    guideLink: '/blog/ergonomic-desk-height-calculator-workspace-architecture-guide',
    guideLabel: 'Read Ergonomic Desk Architecture Guide',
  },
  {
    slug: '/tools/monitor-viewing-distance-calculator',
    badge: 'Optics & Structural Load',
    title: 'Monitor Viewing Distance, PPI & Desk Load Calculator',
    desc: 'Find ideal Retina sharpness distance (24", 27", 32", 34" UW, 49" SUW) and verify if C-clamp monitor arms risk crushing your desktop core.',
    icon: Monitor,
    guideLink: '/blog/dual-monitor-desk-shelf-vs-monitor-arm-setup-blueprint',
    guideLabel: 'Read Monitor Shelf vs Arm Blueprint',
  },
  {
    slug: '/tools/desk-mat-keyboard-fit-calculator',
    badge: 'Spatial Footprint',
    title: 'Desk Width, Keyboard & XXL Desk Mat Fit Planner',
    desc: 'Model horizontal clearance across 40"-72" desks combining 60%/75%/Full keyboards, mouse sweep, studio speakers, and vertical laptop docks.',
    icon: Keyboard,
    guideLink: '/blog/leather-vs-suede-desk-mat-material-comparison-guide',
    guideLabel: 'Read Desk Mat Material Guide',
  },
  {
    slug: '/tools/standing-desk-cable-slack-calculator',
    badge: 'Sit-Stand Cord Math',
    title: 'Dynamic Standing Desk Cable Slack Calculator',
    desc: 'Calculate exact power cord travel length and articulated magnetic spine vertebrae needed so cables never snag at full 48" elevation.',
    icon: Cable,
    guideLink: '/blog/under-desk-cable-management-steel-tray-vs-mesh-raceway-guide',
    guideLabel: 'Read Under-Desk Steel Tray Guide',
  },
  {
    slug: '/tools/chair-footrest-height-calculator',
    badge: 'Popliteal & Lumbar Fit',
    title: 'Ergonomic Office Chair & Footrest Height Calculator',
    desc: 'Compute natural popliteal seat height, fixed 29" desk chair lift, exact footrest thickness, and built-in retractable vs under-desk footrest verdicts.',
    icon: Armchair,
    guideLink: '/blog/office-chair-with-footrest-ergonomic-guide',
    guideLabel: 'Read Office Chair with Footrest Guide',
  },
  {
    slug: '/tools/standing-desk-height-chart',
    badge: 'Sit-Stand & UK HSE DSE',
    title: 'Standing Desk Height Chart & Sit-Stand Calculator',
    desc: 'Full 5ft 0in to 6ft 4in sitting vs standing desk height chart in inches & cm plus UK HSE DSE workstation ergonomics compliance checklist.',
    icon: Ruler,
    guideLink: '/research/2026-ergonomic-desk-standards',
    guideLabel: 'Inspect 2026 Open Ergonomics Dataset',
  },
  {
    slug: '/tools/steps-to-miles-calculator',
    badge: '10,000 Steps & Walking Pad',
    title: 'Steps to Miles, Walking Time & Calorie Calculator',
    desc: 'Convert 10,000 steps to exact miles, km, walking duration, and MET calories burned by height, stride length, body weight, and walking pad speed.',
    icon: Footprints,
    guideLink: '/blog/standing-desk-height-with-walking-pad-setup-guide',
    guideLabel: 'Read Walking Pad + Desk Setup Guide',
  },
  {
    slug: '/tools/average-typing-speed-test',
    badge: 'WPM & Switch Benchmark',
    title: 'Average Typing Speed Chart & Live WPM Test',
    desc: 'Compare your Net WPM and accuracy against the 40 WPM global average, 55–70 WPM office benchmark, and 75+ WPM coder speed in a live 15s/30s/60s test.',
    icon: Keyboard,
    guideLink: '/blog/mechanical-keyboard-switch-types-acoustic-dampening-thock-guide',
    guideLabel: 'Read Mechanical Switch & Thock Guide',
  },
  {
    slug: '/tools/lumens-to-watts-calculator',
    badge: 'LED Power & Desk Lux',
    title: 'Lumens to Watts Converter & Bulb Chart',
    desc: 'Convert brightness in lumens (450, 800, 1000, 1600 lm) into LED, CFL, halogen, and old incandescent wattage plus desk lighting lux.',
    icon: Lightbulb,
    guideLink: '/blog/monitor-light-bar-vs-desk-lamp-eye-strain-optical-guide',
    guideLabel: 'Read ScreenBar vs Desk Lamp Optics Guide',
  },
  {
    slug: '/tools/edpi-calculator',
    badge: 'Mouse eDPI & cm/360 Sweep',
    title: 'eDPI Calculator & Mouse cm/360 Desk Converter',
    desc: 'Compute true effective DPI (eDPI), physical cm/360 turn distance, cross-game sensitivity parity, and clear desk mat sweep width for Valorant, CS2, Overwatch 2, Apex, and Fortnite.',
    icon: Crosshair,
    guideLink: '/blog/how-to-clean-desk-mat-and-mousepad-guide',
    guideLabel: 'Read How to Clean a Desk Mat & Mousepad Guide',
  },
  {
    slug: '/tools/cps-test',
    badge: 'Mouse & Spacebar CPS',
    title: 'CPS Test: Spacebar, Right Click & Keyboard Speed',
    desc: 'Measure real clicks per second (1s, 5s, 10s, 30s, 60s) across Left Click, Right Click, Spacebar CPS, and Any Key modes with anti-repeat guard, live burst curve, and consistency telemetry.',
    icon: MousePointerClick,
    guideLink: '/blog/good-cps-score-benchmarks-mouse-vs-spacebar-guide',
    guideLabel: 'Read Good CPS Score Benchmarks Guide',
  },
  {
    slug: '/tools/fps-calculator',
    badge: 'PC & Laptop FPS Ranges',
    title: 'PC FPS Calculator & Monitor Hz Matcher',
    desc: 'Estimate honest Low, Average, and 1% Low FPS ranges for Valorant, CS2, Fortnite, Rust, Apex, and Cyberpunk 2077 across 1080p, 1440p, and 4K with CPU/GPU bottleneck verdicts.',
    icon: Cpu,
    guideLink: '/blog/cable-management-box-vs-under-desk-tray-guide',
    guideLabel: 'Read Cable Box vs Under-Desk Tray Guide',
  },
  {
    slug: '/tools/vram-calculator',
    badge: 'Local AI + Gaming VRAM',
    title: 'VRAM Calculator & Windows 11 GPU Checker',
    desc: 'Calculate exact GPU memory needed for DeepSeek R1 14B, Llama, Qwen, and 4K gaming, compare RTX 5090, 5080, 5070, and 4090 specs, and detect your browser GPU.',
    icon: HardDrive,
    guideLink: '/blog/pc-cable-management-guide',
    guideLabel: 'Read PC Cable Management Guide',
  },
  {
    slug: '/tools/bottleneck-calculator',
    badge: 'CPU + GPU Balance',
    title: 'CPU & GPU Bottleneck Calculator (1080p-4K)',
    desc: 'Test Ryzen 5600X, 9600X, 9800X3D, RTX 5090, 5070, and RX 9070 XT pairings with honest under-10% guidance and practical upgrade advice.',
    icon: Cpu,
    guideLink: '/blog/pc-cable-management-guide',
    guideLabel: 'Read PC Cable Management Guide',
  },
  {
    slug: '/tools/speaker-test',
    badge: 'Left/Right + Polarity + Hz',
    title: 'Online Speaker Test & Stereo Polarity Tester',
    desc: 'Test left and right speaker channels, check in-phase vs out-of-phase wiring, sweep 20 Hz to 20,000 Hz bass and treble, and run a 4-point blown speaker health check.',
    icon: Volume2,
    guideLink: '/blog/how-to-test-speaker-with-multimeter-and-blown-voice-coil-guide',
    guideLabel: 'Read Multimeter Speaker Test Guide',
  },
  {
    slug: '/tools/invisible-character',
    badge: 'Blank Copy + AI Detector',
    title: 'Invisible Character Copy Paste & AI Remover',
    desc: 'Copy blank Unicode text (U+3164, U+2800, U+200B) for Discord, Fortnite, Roblox, and Instagram bios, plus detect and strip hidden ChatGPT/AI characters.',
    icon: Sparkles,
    guideLink: '/blog/invisible-character-discord-fortnite-roblox-ai-guide',
    guideLabel: 'Read Invisible Character Games & AI Guide',
  },
  {
    slug: '/tools/wattage-calculator',
    badge: 'Volts/Amps + kWh + Generator',
    title: 'Wattage Calculator (DC, AC, Cost & Load Sizing)',
    desc: 'Convert volts and amps to watts (120V US/CA, 220V PH, 230V IE/NZ/UK/AU), calculate monthly kWh cost in 7 currencies, and size generators or solar batteries.',
    icon: Zap,
    guideLink: '/blog/how-to-calculate-wattage-from-volts-amps-and-appliance-chart-guide',
    guideLabel: 'Read Wattage Formula & Appliance Chart Guide',
  },
  {
    slug: '/tools/reaction-time-test',
    badge: 'Visual + F1 + Sound + Color',
    title: 'Reaction Time Test (4-Mode Reflex Studio)',
    desc: 'Measure millisecond reflexes across Human Benchmark Visual (Mouse/Spacebar), F1 5-Lights-Out, Auditory Sound Beep, and Color Choice modes with Ruler Drop converter.',
    icon: Timer,
    guideLink: '/blog/ruler-drop-reaction-time-test-chart-and-human-benchmark-guide',
    guideLabel: 'Read Ruler Drop & Human Benchmark Chart',
  },
  {
    slug: '/tools/qr-code-generator',
    badge: 'Static + WhatsApp + WiFi + Logo',
    title: 'Free Static QR Code Generator (No Expiration)',
    desc: 'Create permanent static QR codes for URLs, WhatsApp wa.me links, WiFi auto-join cards, and vCards with center logo overlay and PNG/SVG export.',
    icon: QrCode,
    guideLink: '/tools/invisible-character',
    guideLabel: 'Try Invisible Character Copy & AI Detector',
  },
  {
    slug: '/tools/discord-font-generator',
    badge: 'Unicode + Markdown + UTF-16',
    title: 'Discord Font Generator & Markdown Builder',
    desc: 'Copy Gothic, Freaky cursive, Bubble, Small Caps, Bold, Italic, and Glitch fonts with a live dark-mode profile preview, 32-char UTF-16 meter, and Markdown builder.',
    icon: Type,
    guideLink: '/blog/discord-fonts-text-formatting-markdown-unicode-guide',
    guideLabel: 'Read Discord Fonts & Markdown Guide',
  },
  {
    slug: '/tools/print-test-page',
    badge: 'CMYK + B&W + Nozzle Purge',
    title: 'Print Test Page (Color, Grayscale & Eco)',
    desc: 'Print free diagnostic test sheets directly from your browser: Full Color CMYK, B&W grayscale, Eco low-ink check, Alignment grid, and single-color Cyan/Magenta/Yellow/Black purge pages.',
    icon: Printer,
    guideLink: '/tools/qr-code-generator',
    guideLabel: 'Create Printable Static QR Codes',
  },
  {
    slug: '/tools/reading-speed-test',
    badge: 'Effective WPM + Quiz + RSVP',
    title: 'Reading Speed Test & RSVP Trainer',
    desc: 'Measure true reading speed with timed passages, 3-question comprehension quiz, custom text mode, books-per-year estimator, and built-in 200 to 700 WPM RSVP word flasher.',
    icon: BookOpen,
    guideLink: '/tools/average-typing-speed-test',
    guideLabel: 'Compare Your Typing Speed (WPM)',
  },
  {
    slug: '/tools/citation-generator',
    badge: 'IEEE + AMA + Chicago + BibTeX',
    title: 'Free Citation Generator (Zero Login)',
    desc: 'Create accurate IEEE, AMA 11th, Chicago 17th, APA 7th, and MLA 9th citations for websites, journals, books, and videos with saved bibliography lists and .txt / .bib export.',
    icon: BookMarked,
    guideLink: '/tools/reading-speed-test',
    guideLabel: 'Try Reading Speed Test & RSVP Trainer',
  },
  {
    slug: '/tools/italics-cursive-text-generator',
    badge: 'New 2026 Text Tool',
    title: 'Italics & Cursive Text Generator (Copy & Paste)',
    desc: 'Convert plain text into 10 clean Unicode italics, bold italics, cursive script, gothic calligraphy, outline, and monospace styles with live Instagram, LinkedIn, and email preview.',
    icon: Type,
    guideLink: '/tools/discord-font-generator',
    guideLabel: 'Open Discord Font Generator',
  },
  {
    slug: '/tools/glitch-tiny-text-generator',
    badge: 'New 2027 Text Tool',
    title: 'Glitch & Tiny Text Generator (Zalgo & Small Caps)',
    desc: 'Generate cursed zalgo glitch text with safe intensity controls (1-10), up/mid/down toggles, UTF-16 Discord counter, plus small caps, tiny superscript, subscript, and upside down text.',
    icon: Sparkles,
    guideLink: '/blog/zalgo-glitch-vs-tiny-text-unicode-guide',
    guideLabel: 'Read Zalgo Glitch vs Tiny Text Guide',
  },
  {
    slug: '/tools/binary-translator',
    badge: 'New 2027 Dev Tool',
    title: 'Binary Translator & ASCII Decoder (Text <-> Binary)',
    desc: 'Auto-detect Text to Binary and Binary to ASCII/UTF-8 decoder with simultaneous Hex, Decimal, and Octal outputs plus an interactive 8-bit weight inspector.',
    icon: Calculator,
    guideLink: '/blog/how-to-read-and-convert-binary-code-ascii-guide',
    guideLabel: 'Read Binary & ASCII Decoding Guide',
  },
];

export default function ToolsHubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#07090e] text-slate-100 selection:bg-amber-400 selection:text-black">
      <Navbar />

      <main className="flex-1">
        <div className="border-b border-white/10 bg-[#05070d]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5">
            <nav className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Link href="/" className="hover:text-white transition">Home</Link>
              <ChevronRight className="h-3 w-3 text-slate-600" />
              <span className="text-amber-400 font-bold">Engineering Calculators</span>
            </nav>
          </div>
        </div>

        <section className="py-12 sm:py-16 border-b border-white/10 bg-[#06080f]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-mono font-bold text-amber-300 mb-4">
              <Calculator className="h-3.5 w-3.5 text-amber-400" />
              <span>Free Interactive Workspace Tools // 2026 Edition</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight max-w-3xl mb-4">
              Desk Architecture &amp; Ergonomic Calculators
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-light">
              Stop guessing desk heights, monitor distances, and desk mat clearances. Model your exact workstation measurements before ordering hardware.
            </p>
          </div>
        </section>

        <section className="py-14 bg-[#07090e]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <div
                    key={tool.slug}
                    className="rounded-2xl border border-white/10 bg-[#0c0f18] p-6 sm:p-7 flex flex-col justify-between text-left hover:border-amber-400/40 transition shadow-xl"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-amber-300">
                          {tool.badge}
                        </span>
                      </div>

                      <h2 className="text-xl font-black text-white mb-2.5">
                        {tool.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light mb-6">
                        {tool.desc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={tool.slug}
                        className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs font-mono inline-flex items-center gap-1.5 transition"
                      >
                        <span>Open Calculator</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>

                      <Link
                        href={tool.guideLink}
                        className="text-[11px] font-mono text-slate-400 hover:text-amber-300 underline"
                      >
                        {tool.guideLabel}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
