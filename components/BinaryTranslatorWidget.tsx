'use client';

import React, { useMemo, useState, useRef } from 'react';
import {
  Copy,
  Check,
  ArrowLeftRight,
  Download,
  Upload,
  RotateCcw,
  Binary,
  AlertCircle,
} from 'lucide-react';

type Mode = 'text-to-binary' | 'binary-to-text';
type Separator = 'space' | 'none' | 'comma' | 'prefix';

interface ByteDetail {
  char: string;
  label: string;
  dec: number;
  hex: string;
  oct: string;
  bin: string;
}

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];

function encodeUtf8Bytes(text: string): number[] {
  const encoder = new TextEncoder();
  return Array.from(encoder.encode(text));
}

function formatBinaryBytes(bytes: number[], sep: Separator, bits: 7 | 8): string {
  const formatted = bytes.map((b) => {
    const raw = b.toString(2).padStart(bits, '0');
    return sep === 'prefix' ? `0b${raw}` : raw;
  });
  if (sep === 'none') return formatted.join('');
  if (sep === 'comma') return formatted.join(', ');
  return formatted.join(' ');
}

function parseBinaryInput(raw: string): { bytes: number[]; error: string | null } {
  const cleaned = raw
    .replace(/0b/gi, '')
    .replace(/[,;\n\r\t]+/g, ' ')
    .trim();

  if (!cleaned) return { bytes: [], error: null };

  // Reject characters other than 0, 1, and spaces
  if (/[^01\s]/.test(cleaned)) {
    return {
      bytes: [],
      error: 'Binary input should only contain 0s, 1s, spaces, commas, or 0b prefixes.',
    };
  }

  let chunks: string[];
  if (cleaned.includes(' ')) {
    chunks = cleaned.split(/\s+/).filter(Boolean);
  } else {
    // Unspaced stream: split into 8-bit chunks (or 7-bit if exact multiple of 7 and not 8)
    const size = cleaned.length % 8 === 0 ? 8 : cleaned.length % 7 === 0 ? 7 : 8;
    chunks = cleaned.match(new RegExp(`.{1,${size}}`, 'g')) ?? [];
  }

  const bytes: number[] = [];
  for (const ch of chunks) {
    if (ch.length > 8) {
      return {
        bytes: [],
        error: `Chunk "${ch}" is longer than 8 bits. Separate bytes with spaces or commas.`,
      };
    }
    const val = parseInt(ch, 2);
    if (Number.isNaN(val) || val < 0 || val > 255) {
      return { bytes: [], error: `Invalid binary byte: "${ch}".` };
    }
    bytes.push(val);
  }
  return { bytes, error: null };
}

function decodeUtf8Bytes(bytes: number[]): string {
  if (!bytes.length) return '';
  try {
    const decoder = new TextDecoder('utf-8', { fatal: false });
    return decoder.decode(new Uint8Array(bytes));
  } catch {
    return bytes.map((b) => String.fromCharCode(b)).join('');
  }
}

function safeDisplayLabel(dec: number): string {
  if (dec === 32) return 'SPACE';
  if (dec === 10) return 'LF (\\n)';
  if (dec === 9) return 'TAB';
  if (dec < 32 || dec === 127) return `CTRL(${dec})`;
  if (dec > 127) return 'UTF-8';
  return String.fromCharCode(dec);
}

const SAMPLES: { label: string; mode: Mode; value: string }[] = [
  { label: 'Hello World', mode: 'text-to-binary', value: 'Hello World' },
  { label: 'SOS', mode: 'text-to-binary', value: 'SOS' },
  { label: 'Hi (Binary)', mode: 'binary-to-text', value: '01001000 01101001' },
  { label: '2027', mode: 'text-to-binary', value: '2027' },
  { label: 'Binary: Love', mode: 'binary-to-text', value: '01001100 01101111 01110110 01100101' },
];

