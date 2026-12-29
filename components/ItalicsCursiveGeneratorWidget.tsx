'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Copy, Check, RotateCcw, Sparkles, Star, Eye, ShieldAlert, Search } from 'lucide-react';

type StyleCategory = 'all' | 'italic' | 'cursive' | 'editorial';

interface FontStyleDef {
  id: string;
  name: string;
  category: Exclude<StyleCategory, 'all'>;
  tag: string;
  bestFor: string;
  convert: (text: string) => string;
}

function mapAlphaRange(
  text: string,
  upperBase: number,
  lowerBase: number,
  digitBase: number | null,
  overrides: Record<string, string> = {}
): string {
  let out = '';
  for (const ch of text) {
    if (overrides[ch]) {
      out += overrides[ch];
      continue;
    }
    const code = ch.codePointAt(0)!;
    if (code >= 65 && code <= 90) {
      out += String.fromCodePoint(upperBase + (code - 65));
    } else if (code >= 97 && code <= 122) {
      out += String.fromCodePoint(lowerBase + (code - 97));
    } else if (digitBase !== null && code >= 48 && code <= 57) {
      out += String.fromCodePoint(digitBase + (code - 48));
    } else {
      out += ch;
    }
  }
  return out;
}

const FONT_STYLES: FontStyleDef[] = [
  {
    id: 'sans-italic',
    name: 'Sans-Serif Italic',
    category: 'italic',
    tag: 'Most Popular',
    bestFor: 'LinkedIn, Instagram, X & Slack',
    convert: (t) => mapAlphaRange(t, 0x1d608, 0x1d622, null),
  },
  {
    id: 'sans-bold-italic',
    name: 'Sans-Serif Bold Italic',
    category: 'italic',
    tag: 'High Emphasis',
    bestFor: 'Post hooks, headlines & CTAs',
    convert: (t) => mapAlphaRange(t, 0x1d63c, 0x1d656, null),
  },
  {
    id: 'serif-italic',
    name: 'Serif Italic',
    category: 'italic',
    tag: 'Classic Book',
    bestFor: 'Quotes, citations & titles',
    convert: (t) => mapAlphaRange(t, 0x1d434, 0x1d44e, null, { h: '\u210e' }),
  },
  {
    id: 'serif-bold-italic',
    name: 'Serif Bold Italic',
    category: 'italic',
    tag: 'Editorial',
    bestFor: 'Subheadings & strong emphasis',
    convert: (t) => mapAlphaRange(t, 0x1d468, 0x1d482, null),
  },
  {
    id: 'cursive-script',
    name: 'Cursive Script',
    category: 'cursive',
    tag: 'Signature',
    bestFor: 'Instagram bios, names & notes',
    convert: (t) =>
      mapAlphaRange(t, 0x1d49c, 0x1d4b6, null, {
        B: '\u212c',
        E: '\u2130',
        F: '\u2131',
        H: '\u210b',
        I: '\u2110',
        L: '\u2112',
        M: '\u2133',
        R: '\u211b',
        e: '\u212f',
        g: '\u210a',
        o: '\u2134',
      }),
  },
  {
    id: 'cursive-bold',
    name: 'Bold Cursive Script',
    category: 'cursive',
    tag: 'Wedding & Bio',
    bestFor: 'Aesthetic bios, TikTok & Pinterest',
    convert: (t) => mapAlphaRange(t, 0x1d4d0, 0x1d4ea, null),
  },
  {
    id: 'calligraphy-fraktur',
    name: 'Gothic Calligraphy',
    category: 'cursive',
    tag: 'Display',
    bestFor: 'Usernames, banners & titles',
    convert: (t) =>
      mapAlphaRange(t, 0x1d504, 0x1d51e, null, {
        C: '\u212d',
        H: '\u210c',
        I: '\u2111',
        R: '\u211c',
        Z: '\u2128',
      }),
  },
  {
    id: 'calligraphy-bold',
    name: 'Bold Gothic Script',
    category: 'cursive',
    tag: 'Statement',
    bestFor: 'Headers, album & brand aesthetics',
    convert: (t) => mapAlphaRange(t, 0x1d56c, 0x1d586, null),
  },
  {
    id: 'double-struck',
    name: 'Double-Struck Outline',
    category: 'editorial',
    tag: 'Minimalist',
    bestFor: 'Math, design notes & modern bios',
    convert: (t) =>
      mapAlphaRange(t, 0x1d538, 0x1d552, 0x1d7d8, {
        C: '\u2102',
        H: '\u210d',
        N: '\u2115',
        P: '\u2119',
        Q: '\u211a',
        R: '\u211d',
        Z: '\u2124',
      }),
  },
  {
    id: 'monospace-type',
    name: 'Typewriter Monospace',
    category: 'editorial',
    tag: 'Code & Clean',
    bestFor: 'Inline commands, tags & labels',
    convert: (t) => mapAlphaRange(t, 0x1d670, 0x1d68a, 0x1d7f6),
  },
];

