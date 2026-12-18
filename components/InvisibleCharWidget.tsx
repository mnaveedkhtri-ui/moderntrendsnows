'use client';

import React, { useState, useMemo } from 'react';
import {
  Copy,
  Check,
  Sparkles,
  Eye,
  Trash2,
  RotateCcw,
  ShieldAlert,
  Gamepad2,
  Wand2,
} from 'lucide-react';

interface InvisibleCharSpec {
  id: string;
  name: string;
  code: string;
  char: string;
  bestFor: string[];
  note: string;
}

const CHAR_PRESETS: InvisibleCharSpec[] = [
  {
    id: 'hangul',
    name: 'Hangul Filler (Most Compatible)',
    code: 'U+3164',
    char: '\u3164',
    bestFor: ['Discord', 'Fortnite', 'Roblox', 'WhatsApp', 'Steam'],
    note: 'Treated as a letter by most apps, so blank usernames and empty messages pass strict space filters.',
  },
  {
    id: 'braille',
    name: 'Braille Pattern Blank',
    code: 'U+2800',
    char: '\u2800',
    bestFor: ['Instagram Bio', 'TikTok', 'Discord', 'Line Breaks'],
    note: 'Ideal for clean centered Instagram bios and multi-line caption spacing without dots showing.',
  },
  {
    id: 'zwsp',
    name: 'Zero-Width Space',
    code: 'U+200B',
    char: '\u200B',
    bestFor: ['Zero-Width Breaks', 'Invisible Tags', 'X / Twitter'],
    note: 'Occupies zero visual width. Useful when you want an invisible character without adding visible gap width.',
  },
  {
    id: 'zwnj',
    name: 'Zero-Width Non-Joiner',
    code: 'U+200C',
    char: '\u200C',
    bestFor: ['Telegram', 'Discord Nick', 'Bypass Auto-Link'],
    note: 'Stops adjacent characters or URLs from joining or auto-formatting while staying completely invisible.',
  },
  {
    id: 'nbsp',
    name: 'Non-Breaking Space',
    code: 'U+00A0',
    char: '\u00A0',
    bestFor: ['HTML / Docs', 'Prevent Line Wrap', 'Slack'],
    note: 'Keeps two words locked on the same line and bypasses standard ASCII space trimming.',
  },
  {
    id: 'emspace',
    name: 'Em Space (Wide Gap)',
    code: 'U+2003',
    char: '\u2003',
    bestFor: ['Wide Indents', 'Bio Formatting', 'Reddit'],
    note: 'Wide fixed-width blank space equal to the current font point size for clean visual alignment.',
  },
];

const KNOWN_HIDDEN: Record<string, string> = {
  '\u200B': 'U+200B Zero-Width Space',
  '\u200C': 'U+200C Zero-Width Non-Joiner',
  '\u200D': 'U+200D Zero-Width Joiner',
  '\uFEFF': 'U+FEFF Byte Order Mark',
  '\u202F': 'U+202F Narrow No-Break Space',
  '\u00A0': 'U+00A0 Non-Breaking Space',
  '\u3164': 'U+3164 Hangul Filler',
  '\u2800': 'U+2800 Braille Blank',
  '\u200E': 'U+200E Left-to-Right Mark',
  '\u200F': 'U+200F Right-to-Left Mark',
  '\u2060': 'U+2060 Word Joiner',
  '\u2003': 'U+2003 Em Space',
  '\u2002': 'U+2002 En Space',
  '\u180E': 'U+180E Mongolian Vowel Separator',
  '\u034F': 'U+034F Combining Grapheme Joiner',
};

type WidgetTab = 'generator' | 'detector';

