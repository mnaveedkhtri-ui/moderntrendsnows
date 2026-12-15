'use client';

import React, { useState, useMemo } from 'react';
import {
  Cpu,
  Monitor,
  Gauge,
  Copy,
  Check,
  AlertTriangle,
  CheckCircle2,
  SlidersHorizontal,
  ShieldCheck,
} from 'lucide-react';

type ResolutionId = '1080p' | '1440p' | '4k';
type PresetId = 'low' | 'medium' | 'high' | 'ultra';
type UpscaleId = 'native' | 'quality' | 'perf';
type RamId = '16' | '32' | '64';

interface GameProfile {
  id: string;
  name: string;
  baseFps: number; // baseline on RTX 4070 Super @ 1080p High Native with modern 8-core CPU
  cpuWeight: number; // 0..1 (higher = more CPU bound, like Valorant/CS2/Rust)
  resMult: Record<ResolutionId, number>;
  presetMult: Record<PresetId, number>;
  lowRatio: number; // typical 1% low relative to avg
  note: string;
}

const GAMES: GameProfile[] = [
  {
    id: 'valorant',
    name: 'Valorant',
    baseFps: 420,
    cpuWeight: 0.78,
    resMult: { '1080p': 1.0, '1440p': 0.9, '4k': 0.68 },
    presetMult: { low: 1.18, medium: 1.08, high: 1.0, ultra: 0.94 },
    lowRatio: 0.66,
    note: 'Heavily CPU/cache bound. Upgrading from a budget CPU to an X3D chip boosts 1% lows dramatically.',
  },
  {
    id: 'cs2',
    name: 'Counter-Strike 2',
    baseFps: 295,
    cpuWeight: 0.62,
    resMult: { '1080p': 1.0, '1440p': 0.78, '4k': 0.49 },
    presetMult: { low: 1.24, medium: 1.1, high: 1.0, ultra: 0.88 },
    lowRatio: 0.6,
    note: 'Much heavier on the GPU than CS:GO was, especially inside smoke grenades and 1440p matches.',
  },
  {
    id: 'fortnite',
    name: 'Fortnite',
    baseFps: 245,
    cpuWeight: 0.58,
    resMult: { '1080p': 1.0, '1440p': 0.76, '4k': 0.46 },
    presetMult: { low: 1.48, medium: 1.18, high: 1.0, ultra: 0.64 },
    lowRatio: 0.58,
    note: 'Performance Mode (Low) runs far faster than DX12 Lumen/Nanite (Ultra). Match your preset to how you play.',
  },
  {
    id: 'apex',
    name: 'Apex Legends',
    baseFps: 225,
    cpuWeight: 0.42,
    resMult: { '1080p': 1.0, '1440p': 0.75, '4k': 0.44 },
    presetMult: { low: 1.22, medium: 1.1, high: 1.0, ultra: 0.85 },
    lowRatio: 0.64,
    note: 'Scales cleanly up to 240Hz on mid-to-high GPUs when shadows and volumetric lighting are dialed down.',
  },
  {
    id: 'rust',
    name: 'Rust',
    baseFps: 122,
    cpuWeight: 0.72,
    resMult: { '1080p': 1.0, '1440p': 0.8, '4k': 0.52 },
    presetMult: { low: 1.26, medium: 1.12, high: 1.0, ultra: 0.84 },
    lowRatio: 0.54,
    note: 'Large servers and player bases stress both CPU single-core cache and RAM. 32 GB reduces hitching.',
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk 2077',
    baseFps: 118,
    cpuWeight: 0.24,
    resMult: { '1080p': 1.0, '1440p': 0.71, '4k': 0.39 },
    presetMult: { low: 1.38, medium: 1.18, high: 1.0, ultra: 0.78 },
    lowRatio: 0.7,
    note: 'Rasterized High preset (Ray Tracing off). Enabling Path Tracing cuts frame rates sharply without DLSS.',
  },
];

