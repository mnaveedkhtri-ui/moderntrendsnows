'use client';

import React, { useMemo, useState, useEffect } from 'react';
import {
  Copy,
  Check,
  Sparkles,
  Shuffle,
  Sliders,
  AlertTriangle,
  Star,
  RotateCcw,
} from 'lucide-react';

// Combining diacritical marks curated for clean, consistent cross-platform rendering
const ZALGO_UP = [
  '\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311', '\u0306', '\u0310',
  '\u0352', '\u0357', '\u0351', '\u0307', '\u0308', '\u030a', '\u0342', '\u0343',
  '\u0344', '\u034a', '\u034b', '\u034c', '\u0303', '\u0302', '\u030c', '\u0350',
  '\u0300', '\u0301', '\u030b', '\u030f', '\u0312', '\u0313', '\u0314', '\u033d',
  '\u0309', '\u0363', '\u0364', '\u0365', '\u0366', '\u0367', '\u0368', '\u0369',
  '\u036a', '\u036b', '\u036c', '\u036d', '\u036e', '\u036f', '\u033e', '\u035b',
];

const ZALGO_MID = [
  '\u0315', '\u031b', '\u0340', '\u0341', '\u0358', '\u0321', '\u0322', '\u0327',
  '\u0328', '\u0334', '\u0335', '\u0336', '\u034f', '\u035c', '\u035d', '\u035e',
  '\u035f', '\u0360', '\u0362', '\u0338', '\u0337',
];

const ZALGO_DOWN = [
  '\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u031d', '\u031e', '\u031f',
  '\u0320', '\u0324', '\u0325', '\u0326', '\u0329', '\u032a', '\u032b', '\u032c',
  '\u032d', '\u032e', '\u032f', '\u0330', '\u0331', '\u0332', '\u0333', '\u0339',
  '\u033a', '\u033b', '\u033c', '\u0345', '\u0347', '\u0348', '\u0349', '\u034d',
  '\u034e', '\u0353', '\u0354', '\u0355', '\u0356', '\u0359', '\u035a', '\u0323',
];

// Deterministic seeded pseudo-random helper so SSR and client initial renders always agree
function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function generateZalgo(
  text: string,
  intensity: number,
  useUp: boolean,
  useMid: boolean,
  useDown: boolean,
  seed: number
): string {
  if (!text) return '';
  if (!useUp && !useMid && !useDown) return text;
  const rand = seededRand(seed + intensity * 97);
  const upMax = useUp ? intensity : 0;
  const midMax = useMid ? Math.max(1, Math.floor(intensity * 0.45)) : 0;
  const downMax = useDown ? intensity : 0;

  let out = '';
  for (const ch of Array.from(text)) {
    out += ch;
    if (ch === ' ' || ch === '\n' || ch === '\t') continue;
    const upCount = upMax > 0 ? Math.max(1, Math.floor(rand() * upMax) + 1) : 0;
    const midCount = midMax > 0 ? Math.floor(rand() * (midMax + 1)) : 0;
    const downCount = downMax > 0 ? Math.max(1, Math.floor(rand() * downMax) + 1) : 0;
    for (let i = 0; i < upCount; i++) {
      out += ZALGO_UP[Math.floor(rand() * ZALGO_UP.length)];
    }
    for (let i = 0; i < midCount; i++) {
      out += ZALGO_MID[Math.floor(rand() * ZALGO_MID.length)];
    }
    for (let i = 0; i < downCount; i++) {
      out += ZALGO_DOWN[Math.floor(rand() * ZALGO_DOWN.length)];
    }
  }
  return out;
}

const SUPERSCRIPT_MAP: Record<string, string> = {
  a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ', i: 'ⁱ',
  j: 'ʲ', k: 'ᵏ', l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', q: 'q', r: 'ʳ',
  s: 'ˢ', t: 'ᵗ', u: 'ᵘ', v: 'ᵛ', w: 'ʷ', x: 'ˣ', y: 'ʸ', z: 'ᶻ',
  A: 'ᴬ', B: 'ᴮ', C: 'ᶜ', D: 'ᴰ', E: 'ᴱ', F: 'ᶠ', G: 'ᴳ', H: 'ᴴ', I: 'ᴵ',
  J: 'ᴶ', K: 'ᴷ', L: 'ᴸ', M: 'ᴹ', N: 'ᴺ', O: 'ᴼ', P: 'ᴾ', Q: 'Q', R: 'ᴿ',
  S: 'ˢ', T: 'ᵀ', U: 'ᵁ', V: 'ⱽ', W: 'ᵂ', X: 'ˣ', Y: 'ʸ', Z: 'ᶻ',
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶',
  '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
};

