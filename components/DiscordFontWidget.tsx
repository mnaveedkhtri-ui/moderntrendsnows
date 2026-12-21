'use client';

import React, { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Copy,
  Check,
  Star,
  Search,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Zap,
  RotateCcw,
  Eye,
  Code2,
  Type,
  ArrowRight,
} from 'lucide-react';

type FontCategory =
  | 'all'
  | 'favorites'
  | 'gothic'
  | 'freaky'
  | 'bubble'
  | 'bold_italic'
  | 'small'
  | 'numbers'
  | 'glitch'
  | 'frames';

type SafetyLevel = 'clean' | 'multi_byte' | 'mod_risk';

interface FontStyleDef {
  id: string;
  name: string;
  category: Exclude<FontCategory, 'all' | 'favorites'>;
  safety: SafetyLevel;
  safetyNote: string;
  tag?: string;
  transform: (text: string) => string;
}

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

function mapRange(
  text: string,
  upperStart?: number,
  lowerStart?: number,
  digitStart?: number,
  overrides: Record<string, string> = {}
): string {
  let out = '';
  for (const ch of text) {
    if (overrides[ch]) {
      out += overrides[ch];
      continue;
    }
    const ui = UPPER.indexOf(ch);
    if (ui !== -1 && upperStart !== undefined) {
      out += String.fromCodePoint(upperStart + ui);
      continue;
    }
    const li = LOWER.indexOf(ch);
    if (li !== -1 && lowerStart !== undefined) {
      out += String.fromCodePoint(lowerStart + li);
      continue;
    }
    const di = DIGITS.indexOf(ch);
    if (di !== -1 && digitStart !== undefined) {
      out += String.fromCodePoint(digitStart + di);
      continue;
    }
    out += ch;
  }
  return out;
}

function mapTable(text: string, upperMap: string, lowerMap?: string, digitMap?: string): string {
  const uArr = Array.from(upperMap);
  const lArr = lowerMap ? Array.from(lowerMap) : uArr;
  const dArr = digitMap ? Array.from(digitMap) : null;
  let out = '';
  for (const ch of text) {
    const ui = UPPER.indexOf(ch);
    if (ui !== -1 && uArr[ui]) {
      out += uArr[ui];
      continue;
    }
    const li = LOWER.indexOf(ch);
    if (li !== -1 && lArr[li]) {
      out += lArr[li];
      continue;
    }
    const di = DIGITS.indexOf(ch);
    if (di !== -1 && dArr && dArr[di]) {
      out += dArr[di];
      continue;
    }
    out += ch;
  }
  return out;
}

function addCombining(text: string, mark: string): string {
  let out = '';
  for (const ch of text) {
    if (ch === ' ' || ch === '\n') {
      out += ch;
    } else {
      out += ch + mark;
    }
  }
  return out;
}

function zalgoTransform(text: string, intensity: number): string {
  const up = ['\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311', '\u0306', '\u0310', '\u0352', '\u0357'];
  const mid = ['\u0315', '\u031b', '\u0340', '\u0341', '\u0358', '\u0321', '\u0322', '\u0334', '\u0335', '\u0336'];
  const down = ['\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u031d', '\u031e', '\u031f', '\u0320', '\u0324'];
  let out = '';
  let idx = 0;
  for (const ch of text) {
    idx += 1;
    if (ch === ' ' || ch === '\n') {
      out += ch;
      continue;
    }
    out += ch;
    for (let i = 0; i < intensity; i++) {
      out += up[(idx * 7 + i * 3) % up.length];
      if (i === 0) out += mid[(idx * 5 + i) % mid.length];
      out += down[(idx * 11 + i * 2) % down.length];
    }
  }
  return out;
}

