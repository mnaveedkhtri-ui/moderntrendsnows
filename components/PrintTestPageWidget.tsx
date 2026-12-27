'use client';

import React, { useState } from 'react';
import { Printer, CheckCircle2, Droplets, Grid, Leaf, Layers, FileText } from 'lucide-react';

type SheetMode = 'cmyk' | 'bw' | 'cyan' | 'magenta' | 'yellow' | 'black' | 'alignment' | 'eco';
type PaperSize = 'letter' | 'a4';

const SHEET_MODES: { id: SheetMode; label: string; desc: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'cmyk', label: 'Full Color + CMYK', desc: 'C/M/Y/K + R/G/B bars, gradients & text', icon: Layers },
  { id: 'bw', label: 'Black & White', desc: 'Grayscale ramp & 6pt-36pt sharpness', icon: FileText },
  { id: 'eco', label: 'Eco Low-Ink', desc: '<1% ink quick connection check', icon: Leaf },
  { id: 'alignment', label: 'Alignment Grid', desc: 'Crosshairs, margins & border crop', icon: Grid },
  { id: 'cyan', label: 'Cyan Purge', desc: 'Unclog cyan nozzles only', icon: Droplets },
  { id: 'magenta', label: 'Magenta Purge', desc: 'Unclog magenta nozzles only', icon: Droplets },
  { id: 'yellow', label: 'Yellow Purge', desc: 'Unclog yellow nozzles only', icon: Droplets },
  { id: 'black', label: 'Black Purge', desc: 'Unclog black nozzles only', icon: Droplets },
];