const GPUS = [
  { id: 'rtx4090', name: 'RTX 4090 (24 GB)', score: 1.62, kind: 'Desktop' },
  { id: 'rtx4080s', name: 'RTX 4080 Super (16 GB)', score: 1.28, kind: 'Desktop' },
  { id: 'rx7900xtx', name: 'RX 7900 XTX (24 GB)', score: 1.3, kind: 'Desktop' },
  { id: 'rtx4070tis', name: 'RTX 4070 Ti Super (16 GB)', score: 1.12, kind: 'Desktop' },
  { id: 'rtx4070s', name: 'RTX 4070 Super (12 GB)', score: 1.0, kind: 'Desktop' },
  { id: 'rx7800xt', name: 'RX 7800 XT (16 GB)', score: 0.92, kind: 'Desktop' },
  { id: 'rtx4060ti', name: 'RTX 4060 Ti (8/16 GB)', score: 0.74, kind: 'Desktop' },
  { id: 'rtx4060', name: 'RTX 4060 (8 GB)', score: 0.62, kind: 'Desktop' },
  { id: 'rx7600', name: 'RX 7600 (8 GB)', score: 0.59, kind: 'Desktop' },
  { id: 'rtx3060', name: 'RTX 3060 (12 GB)', score: 0.55, kind: 'Desktop' },
  { id: 'rtx4060m', name: 'RTX 4060 Laptop (Mobile)', score: 0.5, kind: 'Laptop' },
  { id: 'gtx1650', name: 'GTX 1650 (4 GB)', score: 0.27, kind: 'Desktop' },
];

const CPUS = [
  { id: 'x3d', name: 'Flagship X3D (7800X3D / 9800X3D)', score: 1.24 },
  { id: 'high', name: 'Modern High-End (i7-14700K / 7700X)', score: 1.05 },
  { id: 'mid', name: 'Current Mid-Range (i5-13400F / 7600)', score: 0.95 },
  { id: 'budget', name: 'Budget 6-Core (Ryzen 5600 / i5-12400F)', score: 0.8 },
  { id: 'older', name: 'Older 4-6 Core (i5-9400 / Ryzen 2600)', score: 0.58 },
];

const UPSCALE_MULT: Record<UpscaleId, { label: string; mult: number }> = {
  native: { label: 'Native (Off)', mult: 1.0 },
  quality: { label: 'DLSS / FSR Quality', mult: 1.28 },
  perf: { label: 'DLSS / FSR Performance', mult: 1.58 },
};

const REFRESH_TIERS = [60, 144, 240, 360];

