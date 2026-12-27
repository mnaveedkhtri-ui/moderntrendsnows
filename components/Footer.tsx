import React from 'react';
import Link from 'next/link';
import Logo from './Logo';
import { ShieldCheck, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#06070a] pt-12 pb-24 lg:pb-12 text-xs text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Balanced 5-Column Studio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10 text-left">

          {/* Col 1: Brand & E-E-A-T Identity */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <Logo size="sm" showTagline={false} />
            <p className="text-xs text-slate-400 leading-relaxed font-light max-w-xs">
              An independent architectural studio and editorial archive curating top-tier workspace gadgets, optical luminaires, and ergonomic setup tools.
            </p>
            <div className="space-y-1.5 text-[11px] font-mono text-slate-500 pt-1">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <span>Latifabad, Hyderabad, Sindh, Pakistan</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <a href="mailto:moderntrendz98@gmail.com" className="hover:text-amber-300 transition">
                  moderntrendz98@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Curated Catalog */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-white uppercase text-[11px] font-mono tracking-wider mb-3.5">
              Collections
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/#catalog" className="hover:text-amber-400 transition">Workspace Essentials</Link></li>
              <li><Link href="/#catalog" className="hover:text-amber-400 transition">Ambient &amp; Smart Lighting</Link></li>
              <li><Link href="/#catalog" className="hover:text-amber-400 transition">Cozy Living &amp; Decor</Link></li>
              <li><Link href="/#catalog" className="hover:text-amber-400 transition">Tactile Desk Gadgets</Link></li>
              <li><Link href="/#setup-builder" className="hover:text-amber-300 transition text-amber-400 font-medium">Interactive Setup Studio</Link></li>
              <li><a href="https://www.pinterest.com/moderntrendsnowstore/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition">Pinterest Visual Boards</a></li>
            </ul>
          </div>

          {/* Col 3: Engineering Calculators */}
          <div className="lg:col-span-3">
            <h4 className="font-bold text-white uppercase text-[11px] font-mono tracking-wider mb-3.5">
              Desk Calculators
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/tools" className="hover:text-emerald-300 transition font-semibold text-emerald-400">All 23 Workspace Calculators &rarr;</Link></li>
              <li><Link href="/tools/reading-speed-test" className="hover:text-amber-400 transition">Reading Speed Test (WPM)</Link></li>
              <li><Link href="/tools/print-test-page" className="hover:text-amber-400 transition">Print Test Page (CMYK)</Link></li>
              <li><Link href="/tools/discord-font-generator" className="hover:text-amber-400 transition">Discord Font Generator</Link></li>
              <li><Link href="/tools/qr-code-generator" className="hover:text-amber-400 transition">Static QR Code Generator</Link></li>
              <li><Link href="/tools/reaction-time-test" className="hover:text-amber-400 transition">Reaction Time Test (4 Modes)</Link></li>
              <li><Link href="/tools/wattage-calculator" className="hover:text-amber-400 transition">Wattage &amp; kWh Cost Calculator</Link></li>
              <li><Link href="/tools/invisible-character" className="hover:text-amber-400 transition">Invisible Character Copy Paste</Link></li>
              <li><Link href="/tools/speaker-test" className="hover:text-amber-400 transition">Online Speaker &amp; Polarity Test</Link></li>
              <li><Link href="/tools/bottleneck-calculator" className="hover:text-amber-400 transition">CPU &amp; GPU Bottleneck Tool</Link></li>
              <li><Link href="/tools/vram-calculator" className="hover:text-amber-400 transition">VRAM Calculator (AI &amp; Gaming)</Link></li>
              <li><Link href="/tools/fps-calculator" className="hover:text-amber-400 transition">PC FPS Calculator</Link></li>
              <li><Link href="/tools/cps-test" className="hover:text-amber-400 transition">CPS Test (Mouse &amp; Spacebar)</Link></li>
              <li><Link href="/tools/lumens-to-watts-calculator" className="hover:text-amber-400 transition">Lumens to Watts Converter</Link></li>
              <li><Link href="/tools/ergonomic-desk-height-calculator" className="hover:text-amber-400 transition">Ergonomic Desk Height Tool</Link></li>
            </ul>
          </div>

          {/* Col 4: Guides & Data */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-white uppercase text-[11px] font-mono tracking-wider mb-3.5">
              Field Guides
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/blog" className="hover:text-amber-400 transition text-white font-medium">All Field Guides</Link></li>
              <li><Link href="/research/2026-ergonomic-desk-standards" className="hover:text-amber-400 transition text-amber-300 font-medium">2026 Desk Height Dataset</Link></li>
              <li><Link href="/blog/printer-printing-lines-blank-missing-color-fix-guide" className="hover:text-amber-400 transition">Fix Printer Lines &amp; Colors</Link></li>
              <li><Link href="/blog/average-reading-speed-wpm-chart-and-how-to-read-faster-guide" className="hover:text-amber-400 transition">Reading Speed WPM Chart</Link></li>
              <li><Link href="/blog/discord-fonts-text-formatting-markdown-unicode-guide" className="hover:text-amber-400 transition">Discord Fonts Guide</Link></li>
              <li><Link href="/blog/invisible-character-discord-fortnite-roblox-ai-guide" className="hover:text-amber-400 transition">Invisible Character Guide</Link></li>
              <li><Link href="/blog/how-to-test-speaker-with-multimeter-and-blown-voice-coil-guide" className="hover:text-amber-400 transition">Speaker Multimeter Guide</Link></li>
              <li><Link href="/blog/how-to-fix-mouse-double-clicking-guide" className="hover:text-amber-400 transition">Fix Mouse Double Clicking</Link></li>
              <li><Link href="/blog/pc-cable-management-guide" className="hover:text-amber-400 transition">PC Cable Management Guide</Link></li>
              <li><Link href="/blog/cable-management-box-vs-under-desk-tray-guide" className="hover:text-amber-400 transition">Cable Box vs Tray Guide</Link></li>
              <li><Link href="/blog/good-cps-score-benchmarks-mouse-vs-spacebar-guide" className="hover:text-amber-400 transition">Good CPS Score Guide</Link></li>
              <li><Link href="/blog/how-to-clean-desk-mat-and-mousepad-guide" className="hover:text-amber-400 transition">How to Clean a Desk Mat</Link></li>
            </ul>
          </div>

          {/* Col 5: Trust, E-E-A-T & Legal */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-white uppercase text-[11px] font-mono tracking-wider mb-3.5">
              Trust &amp; Legal
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/about" className="hover:text-amber-400 transition text-white font-medium">About &amp; Founder Bio</Link></li>
              <li><Link href="/contact" className="hover:text-amber-400 transition text-white font-medium">Contact Editorial Desk</Link></li>
              <li><Link href="/privacy" className="hover:text-amber-400 transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-amber-400 transition">Terms of Service</Link></li>
              <li><Link href="/disclaimer" className="hover:text-amber-400 transition">Affiliate Disclaimer</Link></li>
              <li><a href="/rss.xml" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition font-mono text-[11px]">RSS 2.0 Feed</a></li>
              <li className="pt-1 text-emerald-400 font-mono text-[11px] flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>Prime Checkout</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Regulatory & Affiliate Disclosure */}
        <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[11px] text-slate-500 text-left">
          <p className="max-w-3xl leading-relaxed font-light">
            <strong>Amazon Associates &amp; Commercial Disclosure:</strong> As an Amazon Associate I earn from qualifying purchases. Modern Trends Now participates in the Amazon Services LLC Associates Program. Product prices and availability are accurate as of the date indicated and are subject to change.
          </p>
          <div className="shrink-0 text-slate-400 font-mono text-[11px]">
            &copy; 2026 Modern Trends Now. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}