const SUBSCRIPT_MAP: Record<string, string> = {
  a: 'ₐ', e: 'ₑ', h: 'ₕ', i: 'ᵢ', j: 'ⱼ', k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ',
  o: 'ₒ', p: 'ₚ', r: 'ᵣ', s: 'ₛ', t: 'ₜ', u: 'ᵤ', v: 'ᵥ', x: 'ₓ',
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆',
  '7': '₇', '8': '₈', '9': '₉', '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎',
};

const SMALL_CAPS_MAP: Record<string, string> = {
  a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ғ', g: 'ɢ', h: 'ʜ', i: 'ɪ',
  j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ',
  s: 's', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ',
};

const UPSIDE_DOWN_MAP: Record<string, string> = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ',
  j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ',
  s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
  A: '∀', B: '𐐒', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: 'פ', H: 'H', I: 'I',
  J: 'ſ', K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Ό', R: 'ᴚ',
  S: 'S', T: '⊥', U: '∩', V: 'Λ', W: 'M', X: 'X', Y: '⅄', Z: 'Z',
  '0': '0', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9',
  '7': 'ㄥ', '8': '8', '9': '6', '.': '˙', ',': "'", '?': '¿', '!': '¡',
  '(': ')', ')': '(', '[': ']', ']': '[',
};

const BUBBLE_MAP: Record<string, string> = {};
'abcdefghijklmnopqrstuvwxyz'.split('').forEach((ch, idx) => {
  BUBBLE_MAP[ch] = String.fromCodePoint(0x24d0 + idx);
});
'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((ch, idx) => {
  BUBBLE_MAP[ch] = String.fromCodePoint(0x24b6 + idx);
});
'123456789'.split('').forEach((ch, idx) => {
  BUBBLE_MAP[ch] = String.fromCodePoint(0x2460 + idx);
});
BUBBLE_MAP['0'] = '⓪';

function mapChars(text: string, table: Record<string, string>, reverse = false): string {
  const arr = Array.from(text).map((ch) => table[ch] ?? ch);
  return reverse ? arr.reverse().join('') : arr.join('');
}

function toSmallCaps(text: string): string {
  return Array.from(text)
    .map((ch) => {
      const lower = ch.toLowerCase();
      if (ch === ch.toLowerCase() && SMALL_CAPS_MAP[lower]) return SMALL_CAPS_MAP[lower];
      return ch;
    })
    .join('');
}

function toFullwidth(text: string): string {
  return Array.from(text)
    .map((ch) => {
      const code = ch.codePointAt(0) ?? 0;
      if (ch === ' ') return '\u3000';
      if (code >= 0x21 && code <= 0x7e) return String.fromCodePoint(code + 0xfee0);
      return ch;
    })
    .join('');
}

function toStrikethrough(text: string): string {
  return Array.from(text)
    .map((ch) => (ch === '\n' ? ch : `${ch}\u0336`))
    .join('');
}

interface TinyStyle {
  id: string;
  label: string;
  tag: string;
  transform: (text: string) => string;
}

const TINY_STYLES: TinyStyle[] = [
  {
    id: 'small-caps',
    label: 'Small Caps',
    tag: 'Cleanest for bios',
    transform: toSmallCaps,
  },
  {
    id: 'superscript',
    label: 'Tiny Superscript',
    tag: 'Raised mini text',
    transform: (t) => mapChars(t, SUPERSCRIPT_MAP),
  },
  {
    id: 'subscript',
    label: 'Tiny Subscript',
    tag: 'Lowered mini text',
    transform: (t) => mapChars(t, SUBSCRIPT_MAP),
  },
  {
    id: 'strikethrough',
    label: 'Strikethrough Glitch',
    tag: 'Crossed overlay',
    transform: toStrikethrough,
  },
  {
    id: 'upside-down',
    label: 'Upside Down (Flipped)',
    tag: 'Reversed Unicode',
    transform: (t) => mapChars(t, UPSIDE_DOWN_MAP, true),
  },
  {
    id: 'fullwidth',
    label: 'Wide Vaporwave',
    tag: 'Spaced aesthetic',
    transform: toFullwidth,
  },
  {
    id: 'bubble',
    label: 'Circled Bubble',
    tag: 'Enclosed glyphs',
    transform: (t) => mapChars(t, BUBBLE_MAP),
  },
];

const FAVORITES_KEY = 'mtn_glitch_tiny_favorites_v1';