export default function InvisibleCharWidget() {
  const [tab, setTab] = useState<WidgetTab>('generator');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<string>('hangul');
  const [repeatCount, setRepeatCount] = useState<number>(1);
  const [testBox, setTestBox] = useState<string>('');

  // Detector state
  const [detectorText, setDetectorText] = useState<string>(
    'Sample\u200B text\u202Fwith\u00A0hidden\u200C AI\uFEFF characters\u3164inside.'
  );
  const [cleanCopied, setCleanCopied] = useState<boolean>(false);

  const activeSpec = CHAR_PRESETS.find((p) => p.id === selectedPreset) || CHAR_PRESETS[0];

  const handleCopy = (text: string, id: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const customOutput = useMemo(() => {
    const safeCount = Math.max(1, Math.min(200, repeatCount));
    return activeSpec.char.repeat(safeCount);
  }, [activeSpec, repeatCount]);

  // Analyze hidden characters in detectorText
  const detection = useMemo(() => {
    const counts: Record<string, { code: string; label: string; count: number }> = {};
    let totalHidden = 0;
    const tokens: { text: string; hiddenCode?: string; label?: string }[] = [];

    for (const ch of detectorText) {
      const codePoint = ch.codePointAt(0);
      if (codePoint === undefined) continue;
      const hex = 'U+' + codePoint.toString(16).toUpperCase().padStart(4, '0');
      const isControl =
        ch in KNOWN_HIDDEN ||
        (codePoint >= 0x2000 && codePoint <= 0x200f) ||
        (codePoint >= 0x202a && codePoint <= 0x202f) ||
        (codePoint >= 0x2060 && codePoint <= 0x206f) ||
        codePoint === 0xfeff ||
        codePoint === 0x3164 ||
        codePoint === 0x2800 ||
        codePoint === 0x00a0;

      if (isControl) {
        totalHidden += 1;
        const label = KNOWN_HIDDEN[ch] || `${hex} Invisible / Format Char`;
        if (!counts[hex]) {
          counts[hex] = { code: hex, label, count: 0 };
        }
        counts[hex].count += 1;
        tokens.push({ text: ch, hiddenCode: hex, label });
      } else {
        tokens.push({ text: ch });
      }
    }

    const cleaned = tokens
      .map((t) => {
        if (!t.hiddenCode) return t.text;
        // Replace non-breaking / narrow spaces with standard ASCII space, remove zero-width chars
        if (t.hiddenCode === 'U+00A0' || t.hiddenCode === 'U+202F' || t.hiddenCode === 'U+2003' || t.hiddenCode === 'U+2002') {
          return ' ';
        }
        return '';
      })
      .join('');

    return {
      totalHidden,
      summary: Object.values(counts),
      tokens,
      cleaned,
    };
  }, [detectorText]);

  return (
    <div className="rounded-3xl border border-emerald-400/25 bg-[#0b0e17] p-5 sm:p-8 shadow-2xl shadow-emerald-950/20 space-y-6">
      {/* Mode Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setTab('generator')}
          className={`flex items-center justify-center gap-2.5 rounded-2xl px-4 py-3.5 text-sm font-bold border transition cursor-pointer ${
            tab === 'generator'
              ? 'border-emerald-400 bg-emerald-500/15 text-emerald-200'
              : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
          }`}
        >
          <Gamepad2 className="h-4 w-4 shrink-0" />
          <span>1-Click Blank Text Copy &amp; Generator</span>
        </button>

        <button
          type="button"
          onClick={() => setTab('detector')}
          className={`flex items-center justify-center gap-2.5 rounded-2xl px-4 py-3.5 text-sm font-bold border transition cursor-pointer ${
            tab === 'detector'
              ? 'border-amber-400 bg-amber-500/15 text-amber-200'
              : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
          }`}
        >
          <Eye className="h-4 w-4 shrink-0" />
          <span>AI / ChatGPT Hidden Character Detector &amp; Remover</span>
        </button>
      </div>

      {/* TAB 1: COPY & GENERATOR */}
      {tab === 'generator' && (
        <div className="space-y-6">
          {/* Quick 1-Click Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {CHAR_PRESETS.map((item) => {
              const isCopied = copiedId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition ${
                    selectedPreset === item.id
                      ? 'border-emerald-400/50 bg-emerald-500/[0.06]'
                      : 'border-white/10 bg-[#07090f]'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-white/10 text-emerald-300">
                        {item.code}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedPreset(item.id)}
                        className="text-[11px] font-mono text-slate-400 hover:text-white cursor-pointer"
                      >
                        {selectedPreset === item.id ? 'Selected' : 'Use in Builder'}
                      </button>
                    </div>
                    <h2 className="text-sm font-black text-white">{item.name}</h2>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.note}</p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {item.bestFor.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/10 text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.char, item.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold transition cursor-pointer ${
                      isCopied
                        ? 'bg-emerald-400 text-slate-950'
                        : 'bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200'
                    }`}
                  >
                    {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {isCopied ? 'Copied Blank Character!' : `Copy ${item.code}`}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Custom Multi-Character Generator */}
          <div className="rounded-2xl border border-white/10 bg-[#07090f] p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-mono uppercase text-emerald-300 font-bold flex items-center gap-1.5">
                  <Wand2 className="h-3.5 w-3.5" />
                  Custom Blank Text Generator
                </div>
                <p className="text-xs text-slate-400">
                  Selected: <strong className="text-white">{activeSpec.name}</strong> ({activeSpec.code})
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {[1, 3, 5, 10, 25, 50].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRepeatCount(n)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition cursor-pointer ${
                      repeatCount === n
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                        : 'border-white/10 bg-white/[0.03] text-slate-300'
                    }`}
                  >
                    {n}x
                  </button>
                ))}
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={repeatCount}
                  onChange={(e) => setRepeatCount(Math.max(1, Math.min(200, Number(e.target.value) || 1)))}
                  aria-label="Custom repeat count"
                  className="w-16 rounded-lg border border-white/15 bg-[#0b0e17] px-2 py-1 text-xs font-mono text-white text-center"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 rounded-xl border border-dashed border-white/20 bg-[#0b0e17] px-4 py-3 font-mono text-xs text-slate-400 flex items-center justify-between">
                <span>
                  [ {customOutput} ]
                </span>
                <span className="text-emerald-300 font-bold">{customOutput.length} chars ready</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(customOutput, 'custom')}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-bold transition cursor-pointer ${
                  copiedId === 'custom'
                    ? 'bg-emerald-400 text-slate-950'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                }`}
              >
                {copiedId === 'custom' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copiedId === 'custom' ? 'Copied!' : `Copy ${customOutput.length} Invisible Chars`}
              </button>
            </div>
          </div>

          {/* Live Test Box */}
          <div className="rounded-2xl border border-white/10 bg-[#07090f] p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between">
              <label htmlFor="paste-test-box" className="text-xs font-mono uppercase text-slate-300 font-bold">
                Live Clipboard Test Box (Paste Here to Verify)
              </label>
              <span className="text-xs font-mono text-emerald-300">
                Length: {testBox.length} {testBox.length === 1 ? 'character' : 'characters'}
              </span>
            </div>
            <div className="flex gap-2">
              <input
                id="paste-test-box"
                type="text"
                value={testBox}
                onChange={(e) => setTestBox(e.target.value)}
                placeholder="Ctrl+V or Paste your copied invisible character here..."
                className="flex-1 rounded-xl border border-white/15 bg-[#0b0e17] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400"
              />
              {testBox.length > 0 && (
                <button
                  type="button"
                  onClick={() => setTestBox('')}
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300 hover:text-white cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: AI / HIDDEN CHARACTER DETECTOR & REMOVER */}
      {tab === 'detector' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-amber-300" />
                Invisible Character Viewer &amp; AI Watermark Remover
              </h2>
              <p className="text-xs text-slate-400">
                Paste any text from ChatGPT, PDFs, or Discord to reveal hidden zero-width characters and strip them in one click.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDetectorText('')}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear
              </button>
            </div>
          </div>

          <textarea
            rows={4}
            value={detectorText}
            onChange={(e) => setDetectorText(e.target.value)}
            placeholder="Paste text here to inspect for hidden Unicode characters..."
            className="w-full rounded-2xl border border-white/15 bg-[#07090f] p-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
          />

          {/* Summary Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#07090f] p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-xs font-mono font-bold px-3 py-1 rounded-full border ${
                  detection.totalHidden > 0
                    ? 'border-amber-400/40 bg-amber-500/15 text-amber-200'
                    : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                }`}
              >
                {detection.totalHidden} Hidden {detection.totalHidden === 1 ? 'Character' : 'Characters'} Found
              </span>
              {detection.summary.map((s) => (
                <span
                  key={s.code}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-lg border border-white/10 bg-white/[0.03] text-slate-300"
                >
                  {s.code} ({s.count}x)
                </span>
              ))}
            </div>

            {detection.totalHidden > 0 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDetectorText(detection.cleaned)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs px-3.5 py-2 transition cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Strip Hidden Chars
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof navigator !== 'undefined' && navigator.clipboard) {
                      navigator.clipboard.writeText(detection.cleaned);
                      setCleanCopied(true);
                      setTimeout(() => setCleanCopied(false), 1800);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-3.5 py-2 transition cursor-pointer"
                >
                  {cleanCopied ? <Check className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
                  {cleanCopied ? 'Clean Text Copied!' : 'Copy Clean Text'}
                </button>
              </div>
            )}
          </div>

          {/* Highlighted Preview */}
          <div className="rounded-2xl border border-white/10 bg-[#07090f] p-4 space-y-2">
            <div className="text-[11px] font-mono uppercase text-slate-400">Live Character Map Preview</div>
            <div className="text-sm leading-relaxed text-slate-200 break-words">
              {detection.tokens.length === 0 ? (
                <span className="text-slate-500 italic">Paste text above to inspect characters...</span>
              ) : (
                detection.tokens.map((t, idx) =>
                  t.hiddenCode ? (
                    <span
                      key={idx}
                      title={t.label}
                      className="inline-block mx-0.5 px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-400/50 text-amber-200 font-mono text-[11px] font-bold align-middle"
                    >
                      [{t.hiddenCode}]
                    </span>
                  ) : (
                    <React.Fragment key={idx}>{t.text}</React.Fragment>
                  )
                )
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