export default function PrintTestPageWidget() {
  const [mode, setMode] = useState<SheetMode>('cmyk');
  const [paper, setPaper] = useState<PaperSize>('letter');
  const [printedCount, setPrintedCount] = useState(0);

  const handlePrint = () => {
    setPrintedCount((c) => c + 1);
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const today = new Date().toISOString().slice(0, 10);
  const paperLabel = paper === 'letter' ? 'US Letter (8.5 x 11 in)' : 'A4 (210 x 297 mm)';

  return (
    <div className="space-y-6">
      {/* Dynamic @page size rule */}
      <style>{`
        @media print {
          @page {
            size: ${paper === 'letter' ? 'letter' : 'A4'} portrait;
            margin: 8mm;
          }
          body {
            background: #ffffff !important;
            color: #000000 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          nav, header, footer, .no-print {
            display: none !important;
          }
          .print-sheet-wrapper {
            padding: 0 !important;
            margin: 0 !important;
            border: none !important;
            background: #ffffff !important;
            box-shadow: none !important;
          }
          .print-sheet {
            width: 100% !important;
            max-width: none !important;
            min-height: auto !important;
            border: 1px solid #d1d5db !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            page-break-inside: avoid;
          }
        }
      `}</style>

      {/* Controls Bar (hidden when printing) */}
      <div className="no-print rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-mono uppercase tracking-wider text-emerald-300 font-bold">
              1. Select Test Sheet
            </h2>
            <p className="text-xs text-slate-400">
              Choose full CMYK, black &amp; white, low-ink eco check, alignment grid, or a single-color nozzle purge.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex rounded-xl border border-white/10 bg-[#06080f] p-1">
              <button
                type="button"
                onClick={() => setPaper('letter')}
                className={`rounded-lg px-3 py-1.5 text-xs font-mono font-bold transition ${
                  paper === 'letter' ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                US Letter
              </button>
              <button
                type="button"
                onClick={() => setPaper('a4')}
                className={`rounded-lg px-3 py-1.5 text-xs font-mono font-bold transition ${
                  paper === 'a4' ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                A4
              </button>
            </div>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2.5 text-sm font-black shadow-lg shadow-emerald-500/25 transition"
            >
              <Printer className="h-4 w-4" />
              Print Test Page
            </button>
          </div>
        </div>

        {/* Mode Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {SHEET_MODES.map((m) => {
            const Icon = m.icon;
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`text-left rounded-xl border p-3 transition ${
                  active
                    ? 'border-emerald-400 bg-emerald-500/15 text-white'
                    : 'border-white/10 bg-[#06080f] text-slate-300 hover:border-white/25'
                }`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <Icon className={`h-3.5 w-3.5 ${active ? 'text-emerald-300' : 'text-slate-400'}`} />
                  <span className="text-xs font-bold">{m.label}</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">{m.desc}</p>
              </button>
            );
          })}
        </div>

        {printedCount > 0 && (
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            <span>
              Print dialog opened ({printedCount}x). Tip: Enable &ldquo;Background graphics&rdquo; in your browser print dialog for solid CMYK color bars.
            </span>
          </div>
        )}
      </div>

      {/* Live Paper Preview & Actual Printable Sheet */}
      <div className="print-sheet-wrapper rounded-3xl border border-white/10 bg-[#121622] p-4 sm:p-8 flex justify-center">
        <div
          className={`print-sheet bg-white text-black w-full shadow-2xl rounded-md p-6 sm:p-8 border border-slate-300 flex flex-col justify-between gap-6 ${
            paper === 'letter' ? 'max-w-[780px]' : 'max-w-[740px]'
          }`}
          style={{ minHeight: '860px', printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' }}
        >
          {/* Sheet Header */}
          <div className="flex items-start justify-between border-b-2 border-black pb-3 gap-4">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-600 font-bold">
                Modern Trends Now • Printer Diagnostic Sheet
              </div>
              <h3 className="text-2xl font-black tracking-tight text-black">
                {SHEET_MODES.find((s) => s.id === mode)?.label} Test Page
              </h3>
            </div>
            <div className="text-right text-[11px] font-mono text-neutral-700 leading-relaxed shrink-0">
              <div><strong>Size:</strong> {paperLabel}</div>
              <div><strong>Date:</strong> {today}</div>
              <div><strong>Scale:</strong> 100% (Actual Size)</div>
            </div>
          </div>

          {/* Sheet Body */}
          <div className="flex-1 space-y-6">
            {mode === 'cmyk' && (
              <>
                {/* CMYK Primary Blocks */}
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase font-bold text-neutral-700">
                    1. Solid CMYK Ink Channels (Check for White Streaks / Missing Colors)
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    <div className="h-24 rounded-sm flex items-end p-2 font-mono text-xs font-bold text-white" style={{ backgroundColor: '#00AEEF' }}>CYAN (C)</div>
                    <div className="h-24 rounded-sm flex items-end p-2 font-mono text-xs font-bold text-white" style={{ backgroundColor: '#EC008C' }}>MAGENTA (M)</div>
                    <div className="h-24 rounded-sm flex items-end p-2 font-mono text-xs font-bold text-black" style={{ backgroundColor: '#FFF200' }}>YELLOW (Y)</div>
                    <div className="h-24 rounded-sm flex items-end p-2 font-mono text-xs font-bold text-white" style={{ backgroundColor: '#000000' }}>BLACK (K)</div>
                  </div>
                </div>

                {/* RGB Secondary Blocks */}
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase font-bold text-neutral-700">
                    2. Secondary RGB &amp; Mixed-Color Bars
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-14 rounded-sm flex items-center justify-center font-mono text-xs font-bold text-white" style={{ backgroundColor: '#EF4444' }}>RED (M+Y)</div>
                    <div className="h-14 rounded-sm flex items-center justify-center font-mono text-xs font-bold text-white" style={{ backgroundColor: '#16A34A' }}>GREEN (C+Y)</div>
                    <div className="h-14 rounded-sm flex items-center justify-center font-mono text-xs font-bold text-white" style={{ backgroundColor: '#2563EB' }}>BLUE (C+M)</div>
                  </div>
                </div>

                {/* Smooth Gradient Ramp */}
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase font-bold text-neutral-700">
                    3. Gradient Banding &amp; Grayscale Transition Check
                  </div>
                  <div className="h-8 w-full border border-neutral-300" style={{ background: 'linear-gradient(90deg, #00AEEF, #EC008C, #FFF200, #16A34A, #2563EB)' }} />
                  <div className="h-8 w-full border border-neutral-300" style={{ background: 'linear-gradient(90deg, #000000, #404040, #808080, #BFBFBF, #FFFFFF)' }} />
                </div>

                {/* Fine Text Sharpness */}
                <div className="space-y-1.5 border border-neutral-300 p-3.5 rounded-sm">
                  <div className="text-xs font-mono uppercase font-bold text-neutral-700 mb-1">
                    4. Text Sharpness &amp; Alignment Check (6pt to 24pt)
                  </div>
                  <p style={{ fontSize: '20px', fontWeight: 800 }}>20pt Bold: Crisp edges with zero double-vision shadow.</p>
                  <p style={{ fontSize: '14px' }}>14pt Regular: The quick brown fox jumps over the lazy dog 0123456789.</p>
                  <p style={{ fontSize: '10px' }}>10pt Small:ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz !@#$%^&amp;*()</p>
                  <p style={{ fontSize: '8px' }}>8pt Fine Print: If this line looks fuzzy or broken, run Printhead Alignment inside your printer utility.</p>
                </div>

                {/* Registration Grid */}
                <div className="grid grid-cols-11 gap-1 pt-1">
                  {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((pct) => (
                    <div key={pct} className="text-center">
                      <div className="h-10 border border-neutral-300" style={{ backgroundColor: `rgba(0,0,0,${pct / 100})` }} />
                      <span className="text-[9px] font-mono">{pct}%</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {mode === 'bw' && (
              <>
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase font-bold text-neutral-700">1. Solid Black &amp; Toner Density Bars</div>
                  <div className="h-24 w-full" style={{ backgroundColor: '#000000' }} />
                  <div className="h-12 w-full" style={{ background: 'linear-gradient(90deg, #000000, #FFFFFF)' }} />
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase font-bold text-neutral-700">2. Grayscale Step Scale (0% to 100%)</div>
                  <div className="grid grid-cols-11 gap-1">
                    {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((pct) => (
                      <div key={pct} className="text-center">
                        <div className="h-16 border border-neutral-300" style={{ backgroundColor: `rgba(0,0,0,${pct / 100})` }} />
                        <span className="text-[9px] font-mono">{pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 border border-neutral-300 p-4">
                  <div className="text-xs font-mono uppercase font-bold text-neutral-700">3. Monochrome Typography Sharpness</div>
                  <p style={{ fontSize: '26px', fontWeight: 900 }}>26pt Headline Crispness</p>
                  <p style={{ fontSize: '18px', fontWeight: 600 }}>18pt Subhead: Straight vertical stems</p>
                  <p style={{ fontSize: '12px' }}>12pt Body: The quick brown fox jumps over the lazy dog 0123456789.</p>
                  <p style={{ fontSize: '9px' }}>9pt Compact: Fine print sharpness for receipts, contracts, and labels.</p>
                  <p style={{ fontSize: '7px' }}>7pt Micro: Check every letter curve for toner scatter or faded dots.</p>
                </div>
              </>
            )}

            {mode === 'eco' && (
              <div className="space-y-8 py-6">
                <div className="border-2 border-dashed border-black p-6 text-center space-y-2">
                  <div className="text-xl font-black">Printer Connection OK!</div>
                  <p className="text-sm text-neutral-700">
                    This ultra-light Eco test page uses under 1% ink or toner to confirm USB/Wi-Fi connectivity and paper feed alignment.
                  </p>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <div className="border-t-8 pt-2 font-mono text-xs font-bold" style={{ borderColor: '#00AEEF' }}>CYAN OK</div>
                  <div className="border-t-8 pt-2 font-mono text-xs font-bold" style={{ borderColor: '#EC008C' }}>MAGENTA OK</div>
                  <div className="border-t-8 pt-2 font-mono text-xs font-bold" style={{ borderColor: '#EAB308' }}>YELLOW OK</div>
                  <div className="border-t-8 pt-2 font-mono text-xs font-bold" style={{ borderColor: '#000000' }}>BLACK OK</div>
                </div>
                <p className="text-xs font-mono text-neutral-600 text-center">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ • abcdefghijklmnopqrstuvwxyz • 0123456789
                </p>
              </div>
            )}

            {mode === 'alignment' && (
              <div className="space-y-5">
                <div className="text-xs font-mono uppercase font-bold text-neutral-700">
                  Outer Border Crop, Diagonal Straightness &amp; Crosshair Check
                </div>
                <div className="relative border-2 border-black h-[560px] w-full" style={{
                  backgroundImage: 'linear-gradient(to right, #d4d4d8 1px, transparent 1px), linear-gradient(to bottom, #d4d4d8 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}>
                  <div className="absolute inset-y-0 left-1/2 border-l-2 border-red-600" />
                  <div className="absolute inset-x-0 top-1/2 border-t-2 border-blue-600" />
                  <div className="absolute top-3 left-3 bg-white px-2 py-0.5 border border-black text-[10px] font-mono">TOP-LEFT</div>
                  <div className="absolute top-3 right-3 bg-white px-2 py-0.5 border border-black text-[10px] font-mono">TOP-RIGHT</div>
                  <div className="absolute bottom-3 left-3 bg-white px-2 py-0.5 border border-black text-[10px] font-mono">BOTTOM-LEFT</div>
                  <div className="absolute bottom-3 right-3 bg-white px-2 py-0.5 border border-black text-[10px] font-mono">BOTTOM-RIGHT</div>
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-24 w-24 rounded-full border-2 border-black bg-white/80 flex items-center justify-center font-mono text-xs font-bold">
                    CENTER
                  </div>
                </div>
                <p className="text-xs text-neutral-700">
                  All four corner margins should look equal and lines must appear straight without stair-stepping or double lines.
                </p>
              </div>
            )}

            {['cyan', 'magenta', 'yellow', 'black'].includes(mode) && (
              <div className="space-y-4">
                <div className="text-xs font-mono uppercase font-bold text-neutral-700">
                  Single-Channel Nozzle Purge Sheet ({mode.toUpperCase()} ONLY)
                </div>
                <p className="text-xs text-neutral-700">
                  Forces only the <strong>{mode.toUpperCase()}</strong> ink channel to fire cleanly without wasting other cartridges. Print 1-2 copies if colors look faded or streaked.
                </p>
                <div
                  className="w-full h-[460px] rounded-sm border border-neutral-300"
                  style={{
                    backgroundColor:
                      mode === 'cyan'
                        ? '#00AEEF'
                        : mode === 'magenta'
                        ? '#EC008C'
                        : mode === 'yellow'
                        ? '#FFF200'
                        : '#000000',
                  }}
                />
                <div className="grid grid-cols-5 gap-2">
                  {[20, 40, 60, 80, 100].map((pct) => (
                    <div
                      key={pct}
                      className="h-10 border border-neutral-300 flex items-center justify-center text-[10px] font-mono font-bold"
                      style={{
                        opacity: pct / 100,
                        backgroundColor:
                          mode === 'cyan'
                            ? '#00AEEF'
                            : mode === 'magenta'
                            ? '#EC008C'
                            : mode === 'yellow'
                            ? '#FFF200'
                            : '#000000',
                        color: mode === 'yellow' ? '#000' : '#fff',
                      }}
                    >
                      {pct}%
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sheet Footer */}
          <div className="border-t border-neutral-300 pt-2.5 flex items-center justify-between text-[10px] font-mono text-neutral-600">
            <span>moderntrendsnow.store/tools/print-test-page</span>
            <span>Check: Background graphics ON • Margins: Default • Fit: 100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