export default function GlitchTinyTextGeneratorWidget() {
  const [input, setInput] = useState('Modern Trends Now');
  const [intensity, setIntensity] = useState(3);
  const [useUp, setUseUp] = useState(true);
  const [useMid, setUseMid] = useState(false);
  const [useDown, setUseDown] = useState(true);
  const [seed, setSeed] = useState(2027);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewPlatform, setPreviewPlatform] = useState<'discord' | 'instagram' | 'x'>('discord');
  const [favorites, setFavorites] = useState<string[]>(['small-caps', 'superscript']);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(FAVORITES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setFavorites(parsed);
      }
    } catch {
      // Ignore storage access errors in private browsing
    }
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const glitchText = useMemo(
    () => generateZalgo(input, intensity, useUp, useMid, useDown, seed),
    [input, intensity, useUp, useMid, useDown, seed]
  );

  const tinyResults = useMemo(() => {
    const items = TINY_STYLES.map((style) => ({
      ...style,
      output: style.transform(input),
      isFav: favorites.includes(style.id),
    }));
    return items.sort((a, b) => Number(b.isFav) - Number(a.isFav));
  }, [input, favorites]);

  const handleCopy = async (id: string, value: string) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
    }
  };

  const glitchUtf16 = glitchText.length;
  const discordRemaining = 2000 - glitchUtf16;
  const isHeavyGlitch = intensity >= 6;
  const previewOutput = glitchText || 'Type something above';

  return (
    <div className="space-y-8">
      {/* Input Box */}
      <div className="rounded-3xl border border-white/10 bg-[#0b0e17] p-5 sm:p-7 shadow-2xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label
            htmlFor="glitch-tiny-input"
            className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold"
          >
            Enter Plain Text
          </label>
          <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
            <span>{Array.from(input).length} chars</span>
            <span className="text-slate-600">|</span>
            <button
              type="button"
              onClick={() => {
                setInput('Modern Trends Now');
                setIntensity(3);
                setUseUp(true);
                setUseMid(false);
                setUseDown(true);
                setSeed(2027);
              }}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-amber-300 transition"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>
        </div>

        <textarea
          id="glitch-tiny-input"
          rows={2}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a short username, bio line, or headline..."
          className="w-full rounded-2xl border border-white/15 bg-[#06080f] px-4 py-3.5 text-base sm:text-lg text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20 resize-y"
        />

        {/* Quick Sample Chips */}
        <div className="flex flex-wrap gap-2">
          {['Modern Trends Now', 'Hello Discord', 'System Error 404', 'Quiet Luxury'].map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => setInput(sample)}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-mono text-slate-300 hover:border-amber-400/50 hover:text-amber-300 transition"
            >
              {sample}
            </button>
          ))}
        </div>
      </div>

      {/* Section 1: Glitch / Zalgo Generator */}
      <div className="rounded-3xl border border-violet-400/25 bg-[#0b0e17] p-5 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-300 font-bold">
              <Sparkles className="h-4 w-4" />
              <span>Glitch / Zalgo Text Generator</span>
            </div>
            <p className="text-xs text-slate-400">
              Adjust combining diacritical mark intensity from subtle distortion to chaotic zalgo.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSeed((s) => s + 17)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-mono text-slate-200 hover:border-violet-400/50 hover:text-violet-300 transition"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Shuffle Pattern
            </button>
            <button
              type="button"
              onClick={() => handleCopy('zalgo', glitchText)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 px-4 py-2 text-xs font-mono font-black text-slate-950 transition"
            >
              {copiedId === 'zalgo' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedId === 'zalgo' ? 'Copied!' : 'Copy Glitch'}
            </button>
          </div>
        </div>

        {/* Glitch Output Box */}
        <div className="rounded-2xl border border-violet-400/20 bg-[#06080f] px-5 py-8 min-h-[116px] flex items-center justify-center text-center overflow-x-auto">
          <span className="text-xl sm:text-2xl text-white leading-relaxed break-words">
            {glitchText || 'Type text above to generate glitch characters'}
          </span>
        </div>

        {/* Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Sliders className="h-3.5 w-3.5 text-violet-300" />
                Intensity Level
              </span>
              <span className="font-bold text-amber-300">
                {intensity}/10 ({intensity <= 3 ? 'Clean' : intensity <= 5 ? 'Medium' : 'Extreme'})
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              aria-label="Glitch intensity level"
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="text-xs font-mono text-slate-300">Mark Direction</div>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Up (Top)', active: useUp, toggle: () => setUseUp((v) => !v) },
                { label: 'Mid (Strike)', active: useMid, toggle: () => setUseMid((v) => !v) },
                { label: 'Down (Drip)', active: useDown, toggle: () => setUseDown((v) => !v) },
              ].map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={btn.toggle}
                  className={`rounded-xl px-3 py-1.5 text-xs font-mono border transition ${
                    btn.active
                      ? 'border-violet-400 bg-violet-500/20 text-violet-200 font-bold'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* UTF-16 & Safety Meter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10 text-xs font-mono">
          <div className="text-slate-400">
            UTF-16 Code Units: <span className="text-white font-bold">{glitchUtf16}</span>
            <span className="mx-2 text-slate-600">|</span>
            Discord 2,000 limit:{' '}
            <span className={discordRemaining >= 0 ? 'text-emerald-300 font-bold' : 'text-rose-400 font-bold'}>
              {discordRemaining >= 0 ? `${discordRemaining} left` : `${Math.abs(discordRemaining)} over`}
            </span>
          </div>
          {isHeavyGlitch && (
            <div className="inline-flex items-center gap-1.5 text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Level 6+ may be clipped or auto-filtered by Discord/IG</span>
            </div>
          )}
        </div>
      </div>

      {/* Section 2: Tiny Text & Mini Unicode Styles */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-black text-white">
            Tiny Text, Small Caps &amp; Mini Unicode Styles
          </h2>
          <span className="text-[11px] font-mono text-slate-400">
            Star your favorites to pin them to the top
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tinyResults.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-white/10 bg-[#0b0e17] p-5 flex flex-col justify-between gap-4 hover:border-amber-400/40 transition"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleFavorite(item.id)}
                      aria-label={`Pin ${item.label}`}
                      className={`p-1 rounded-lg transition ${
                        item.isFav ? 'text-amber-400' : 'text-slate-600 hover:text-slate-300'
                      }`}
                    >
                      <Star className={`h-4 w-4 ${item.isFav ? 'fill-amber-400' : ''}`} />
                    </button>
                    <span className="text-xs font-mono font-bold text-white">{item.label}</span>
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-emerald-300">
                    {item.tag}
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#06080f] px-4 py-3 text-base sm:text-lg text-slate-100 break-words min-h-[52px] flex items-center">
                  {item.output || '...'}
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>{item.output.length} UTF-16 units</span>
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.output)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-400/10 hover:bg-amber-400/20 px-3 py-1.5 text-amber-300 font-bold transition"
                >
                  {copiedId === item.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedId === item.id ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Preview Card */}
      <div className="rounded-3xl border border-white/10 bg-[#0b0e17] p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-mono uppercase tracking-wider text-sky-300 font-bold">
            Live Glitch Preview
          </div>
          <div className="flex gap-2">
            {(['discord', 'instagram', 'x'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPreviewPlatform(p)}
                className={`rounded-lg px-3 py-1 text-[11px] font-mono uppercase border transition ${
                  previewPlatform === p
                    ? 'border-sky-400 bg-sky-500/20 text-sky-200 font-bold'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                }`}
              >
                {p === 'x' ? 'X / Twitter' : p}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#06080f] p-5 max-w-xl">
          {previewPlatform === 'discord' && (
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-full bg-violet-500/30 border border-violet-400/40 flex items-center justify-center text-xs font-mono font-bold text-violet-200 shrink-0">
                MT
              </div>
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-white">ModernTrends</span>
                  <span className="text-slate-500 font-mono">Today at 14:10</span>
                </div>
                <div className="text-sm text-slate-200 leading-relaxed break-words">
                  {previewOutput}
                </div>
              </div>
            </div>
          )}

          {previewPlatform === 'instagram' && (
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-gradient-to-tr from-amber-400 to-violet-500 p-[2px] shrink-0">
                  <div className="h-full w-full rounded-full bg-[#06080f] flex items-center justify-center text-xs font-mono font-bold text-white">
                    MT
                  </div>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">moderntrendsnow</div>
                  <div className="text-[11px] text-slate-400">Digital Creator</div>
                </div>
              </div>
              <div className="text-xs sm:text-sm text-slate-200 leading-relaxed break-words pt-1">
                {previewOutput}
              </div>
            </div>
          )}

          {previewPlatform === 'x' && (
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-full bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-xs font-mono font-bold text-sky-200 shrink-0">
                MT
              </div>
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-white">Modern Trends</span>
                  <span className="text-slate-500">@moderntrendsnow</span>
                </div>
                <div className="text-sm text-slate-200 leading-relaxed break-words">
                  {previewOutput}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