export default function BinaryTranslatorWidget() {
  const [mode, setMode] = useState<Mode>('text-to-binary');
  const [input, setInput] = useState('Hello World');
  const [separator, setSeparator] = useState<Separator>('space');
  const [bits, setBits] = useState<7 | 8>(8);
  const [autoDetect, setAutoDetect] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedByteIdx, setSelectedByteIdx] = useState<number>(0);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const effectiveMode: Mode = useMemo(() => {
    if (!autoDetect) return mode;
    const t = input.trim();
    if (!t) return mode;
    const looksLikeBinary = /^(?:0b)?[01]{4,}(?:[\s,;]+(?:0b)?[01]+)*$/i.test(t);
    return looksLikeBinary ? 'binary-to-text' : 'text-to-binary';
  }, [autoDetect, mode, input]);

  const result = useMemo(() => {
    if (effectiveMode === 'text-to-binary') {
      const bytes = encodeUtf8Bytes(input);
      return {
        bytes,
        error: null as string | null,
        primaryOutput: formatBinaryBytes(bytes, separator, bits),
        textOutput: input,
      };
    }
    const parsed = parseBinaryInput(input);
    const decoded = decodeUtf8Bytes(parsed.bytes);
    return {
      bytes: parsed.bytes,
      error: parsed.error,
      primaryOutput: decoded,
      textOutput: decoded,
    };
  }, [effectiveMode, input, separator, bits]);

  const byteDetails: ByteDetail[] = useMemo(() => {
    return result.bytes.slice(0, 48).map((dec) => ({
      char: dec >= 32 && dec <= 126 ? String.fromCharCode(dec) : '',
      label: safeDisplayLabel(dec),
      dec,
      hex: dec.toString(16).toUpperCase().padStart(2, '0'),
      oct: dec.toString(8).padStart(3, '0'),
      bin: dec.toString(2).padStart(8, '0'),
    }));
  }, [result.bytes]);

  const hexOutput = useMemo(
    () => result.bytes.map((b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' '),
    [result.bytes]
  );
  const decOutput = useMemo(() => result.bytes.join(' '), [result.bytes]);
  const octOutput = useMemo(
    () => result.bytes.map((b) => b.toString(8).padStart(3, '0')).join(' '),
    [result.bytes]
  );

  const activeByte = byteDetails[Math.min(selectedByteIdx, Math.max(0, byteDetails.length - 1))] ?? null;

  const handleCopy = async (id: string, value: string) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      setCopiedId(null);
    }
  };

  const handleSwap = () => {
    if (!result.primaryOutput) return;
    const nextMode: Mode = effectiveMode === 'text-to-binary' ? 'binary-to-text' : 'text-to-binary';
    setMode(nextMode);
    setInput(result.primaryOutput);
    setSelectedByteIdx(0);
  };

  const handleDownload = () => {
    if (!result.primaryOutput) return;
    const blob = new Blob([result.primaryOutput], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = effectiveMode === 'text-to-binary' ? 'binary-output.txt' : 'decoded-text.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setInput(content.slice(0, 12000));
      setSelectedByteIdx(0);
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-8">
      {/* Main Translator Panel */}
      <div className="rounded-3xl border border-white/10 bg-[#0b0e17] p-5 sm:p-7 shadow-2xl space-y-5">
        {/* Top Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-xl border border-white/10 bg-[#06080f] p-1">
            <button
              type="button"
              onClick={() => {
                setAutoDetect(false);
                setMode('text-to-binary');
              }}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-mono transition ${
                effectiveMode === 'text-to-binary'
                  ? 'bg-emerald-400 text-slate-950 font-black'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Text &rarr; Binary
            </button>
            <button
              type="button"
              onClick={() => {
                setAutoDetect(false);
                setMode('binary-to-text');
              }}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-mono transition ${
                effectiveMode === 'binary-to-text'
                  ? 'bg-sky-400 text-slate-950 font-black'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Binary &rarr; Text
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => setAutoDetect((v) => !v)}
              className={`rounded-lg border px-2.5 py-1.5 transition ${
                autoDetect
                  ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300 font-bold'
                  : 'border-white/10 bg-white/5 text-slate-400'
              }`}
            >
              Auto-Detect: {autoDetect ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={handleSwap}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 hover:border-amber-400/50 hover:text-amber-300 px-3 py-1.5 text-slate-200 transition"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              Swap
            </button>
            <button
              type="button"
              onClick={() => {
                setInput('');
                setSelectedByteIdx(0);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 hover:text-white px-2.5 py-1.5 text-slate-400 transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear
            </button>
          </div>
        </div>

        {/* Input / Output Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <label htmlFor="binary-input" className="text-amber-300 font-bold uppercase tracking-wider">
                {effectiveMode === 'text-to-binary' ? 'Input Text (ASCII / UTF-8)' : 'Input Binary Code (0s & 1s)'}
              </label>
              <div className="flex items-center gap-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept=".txt,.csv,.md"
                  onChange={handleUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-amber-300 transition"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Upload .txt
                </button>
              </div>
            </div>
            <textarea
              id="binary-input"
              rows={5}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setSelectedByteIdx(0);
              }}
              placeholder={
                effectiveMode === 'text-to-binary'
                  ? 'Type any word, sentence, or emoji...'
                  : 'Paste binary bytes like 01001000 01101001...'
              }
              className="w-full rounded-2xl border border-white/15 bg-[#06080f] p-4 font-mono text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20 resize-y"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="text-emerald-300 font-bold uppercase tracking-wider">
                {effectiveMode === 'text-to-binary' ? 'Binary Output' : 'Decoded ASCII / UTF-8 Text'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-emerald-300 transition"
                >
                  <Download className="h-3.5 w-3.5" />
                  .txt
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy('primary', result.primaryOutput)}
                  className="inline-flex items-center gap-1 rounded-lg bg-amber-400 hover:bg-amber-300 px-3 py-1 text-slate-950 font-black transition"
                >
                  {copiedId === 'primary' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedId === 'primary' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-400/25 bg-[#06080f] p-4 min-h-[138px] font-mono text-sm text-emerald-200 break-words whitespace-pre-wrap">
              {result.error ? (
                <div className="flex items-start gap-2 text-rose-300">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{result.error}</span>
                </div>
              ) : (
                result.primaryOutput || <span className="text-slate-500">Output appears instantly here...</span>
              )}
            </div>
          </div>
        </div>

        {/* Formatting Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-400">Samples:</span>
            {SAMPLES.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => {
                  setMode(s.mode);
                  setInput(s.value);
                  setSelectedByteIdx(0);
                }}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-slate-300 hover:border-amber-400/50 hover:text-amber-300 transition"
              >
                {s.label}
              </button>
            ))}
          </div>

          {effectiveMode === 'text-to-binary' && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400">Format:</span>
              {([
                { id: 'space', label: 'Spaces' },
                { id: 'none', label: 'Compact' },
                { id: 'comma', label: 'Comma' },
                { id: 'prefix', label: '0b Prefix' },
              ] as const).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSeparator(opt.id)}
                  className={`rounded-lg px-2.5 py-1 border transition ${
                    separator === opt.id
                      ? 'border-amber-400 bg-amber-400/15 text-amber-300 font-bold'
                      : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setBits((b) => (b === 8 ? 7 : 8))}
                className="rounded-lg border border-sky-400/40 bg-sky-500/10 px-2.5 py-1 text-sky-300 font-bold"
              >
                {bits}-bit
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Multi-Base Output Cards (Hex / Decimal / Octal) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { id: 'hex', label: 'Hexadecimal (Base-16)', value: hexOutput, accent: 'text-sky-300' },
          { id: 'dec', label: 'Decimal / ASCII (Base-10)', value: decOutput, accent: 'text-amber-300' },
          { id: 'oct', label: 'Octal (Base-8)', value: octOutput, accent: 'text-violet-300' },
        ].map((card) => (
          <div key={card.id} className="rounded-2xl border border-white/10 bg-[#0b0e17] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className={`${card.accent} font-bold uppercase tracking-wider`}>{card.label}</span>
              <button
                type="button"
                onClick={() => handleCopy(card.id, card.value)}
                className="text-slate-400 hover:text-white inline-flex items-center gap-1 transition"
              >
                {copiedId === card.id ? <Check className="h-3 w-3 text-emerald-300" /> : <Copy className="h-3 w-3" />}
                {copiedId === card.id ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#06080f] px-3 py-2.5 font-mono text-xs text-slate-200 break-words min-h-[44px]">
              {card.value || '...'}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive 8-Bit Weight Visualizer (Unique Advantage Over RapidTables) */}
      {activeByte && (
        <div className="rounded-3xl border border-emerald-400/25 bg-[#0b0e17] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
                <Binary className="h-4 w-4" />
                <span>Interactive 8-Bit Weight Inspector</span>
              </div>
              <p className="text-xs text-slate-400">
                Click any byte chip below to see exactly which binary place values add up to its ASCII code.
              </p>
            </div>
            <div className="text-xs font-mono text-slate-300">
              {result.bytes.length} byte{result.bytes.length === 1 ? '' : 's'} ({result.bytes.length * 8} bits)
            </div>
          </div>

          {/* Clickable Byte Chips */}
          <div className="flex flex-wrap gap-2">
            {byteDetails.map((b, i) => (
              <button
                key={`${b.bin}-${i}`}
                type="button"
                onClick={() => setSelectedByteIdx(i)}
                className={`rounded-xl border px-3 py-1.5 font-mono text-xs transition ${
                  i === Math.min(selectedByteIdx, byteDetails.length - 1)
                    ? 'border-emerald-400 bg-emerald-400/20 text-white font-bold'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/30'
                }`}
              >
                <span className="text-amber-300">{b.label}</span>
                <span className="mx-1.5 text-slate-600">|</span>
                <span>{b.dec}</span>
              </button>
            ))}
          </div>

          {/* 8-Bit Switch Grid */}
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
            {BIT_WEIGHTS.map((weight, bitIdx) => {
              const isOn = activeByte.bin[bitIdx] === '1';
              return (
                <div
                  key={weight}
                  className={`rounded-2xl border p-3 text-center font-mono transition ${
                    isOn
                      ? 'border-emerald-400 bg-emerald-500/20 text-white'
                      : 'border-white/10 bg-[#06080f] text-slate-500'
                  }`}
                >
                  <div className="text-[10px] text-slate-400 mb-1">{weight}</div>
                  <div className={`text-xl font-black ${isOn ? 'text-emerald-300' : 'text-slate-600'}`}>
                    {isOn ? '1' : '0'}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sum Equation */}
          <div className="rounded-xl border border-white/10 bg-[#06080f] px-4 py-3 text-xs sm:text-sm font-mono text-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-amber-300 font-bold">{activeByte.label}</span>
              <span className="mx-2 text-slate-500">=</span>
              <span>
                {BIT_WEIGHTS.filter((_, i) => activeByte.bin[i] === '1').join(' + ') || '0'}
              </span>
              <span className="mx-2 text-slate-500">=</span>
              <span className="text-emerald-300 font-bold">{activeByte.dec}</span>
              <span className="ml-3 text-slate-400">(0x{activeByte.hex} / 0o{activeByte.oct})</span>
            </div>
            <div className="text-emerald-300 font-bold">{activeByte.bin}</div>
          </div>
        </div>
      )}
    </div>
  );
}