const PRESETS = [
  { label: 'Bio Line', value: 'Design, focus, and thoughtful digital tools.' },
  { label: 'Post Hook', value: 'Read this before you redesign your desk setup.' },
  { label: 'Signature', value: 'With gratitude, Alex Morgan' },
  { label: 'Book Title', value: 'The Elements of Typographic Style' },
];

const PREVIEW_MODES = [
  { id: 'bio', label: 'Instagram / X Bio' },
  { id: 'linkedin', label: 'LinkedIn Post' },
  { id: 'email', label: 'Email Signature' },
] as const;

type PreviewMode = (typeof PREVIEW_MODES)[number]['id'];

const PINS_KEY = 'mtn_italics_cursive_pins_v1';

export default function ItalicsCursiveGeneratorWidget() {
  const [input, setInput] = useState('Design, focus, and thoughtful digital tools.');
  const [category, setCategory] = useState<StyleCategory>('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewStyleId, setPreviewStyleId] = useState('sans-italic');
  const [previewMode, setPreviewMode] = useState<PreviewMode>('bio');
  const [pinnedIds, setPinnedIds] = useState<string[]>(['sans-italic', 'cursive-bold']);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PINS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setPinnedIds(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const togglePin = (id: string) => {
    setPinnedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev];
      try {
        localStorage.setItem(PINS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  const filteredStyles = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = FONT_STYLES.filter((s) => {
      if (category !== 'all' && s.category !== category) return false;
      if (q && !s.name.toLowerCase().includes(q) && !s.bestFor.toLowerCase().includes(q)) return false;
      return true;
    });
    return [...list].sort((a, b) => {
      const ap = pinnedIds.includes(a.id) ? 0 : 1;
      const bp = pinnedIds.includes(b.id) ? 0 : 1;
      return ap - bp;
    });
  }, [category, query, pinnedIds]);

  const activeText = input.trim() ? input : 'Type something above to preview styles';
  const previewStyle = FONT_STYLES.find((s) => s.id === previewStyleId) ?? FONT_STYLES[0];
  const previewOutput = previewStyle.convert(activeText);
  const charCount = input.length;
  const wordCount = input.trim() ? input.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-6">
      {/* Input Card */}
      <div className="rounded-3xl border border-white/10 bg-[#0b0e17] p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label
            htmlFor="italic-cursive-input"
            className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold"
          >
            1. Type or Paste Your Text
          </label>
          <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
            <span>{charCount} chars</span>
            <span>{wordCount} words</span>
            <button
              type="button"
              onClick={() => setInput('')}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-slate-300 hover:bg-white/10 transition"
            >
              <RotateCcw className="h-3 w-3" /> Clear
            </button>
          </div>
        </div>

        <textarea
          id="italic-cursive-input"
          rows={3}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a quote, name, bio, or headline to generate copy-paste italics and cursive text..."
          className="w-full rounded-2xl border border-white/15 bg-[#06080f] px-4 py-3.5 text-base sm:text-lg text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 resize-y"
        />

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono text-slate-500 uppercase mr-1">Try Preset:</span>
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setInput(p.value)}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 hover:border-amber-400/50 hover:text-amber-200 transition"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {([
            { id: 'all', label: 'All Styles (10)' },
            { id: 'italic', label: 'Italics (4)' },
            { id: 'cursive', label: 'Cursive & Script (4)' },
            { id: 'editorial', label: 'Editorial (2)' },
          ] as { id: StyleCategory; label: string }[]).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-mono font-bold border transition ${
                category === tab.id
                  ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300'
                  : 'border-white/10 bg-[#0b0e17] text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <Search className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter style or platform..."
            className="w-full rounded-xl border border-white/10 bg-[#0b0e17] pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Output Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredStyles.map((style) => {
          const converted = style.convert(activeText);
          const isCopied = copiedId === style.id;
          const isPinned = pinnedIds.includes(style.id);
          const isPreview = previewStyleId === style.id;

          return (
            <div
              key={style.id}
              className={`rounded-2xl border p-5 transition flex flex-col justify-between gap-4 ${
                isPreview
                  ? 'border-emerald-400/50 bg-emerald-500/[0.04]'
                  : 'border-white/10 bg-[#0b0e17] hover:border-white/25'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-white">{style.name}</span>
                      <span className="rounded-md bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] font-mono text-amber-300">
                        {style.tag}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">Best for: {style.bestFor}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => togglePin(style.id)}
                    aria-label={isPinned ? 'Unpin style' : 'Pin style'}
                    className={`p-1.5 rounded-lg border transition ${
                      isPinned
                        ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                        : 'border-white/10 bg-white/5 text-slate-500 hover:text-amber-300'
                    }`}
                  >
                    <Star className={`h-3.5 w-3.5 ${isPinned ? 'fill-amber-300' : ''}`} />
                  </button>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#06080f] px-4 py-3.5 text-base sm:text-lg text-slate-100 break-words min-h-[58px] leading-relaxed select-all">
                  {converted}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(style.id, converted)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-mono font-bold transition ${
                    isCopied
                      ? 'bg-emerald-400 text-slate-950'
                      : 'bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 hover:bg-emerald-500/25'
                  }`}
                >
                  {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{isCopied ? 'Copied!' : 'Copy Text'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewStyleId(style.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-mono border transition ${
                    isPreview
                      ? 'border-amber-400/50 bg-amber-400/10 text-amber-300'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Preview</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Social & Bio Preview Card */}
      <div className="rounded-3xl border border-white/10 bg-[#0b0e17] p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
            <Sparkles className="h-4 w-4" />
            Live Social &amp; Bio Preview ({previewStyle.name})
          </div>
          <div className="flex flex-wrap gap-2">
            {PREVIEW_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setPreviewMode(m.id)}
                className={`rounded-lg px-3 py-1.5 text-[11px] font-mono border transition ${
                  previewMode === m.id
                    ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                    : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#06080f] p-5">
          {previewMode === 'bio' && (
            <div className="max-w-md space-y-2">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-amber-400/30 to-emerald-400/30 border border-white/15 flex items-center justify-center font-mono text-xs font-bold text-white">
                  YN
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Your Name</div>
                  <div className="text-xs text-slate-400 font-mono">@yourhandle</div>
                </div>
              </div>
              <p className="text-sm text-slate-100 leading-relaxed pt-1 break-words">{previewOutput}</p>
              <div className="text-[11px] font-mono text-slate-500">
                Instagram bio limit: {previewOutput.length} / 150 characters
              </div>
            </div>
          )}

          {previewMode === 'linkedin' && (
            <div className="max-w-xl space-y-2.5">
              <div className="text-xs font-mono text-slate-400">Your Name • Product &amp; Design</div>
              <p className="text-base text-white leading-relaxed break-words">{previewOutput}</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Keep the rest of your post in plain text so search and screen readers index your message properly.
              </p>
            </div>
          )}

          {previewMode === 'email' && (
            <div className="max-w-md space-y-1 border-l-2 border-amber-400/50 pl-4">
              <div className="text-lg text-white break-words">{previewOutput}</div>
              <div className="text-xs text-slate-400 font-mono">Editorial Lead • hello@yourdomain.com</div>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-amber-400/20 bg-amber-500/[0.04] p-4 flex items-start gap-3">
          <ShieldAlert className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-300 leading-relaxed">
            <strong>Accessibility &amp; SEO Tip:</strong> Unicode italics and cursive characters are visual math symbols, not real HTML italics. Screen readers may pronounce them letter-by-letter, and search engines do not index them like standard words. Use them selectively for short names, bios, or hooks rather than full paragraphs.
          </p>
        </div>
      </div>
    </div>
  );
}