const SMALL_CAPS_MAP = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘQʀꜱᴛᴜᴠᴡxʏᴢ';
const SUPERSCRIPT_UPPER = 'ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ';
const SUPERSCRIPT_LOWER = 'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ';
const SUPERSCRIPT_DIGITS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const SUBSCRIPT_DIGITS = '₀₁₂₃₄₅₆₇₈₉';
const FULLWIDTH_UPPER = 'ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ';
const FULLWIDTH_LOWER = 'ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ';
const FULLWIDTH_DIGITS = '０１２３４５６７８９';
const CIRCLED_UPPER = 'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ';
const CIRCLED_LOWER = 'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ';
const CIRCLED_DIGITS = '⓪①②③④⑤⑥⑦⑧⑨';
const DARK_BUBBLE_UPPER = '🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩';
const DARK_BUBBLE_DIGITS = '⓿❶❷❸❹❺❻❼❽❾';
const SQUARED_UPPER = '🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉';
const DARK_SQUARED_UPPER = '🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉';
const PARENTHESIZED_LOWER = '⒜⒝⒞⒟⒠⒡⒢⒣⒤⒥⒦⒧⒨⒩⒪⒫⒬⒭⒮⒯⒰⒱⒲⒳⒴⒵';
const UPSIDE_DOWN_MAP: Record<string, string> = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ı', j: 'ɾ',
  k: 'ʞ', l: 'ן', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ',
  u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
  A: '∀', B: 'ᗺ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: 'פ', H: 'H', I: 'I', J: 'ſ',
  K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Q', R: 'ᴚ', S: 'S', T: '⊥',
  U: '∩', V: 'Λ', W: 'M', X: 'X', Y: '⅄', Z: 'Z',
  '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6', '0': '0',
};