export default function FpsCalculatorWidget() {
  const [gameId, setGameId] = useState('fortnite');
  const [gpuId, setGpuId] = useState('rtx4070s');
  const [cpuId, setCpuId] = useState('mid');
  const [resolution, setResolution] = useState<ResolutionId>('1440p');
  const [preset, setPreset] = useState<PresetId>('medium');
  const [upscale, setUpscale] = useState<UpscaleId>('native');
  const [ram, setRam] = useState<RamId>('32');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const game = GAMES.find((g) => g.id === gameId)!;
    const gpu = GPUS.find((g) => g.id === gpuId)!;
    const cpu = CPUS.find((c) => c.id === cpuId)!;

    // GPU-limited ceiling vs CPU-limited ceiling
    const gpuFps =
      game.baseFps *
      gpu.score *
      game.resMult[resolution] *
      game.presetMult[preset] *
      UPSCALE_MULT[upscale].mult;

    // CPU ceiling scales mildly down at higher resolution/presets because driver overhead rises slightly
    const cpuResFactor = resolution === '1080p' ? 1.0 : resolution === '1440p' ? 0.96 : 0.9;
    const cpuCeiling =
      (game.baseFps / (0.65 + (1 - game.cpuWeight) * 0.35)) * cpu.score * cpuResFactor;

    const rawAvg = Math.min(gpuFps, cpuCeiling * 0.98) * (gpuFps > cpuCeiling ? 0.97 : 1);
    const ramFactor = game.id === 'rust' && ram === '16' ? 0.91 : ram === '16' ? 0.97 : 1.0;

    const avgFps = Math.max(15, Math.round(rawAvg * ramFactor));
    const rangeLow = Math.max(12, Math.round(avgFps * 0.88));
    const rangeHigh = Math.round(avgFps * 1.12);
    const onePctLow = Math.max(
      10,
      Math.round(avgFps * game.lowRatio * (cpu.score < 0.7 ? 0.86 : 1) * (ram === '16' && game.id === 'rust' ? 0.82 : 1))
    );
    const frameTimeMs = Number((1000 / avgFps).toFixed(1));

    // Bottleneck assessment
    const ratio = cpuCeiling / gpuFps;
    let bottleneckLabel = 'Well Balanced Build';
    let bottleneckColor = 'text-emerald-300 border-emerald-400/35 bg-emerald-500/10';
    let bottleneckNote = 'Your CPU and GPU are closely matched at this resolution and preset.';
    let isBalanced = true;

    if (ratio < 0.86) {
      isBalanced = false;
      bottleneckLabel = 'CPU Limited';
      bottleneckColor = 'text-amber-300 border-amber-400/35 bg-amber-500/10';
      bottleneckNote = 'Your CPU is capping peak frame rates here. Stepping up resolution or upgrading the CPU lifts 1% lows most.';
    } else if (ratio > 1.38) {
      isBalanced = false;
      bottleneckLabel = 'GPU Limited';
      bottleneckColor = 'text-sky-300 border-sky-400/35 bg-sky-500/10';
      bottleneckNote = 'Your graphics card is doing the heavy lifting (normal for 1440p and 4K). Enable DLSS/FSR Quality for free headroom.';
    }

    const bestHz =
      avgFps >= 330 ? 360 : avgFps >= 210 ? 240 : avgFps >= 125 ? 144 : avgFps >= 55 ? 60 : 60;

    return {
      game,
      gpu,
      cpu,
      avgFps,
      rangeLow,
      rangeHigh,
      onePctLow,
      frameTimeMs,
      bottleneckLabel,
      bottleneckColor,
      bottleneckNote,
      isBalanced,
      bestHz,
    };
  }, [gameId, gpuId, cpuId, resolution, preset, upscale, ram]);

  const handleCopy = async () => {
    const text = `${result.game.name} (${resolution}, ${preset.toUpperCase()}, ${UPSCALE_MULT[upscale].label}): Est. ${result.rangeLow}-${result.rangeHigh} FPS avg (1% Low: ${result.onePctLow} FPS, ${result.frameTimeMs}ms) on ${result.gpu.name} + ${result.cpu.name}. Checked at https://www.moderntrendsnow.store/tools/fps-calculator`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#0b0e17] p-5 sm:p-8 shadow-2xl space-y-6">
      {/* Game Preset Bar */}
      <div>
        <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-400" />
          Select Game Preset
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {GAMES.map((g) => {
            const active = g.id === gameId;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setGameId(g.id)}
                className={`px-3 py-2.5 rounded-xl text-xs font-mono font-bold border transition ${
                  active
                    ? 'bg-emerald-400/15 border-emerald-400/60 text-emerald-300'
                    : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                {g.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hardware Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Monitor className="h-3.5 w-3.5 text-amber-400" /> Graphics Card (GPU)
          </span>
          <select
            value={gpuId}
            onChange={(e) => setGpuId(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#07090f] px-3.5 py-2.5 text-sm text-white focus:border-emerald-400/60 focus:outline-none"
          >
            {GPUS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name} ({g.kind})
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Cpu className="h-3.5 w-3.5 text-sky-400" /> Processor Tier (CPU)
          </span>
          <select
            value={cpuId}
            onChange={(e) => setCpuId(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#07090f] px-3.5 py-2.5 text-sm text-white focus:border-emerald-400/60 focus:outline-none"
          >
            {CPUS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Resolution / Preset / Upscaling / RAM */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Resolution</div>
          <div className="grid grid-cols-3 gap-1.5">
            {(['1080p', '1440p', '4k'] as ResolutionId[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setResolution(r)}
                className={`py-2 rounded-lg text-xs font-mono font-bold border uppercase transition ${
                  resolution === r
                    ? 'bg-amber-400/15 border-amber-400/60 text-amber-300'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Graphics Quality</div>
          <select
            value={preset}
            onChange={(e) => setPreset(e.target.value as PresetId)}
            className="w-full rounded-lg border border-white/15 bg-[#07090f] px-3 py-2 text-xs font-mono text-white focus:border-emerald-400/60 focus:outline-none"
          >
            <option value="low">Low / Competitive</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="ultra">Ultra</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Upscaling</div>
          <select
            value={upscale}
            onChange={(e) => setUpscale(e.target.value as UpscaleId)}
            className="w-full rounded-lg border border-white/15 bg-[#07090f] px-3 py-2 text-xs font-mono text-white focus:border-emerald-400/60 focus:outline-none"
          >
            <option value="native">Native (Off)</option>
            <option value="quality">DLSS / FSR Quality</option>
            <option value="perf">DLSS / FSR Performance</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">System RAM</div>
          <div className="grid grid-cols-3 gap-1.5">
            {(['16', '32', '64'] as RamId[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setRam(m)}
                className={`py-2 rounded-lg text-xs font-mono font-bold border transition ${
                  ram === m
                    ? 'bg-emerald-400/15 border-emerald-400/60 text-emerald-300'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {m}G
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Output Panel */}
      <div className="rounded-2xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/[0.07] via-[#090d16] to-[#07090f] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold mb-1">
              Estimated {result.game.name} Range ({resolution.toUpperCase()} / {preset.toUpperCase()})
            </div>
            <div className="text-3xl sm:text-5xl font-black font-mono text-white tabular-nums">
              {result.rangeLow} <span className="text-slate-500 text-2xl">to</span> {result.rangeHigh}{' '}
              <span className="text-lg sm:text-2xl text-emerald-300">FPS</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-mono font-bold text-white hover:bg-white/10 transition shrink-0"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied!' : 'Copy Build Estimate'}
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl border border-white/10 bg-[#07090f] p-3.5">
            <div className="text-[10px] font-mono uppercase text-slate-500">Midpoint Avg</div>
            <div className="text-xl font-black font-mono text-emerald-300 tabular-nums">{result.avgFps} fps</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#07090f] p-3.5">
            <div className="text-[10px] font-mono uppercase text-slate-500">1% Low Estimate</div>
            <div className="text-xl font-black font-mono text-amber-300 tabular-nums">{result.onePctLow} fps</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#07090f] p-3.5">
            <div className="text-[10px] font-mono uppercase text-slate-500">Avg Frame Time</div>
            <div className="text-xl font-black font-mono text-white tabular-nums">{result.frameTimeMs} ms</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#07090f] p-3.5">
            <div className="text-[10px] font-mono uppercase text-slate-500">Best Monitor Hz</div>
            <div className="text-xl font-black font-mono text-sky-300 tabular-nums">{result.bestHz} Hz</div>
          </div>
        </div>

        {/* Monitor Refresh Rate Match Bar */}
        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Gauge className="h-3.5 w-3.5 text-sky-400" />
            Monitor Refresh Rate Compatibility
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {REFRESH_TIERS.map((hz) => {
              const hit = result.avgFps >= hz * 0.92;
              return (
                <div
                  key={hz}
                  className={`rounded-xl border p-3 flex items-center justify-between text-xs font-mono font-bold ${
                    hit
                      ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
                      : 'border-white/10 bg-[#07090f] text-slate-500'
                  }`}
                >
                  <span>{hz} Hz</span>
                  <span>{hit ? 'Smooth' : 'Short'}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottleneck Verdict */}
        <div className={`rounded-xl border p-4 flex items-start gap-3 ${result.bottleneckColor}`}>
          {result.isBalanced ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
          )}
          <div className="text-xs sm:text-sm leading-relaxed">
            <strong className="font-bold mr-2">{result.bottleneckLabel}:</strong>
            <span className="text-slate-200 font-light">{result.bottleneckNote}</span>
          </div>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed m-0">
          <strong className="text-slate-200">Game tip:</strong> {result.game.note}
        </p>
      </div>

      {/* Honest Methodology Footer */}
      <div className="flex items-start gap-2 text-[11px] font-mono text-slate-500 leading-relaxed">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
        <span>
          Why we show a plus/minus 12% range instead of one fake exact number: driver updates, map patches, RAM timings, and laptop thermal limits swing real-world frame rates by 10% to 15%. Always verify final numbers in-game with Steam overlay or PresentMon.
        </span>
      </div>
    </div>
  );
}