const FONT_STYLES: FontStyleDef[] = [
  // Gothic / Fraktur
  {
    id: 'bold-gothic',
    name: 'Bold Gothic (Old English)',
    category: 'gothic',
    safety: 'multi_byte',
    safetyNote: '2 UTF-16 units per letter',
    tag: 'Popular',
    transform: (t) => mapRange(t, 0x1d56c, 0x1d586),
  },
  {
    id: 'gothic-fraktur',
    name: 'Classic Gothic / Fraktur',
    category: 'gothic',
    safety: 'multi_byte',
    safetyNote: '2 UTF-16 units per letter',
    transform: (t) =>
      mapRange(t, 0x1d504, 0x1d51e, undefined, {
        C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ',
      }),
  },
  {
    id: 'double-struck',
    name: 'Double-Struck Outline',
    category: 'gothic',
    safety: 'multi_byte',
    safetyNote: '2 UTF-16 units per letter',
    transform: (t) =>
      mapRange(t, 0x1d538, 0x1d552, 0x1d7d8, {
        C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ',
      }),
  },

  // Freaky / Cursive / Script
  {
    id: 'freaky-bold-script',
    name: 'Freaky Bold Cursive',
    category: 'freaky',
    safety: 'multi_byte',
    safetyNote: '2 UTF-16 units per letter',
    tag: 'Viral',
    transform: (t) => mapRange(t, 0x1d4d0, 0x1d4ea),
  },
  {
    id: 'script-cursive',
    name: 'Elegant Script Cursive',
    category: 'freaky',
    safety: 'multi_byte',
    safetyNote: '2 UTF-16 units per letter',
    transform: (t) =>
      mapRange(t, 0x1d49c, 0x1d4b6, undefined, {
        B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ',
        e: 'ℯ', g: 'ℊ', o: 'ℴ',
      }),
  },
  {
    id: 'spaced-freaky',
    name: 'Spaced Vaporwave Aesthetic',
    category: 'freaky',
    safety: 'clean',
    safetyNote: 'Single codepoint, Discord safe',
    transform: (t) => mapTable(t, FULLWIDTH_UPPER, FULLWIDTH_LOWER, FULLWIDTH_DIGITS),
  },
  {
    id: 'upside-down',
    name: 'Upside Down / Flipped',
    category: 'freaky',
    safety: 'clean',
    safetyNote: 'Reverses character order',
    transform: (t) =>
      Array.from(t)
        .reverse()
        .map((c) => UPSIDE_DOWN_MAP[c] || c)
        .join(''),
  },

  // Bold & Italic
  {
    id: 'sans-bold',
    name: 'Bold Sans (Discord Clean)',
    category: 'bold_italic',
    safety: 'multi_byte',
    safetyNote: '2 UTF-16 units per letter',
    tag: 'Top Pick',
    transform: (t) => mapRange(t, 0x1d5d4, 0x1d5ee, 0x1d7ec),
  },
  {
    id: 'sans-italic',
    name: 'Italic Sans',
    category: 'bold_italic',
    safety: 'multi_byte',
    safetyNote: '2 UTF-16 units per letter',
    transform: (t) => mapRange(t, 0x1d608, 0x1d622),
  },
  {
    id: 'sans-bold-italic',
    name: 'Bold Italic Sans',
    category: 'bold_italic',
    safety: 'multi_byte',
    safetyNote: '2 UTF-16 units per letter',
    transform: (t) => mapRange(t, 0x1d63c, 0x1d656),
  },
  {
    id: 'serif-bold',
    name: 'Bold Serif',
    category: 'bold_italic',
    safety: 'multi_byte',
    safetyNote: '2 UTF-16 units per letter',
    transform: (t) => mapRange(t, 0x1d400, 0x1d41a, 0x1d7ce),
  },
  {
    id: 'serif-italic',
    name: 'Italic Serif',
    category: 'bold_italic',
    safety: 'multi_byte',
    safetyNote: '2 UTF-16 units per letter',
    transform: (t) => mapRange(t, 0x1d434, 0x1d44e, undefined, { h: 'ℎ' }),
  },
  {
    id: 'monospace',
    name: 'Monospace / Terminal',
    category: 'bold_italic',
    safety: 'multi_byte',
    safetyNote: '2 UTF-16 units per letter',
    transform: (t) => mapRange(t, 0x1d670, 0x1d68a, 0x1d7f6),
  },

  // Bubble & Squared
  {
    id: 'bubble-light',
    name: 'Bubble / Circled Text',
    category: 'bubble',
    safety: 'clean',
    safetyNote: '1 UTF-16 unit, great for bios',
    tag: 'Popular',
    transform: (t) => mapTable(t, CIRCLED_UPPER, CIRCLED_LOWER, CIRCLED_DIGITS),
  },
  {
    id: 'bubble-dark',
    name: 'Dark Filled Bubble',
    category: 'bubble',
    safety: 'multi_byte',
    safetyNote: '2 UTF-16 units per letter',
    transform: (t) => mapTable(t, DARK_BUBBLE_UPPER, DARK_BUBBLE_UPPER, DARK_BUBBLE_DIGITS),
  },
  {
    id: 'squared-light',
    name: 'Outlined Box / Square',
    category: 'bubble',
    safety: 'multi_byte',
    safetyNote: '2 UTF-16 units per letter',
    transform: (t) => mapTable(t, SQUARED_UPPER, SQUARED_UPPER),
  },
  {
    id: 'squared-dark',
    name: 'Solid Dark Block',
    category: 'bubble',
    safety: 'multi_byte',
    safetyNote: '2 UTF-16 units per letter',
    transform: (t) => mapTable(t, DARK_SQUARED_UPPER, DARK_SQUARED_UPPER),
  },
  {
    id: 'parenthesized',
    name: 'Parenthesized Letters',
    category: 'bubble',
    safety: 'clean',
    safetyNote: '1 UTF-16 unit, clean spacing',
    transform: (t) => mapTable(t, PARENTHESIZED_LOWER, PARENTHESIZED_LOWER),
  },

  // Small / Tiny
  {
    id: 'small-caps',
    name: 'Small Caps (Best Compatibility)',
    category: 'small',
    safety: 'clean',
    safetyNote: '1 UTF-16 unit, best mobile support',
    tag: 'Safest',
    transform: (t) => mapTable(t, SMALL_CAPS_MAP, SMALL_CAPS_MAP),
  },
  {
    id: 'tiny-superscript',
    name: 'Tiny Superscript',
    category: 'small',
    safety: 'clean',
    safetyNote: '1 UTF-16 unit, great for tags',
    transform: (t) => mapTable(t, SUPERSCRIPT_UPPER, SUPERSCRIPT_LOWER, SUPERSCRIPT_DIGITS),
  },

  // Numbers
  {
    id: 'bold-digits',
    name: 'Bold Sans Numbers',
    category: 'numbers',
    safety: 'multi_byte',
    safetyNote: 'Mathematical digit block',
    transform: (t) => mapRange(t, 0x1d5d4, 0x1d5ee, 0x1d7ec),
  },
  {
    id: 'double-digits',
    name: 'Double-Struck Numbers',
    category: 'numbers',
    safety: 'multi_byte',
    safetyNote: 'Outline digit glyphs',
    transform: (t) => mapRange(t, 0x1d538, 0x1d552, 0x1d7d8, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' }),
  },
  {
    id: 'circled-digits',
    name: 'Circled Numbers (①②③)',
    category: 'numbers',
    safety: 'clean',
    safetyNote: '1 UTF-16 unit, clean badges',
    transform: (t) => mapTable(t, CIRCLED_UPPER, CIRCLED_LOWER, CIRCLED_DIGITS),
  },
  {
    id: 'subscript-digits',
    name: 'Subscript Numbers (₀₁₂₃)',
    category: 'numbers',
    safety: 'clean',
    safetyNote: '1 UTF-16 unit',
    transform: (t) => mapTable(t, SMALL_CAPS_MAP, SMALL_CAPS_MAP, SUBSCRIPT_DIGITS),
  },

  // Glitch / Zalgo
  {
    id: 'slash-strike',
    name: 'Diagonal Slash Overlay',
    category: 'glitch',
    safety: 'mod_risk',
    safetyNote: 'Combining mark (may be flagged)',
    transform: (t) => addCombining(t, '\u0336'),
  },
  {
    id: 'underline-unicode',
    name: 'Unicode Underline',
    category: 'glitch',
    safety: 'mod_risk',
    safetyNote: 'Combining mark, doubles length',
    transform: (t) => addCombining(t, '\u0332'),
  },
  {
    id: 'zalgo-mild',
    name: 'Mild Glitch / Cursed (Chat Safe)',
    category: 'glitch',
    safety: 'mod_risk',
    safetyNote: 'Auto-mod bots may trim Zalgo',
    transform: (t) => zalgoTransform(t, 1),
  },
  {
    id: 'zalgo-heavy',
    name: 'Heavy Zalgo (Extreme Glitch)',
    category: 'glitch',
    safety: 'mod_risk',
    safetyNote: 'Clips line height in profiles',
    transform: (t) => zalgoTransform(t, 3),
  },

  // Aesthetic Frames
  {
    id: 'frame-sparkle',
    name: 'Sparkle Brackets Frame',
    category: 'frames',
    safety: 'multi_byte',
    safetyNote: 'Decorative bio & server title',
    transform: (t) => `✧･ﾟ: * ${mapRange(t, 0x1d5d4, 0x1d5ee, 0x1d7ec)} *:･ﾟ✧`,
  },
  {
    id: 'frame-jp',
    name: 'Minimalist Corner Brackets',
    category: 'frames',
    safety: 'clean',
    safetyNote: 'Clean channel & role name',
    tag: 'Channel Pick',
    transform: (t) => `『 ${mapTable(t, SMALL_CAPS_MAP, SMALL_CAPS_MAP)} 』`,
  },
  {
    id: 'frame-star',
    name: 'Midnight Star Divider',
    category: 'frames',
    safety: 'multi_byte',
    safetyNote: 'Profile header wrapper',
    transform: (t) => `★彡 ${mapRange(t, 0x1d4d0, 0x1d4ea)} 彡★`,
  },
  {
    id: 'frame-arrows',
    name: 'Esports Tag Frame',
    category: 'frames',
    safety: 'clean',
    safetyNote: 'Crisp clan / nickname tag',
    transform: (t) => `« ${mapRange(t, 0x1d5d4, 0x1d5ee, 0x1d7ec)} »`,
  },
];

const CATEGORY_TABS: { id: FontCategory; label: string }[] = [
  { id: 'all', label: 'All Styles' },
  { id: 'favorites', label: 'Starred' },
  { id: 'gothic', label: 'Gothic' },
  { id: 'freaky', label: 'Freaky & Cursive' },
  { id: 'bold_italic', label: 'Bold & Italic' },
  { id: 'bubble', label: 'Bubble & Box' },
  { id: 'small', label: 'Small & Tiny' },
  { id: 'numbers', label: 'Numbers' },
  { id: 'glitch', label: 'Glitch & Zalgo' },
  { id: 'frames', label: 'Frames' },
];

const MARKDOWN_PRESETS = [
  { label: 'Bold', syntax: (s: string) => `**${s}**`, desc: 'Ctrl+B / Cmd+B' },
  { label: 'Italic', syntax: (s: string) => `*${s}*`, desc: 'Ctrl+I / Cmd+I' },
  { label: 'Bold + Italic', syntax: (s: string) => `***${s}***`, desc: 'Strong emphasis' },
  { label: 'Underline', syntax: (s: string) => `__${s}__`, desc: 'Clean highlight' },
  { label: 'Strikethrough', syntax: (s: string) => `~~${s}~~`, desc: 'Crossed out' },
  { label: 'Spoiler', syntax: (s: string) => `||${s}||`, desc: 'Click to reveal' },
  { label: 'Subtext (Small)', syntax: (s: string) => `-# ${s}`, desc: 'Tiny gray footer' },
  { label: 'Big Heading', syntax: (s: string) => `# ${s}`, desc: 'Server announcements' },
  { label: 'Quote Block', syntax: (s: string) => `> ${s}`, desc: 'Indented reply' },
  { label: 'Inline Code', syntax: (s: string) => `\`${s}\``, desc: 'Monospace pill' },
  { label: 'Color Block (ANSI)', syntax: (s: string) => `\`\`\`fix\n${s}\n\`\`\``, desc: 'Yellow/amber block' },
];

function getCodePointCount(str: string): number {
  return Array.from(str).length;
}

export default function DiscordFontWidget() {
  const [mode, setMode] = useState<'unicode' | 'markdown'>('unicode');
  const [inputText, setInputText] = useState('Modern Gamer 2026');
  const [category, setCategory] = useState<FontCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [previewText, setPreviewText] = useState('𝐌𝐨𝐝𝐞𝐫𝐧 𝐆𝐚𝐦𝐞𝐫 𝟐𝟎𝟐𝟔');
  const [previewName, setPreviewName] = useState('Bold Serif');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('mtn_discord_font_favs');
      if (saved) setFavorites(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('mtn_discord_font_favs', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleCopy = async (id: string, value: string, label?: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      if (label) {
        setPreviewText(value);
        setPreviewName(label);
      }
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1600);
    } catch {
      // fallback
    }
  };

  const activeText = inputText.trim().length > 0 ? inputText : 'Modern Gamer 2026';

  const filteredStyles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FONT_STYLES.filter((style) => {
      if (category === 'favorites' && !favorites.includes(style.id)) return false;
      if (category !== 'all' && category !== 'favorites' && style.category !== category) return false;
      if (q && !style.name.toLowerCase().includes(q) && !style.category.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [category, searchQuery, favorites]);

  const utf16Units = previewText.length;
  const codePoints = getCodePointCount(previewText);
  const fitsDisplayName = utf16Units <= 32;

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0b0e17] p-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode('unicode')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
              mode === 'unicode'
                ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            <Type className="h-4 w-4" />
            Unicode Fonts ({FONT_STYLES.length}+ Styles)
          </button>
          <button
            type="button"
            onClick={() => setMode('markdown')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
              mode === 'markdown'
                ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            <Code2 className="h-4 w-4" />
            Discord Markdown Builder
          </button>
        </div>

        <Link
          href="/tools/invisible-character"
          className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/20 transition"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Need a Blank Name?
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Input + Live Discord Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="discord-font-input" className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
              Type Your Text
            </label>
            <button
              type="button"
              onClick={() => setInputText('')}
              className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-white transition"
            >
              <RotateCcw className="h-3 w-3" />
              Clear
            </button>
          </div>
          <textarea
            id="discord-font-input"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={3}
            placeholder="Type your Discord name, bio, or server channel..."
            className="w-full rounded-xl border border-white/15 bg-[#06080f] px-4 py-3 text-base text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
            <span>Plain length: <strong className="text-white">{activeText.length}</strong> chars</span>
            <span className="text-emerald-300">100% browser-side, zero uploads</span>
          </div>
        </div>

        {/* Live Discord Dark-Mode Card Preview */}
        <div className="lg:col-span-5 rounded-2xl border border-indigo-400/25 bg-[#1e1f22] p-4 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 text-indigo-300 font-bold uppercase tracking-wider">
              <Eye className="h-3.5 w-3.5" />
              Live Discord Preview
            </span>
            <span className="text-slate-400 truncate max-w-[140px]">{previewName}</span>
          </div>

          <div className="rounded-xl bg-[#2b2d31] p-3.5 border border-white/5 space-y-2">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-emerald-400 flex items-center justify-center text-white font-black text-sm shrink-0">
                M
              </div>
              <div className="min-w-0">
                <div className="text-white font-bold text-base truncate">{previewText}</div>
                <div className="text-[11px] text-slate-400 font-mono">@modern_gamer</div>
              </div>
            </div>
            <div className="pt-2 border-t border-white/5 text-xs text-slate-300 leading-relaxed break-words">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5 font-mono">About Me / Chat</span>
              {previewText}
            </div>
          </div>

          {/* UTF-16 Display Name Meter */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className={fitsDisplayName ? 'text-emerald-300' : 'text-rose-400 font-bold'}>
                {fitsDisplayName ? 'Fits 32-char Display Name' : 'Exceeds 32 UTF-16 limit!'}
              </span>
              <span className="text-slate-300">
                {utf16Units}/32 UTF-16 ({codePoints} glyphs)
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-black/40 overflow-hidden">
              <div
                className={`h-full transition-all ${fitsDisplayName ? 'bg-emerald-400' : 'bg-rose-500'}`}
                style={{ width: `${Math.min(100, (utf16Units / 32) * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {mode === 'unicode' ? (
        <div className="space-y-4">
          {/* Category Filter & Search */}
          <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORY_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    category === tab.id
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50'
                      : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                  {tab.id === 'favorites' && favorites.length > 0 ? ` (${favorites.length})` : ''}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-60 shrink-0">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter styles..."
                className="w-full rounded-lg border border-white/10 bg-[#0b0e17] pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Styles Grid */}
          {filteredStyles.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-8 text-center text-sm text-slate-400">
              No styles match this filter yet. Star any style to save it here, or switch to All Styles.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredStyles.map((style) => {
                const converted = style.transform(activeText);
                const units = converted.length;
                const glyphs = getCodePointCount(converted);
                const isFav = favorites.includes(style.id);
                const isCopied = copiedId === style.id;
                const isOver32 = units > 32;

                return (
                  <div
                    key={style.id}
                    className="group rounded-2xl border border-white/10 bg-[#0b0e17] hover:border-emerald-400/40 p-4 transition flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-200">{style.name}</span>
                          {style.tag && (
                            <span className="rounded-md bg-amber-400/15 border border-amber-400/30 px-1.5 py-0.5 text-[10px] font-mono text-amber-300">
                              {style.tag}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                          {style.safety === 'clean' && (
                            <span className="inline-flex items-center gap-1 text-emerald-300">
                              <ShieldCheck className="h-3 w-3" />
                              Clean 1x Unit
                            </span>
                          )}
                          {style.safety === 'multi_byte' && (
                            <span className="inline-flex items-center gap-1 text-sky-300">
                              <Zap className="h-3 w-3" />
                              {units} UTF-16 ({glyphs} chars)
                            </span>
                          )}
                          {style.safety === 'mod_risk' && (
                            <span className="inline-flex items-center gap-1 text-amber-300">
                              <AlertTriangle className="h-3 w-3" />
                              Mod-Bot / Clipping Risk
                            </span>
                          )}
                          {isOver32 && (
                            <span className="text-rose-400">&gt;32 name limit</span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleFavorite(style.id)}
                        aria-label={isFav ? 'Remove favorite' : 'Star style'}
                        className={`p-1.5 rounded-lg border transition ${
                          isFav
                            ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                            : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                        }`}
                      >
                        <Star className={`h-3.5 w-3.5 ${isFav ? 'fill-amber-300' : ''}`} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setPreviewText(converted);
                        setPreviewName(style.name);
                      }}
                      className="text-left rounded-xl bg-[#06080f] border border-white/5 px-3.5 py-2.5 text-base sm:text-lg text-white break-words hover:border-indigo-400/40 transition min-h-[50px]"
                      title="Click to preview in Discord card"
                    >
                      {converted}
                    </button>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-500 truncate">{style.safetyNote}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(style.id, converted, style.name)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition shrink-0 ${
                          isCopied
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-white/10 text-white hover:bg-emerald-500 hover:text-slate-950'
                        }`}
                      >
                        {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        {isCopied ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Native Discord Markdown Builder */
        <div className="space-y-3">
          <div className="rounded-xl border border-amber-400/25 bg-amber-400/5 px-4 py-3 text-xs sm:text-sm text-amber-200">
            <strong>Best Practice for Chat Messages:</strong> Native Discord Markdown stays 100% searchable, supports screen readers properly, and never breaks character limits.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {MARKDOWN_PRESETS.map((preset) => {
              const snippet = preset.syntax(activeText);
              const isCopied = copiedId === `md-${preset.label}`;
              return (
                <div
                  key={preset.label}
                  className="rounded-2xl border border-white/10 bg-[#0b0e17] p-4 flex flex-col justify-between gap-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{preset.label}</span>
                    <span className="text-[10px] font-mono text-slate-400">{preset.desc}</span>
                  </div>
                  <code className="rounded-lg bg-[#06080f] border border-white/5 px-3 py-2 text-xs sm:text-sm text-emerald-300 font-mono whitespace-pre-wrap break-words">
                    {snippet}
                  </code>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopy(`md-${preset.label}`, snippet)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                        isCopied
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-white/10 text-white hover:bg-amber-400 hover:text-slate-950'
                      }`}
                    >
                      {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {isCopied ? 'Copied!' : 'Copy Markdown'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
