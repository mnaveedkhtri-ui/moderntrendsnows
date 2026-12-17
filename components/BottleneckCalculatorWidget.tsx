'use client';

import React, { useState, useMemo } from 'react';
import {
  Cpu,
  Monitor,
  Gauge,
  Copy,
  Check,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';

type ResolutionId = '1080p' | '1440p' | '4k';
type WorkloadId = 'esports' | 'aaa' | 'render';
type RamId = '16' | '32' | '64';

interface CpuSpec {
  id: string;
  name: string;
  score: number; // relative gaming/single-thread compute index (RTX 4070S 1440p baseline = 100)
  tier: string;
}

interface GpuSpec {
  id: string;
  name: string;
  score1080: number;
  vram: string;
}

const CPUS: CpuSpec[] = [
  { id: '9800x3d', name: 'AMD Ryzen 7 9800X3D', score: 145, tier: 'Flagship Gaming' },
  { id: '7800x3d', name: 'AMD Ryzen 7 7800X3D', score: 134, tier: 'Flagship Gaming' },
  { id: '14900k', name: 'Intel Core i9-14900K', score: 130, tier: 'Flagship' },
  { id: '14700k', name: 'Intel Core i7-14700K', score: 122, tier: 'High-End' },
  { id: '9600x', name: 'AMD Ryzen 5 9600X', score: 114, tier: 'Modern 6-Core' },
  { id: '7700x', name: 'AMD Ryzen 7 7700X', score: 112, tier: 'Upper Mid' },
  { id: '14600k', name: 'Intel Core i5-14600K', score: 110, tier: 'Upper Mid' },
  { id: '13400f', name: 'Intel Core i5-13400F', score: 94, tier: 'Mid-Range' },
  { id: '5600x', name: 'AMD Ryzen 5 5600X', score: 86, tier: 'Budget Popular' },
  { id: '12400f', name: 'Intel Core i5-12400F', score: 88, tier: 'Budget Popular' },
  { id: '3600', name: 'AMD Ryzen 5 3600', score: 68, tier: 'Older AM4' },
  { id: '9400f', name: 'Intel Core i5-9400F', score: 56, tier: 'Legacy 6-Core' },
];

const GPUS: GpuSpec[] = [
  { id: 'rtx5090', name: 'NVIDIA RTX 5090', score1080: 175, vram: '32 GB' },
  { id: 'rtx4090', name: 'NVIDIA RTX 4090', score1080: 148, vram: '24 GB' },
  { id: 'rtx5080', name: 'NVIDIA RTX 5080', score1080: 132, vram: '16 GB' },
  { id: 'rx7900xtx', name: 'AMD Radeon RX 7900 XTX', score1080: 122, vram: '24 GB' },
  { id: 'rtx4080s', name: 'NVIDIA RTX 4080 Super', score1080: 118, vram: '16 GB' },
  { id: 'rx9070xt', name: 'AMD Radeon RX 9070 XT', score1080: 115, vram: '16 GB' },
  { id: 'rtx5070ti', name: 'NVIDIA RTX 5070 Ti', score1080: 112, vram: '16 GB' },
  { id: 'rtx4070tis', name: 'NVIDIA RTX 4070 Ti Super', score1080: 106, vram: '16 GB' },
  { id: 'rtx5070', name: 'NVIDIA RTX 5070', score1080: 98, vram: '12 GB' },
  { id: 'rtx4070s', name: 'NVIDIA RTX 4070 Super', score1080: 95, vram: '12 GB' },
  { id: 'rtx3080', name: 'NVIDIA RTX 3080', score1080: 82, vram: '10/12 GB' },
  { id: 'rx9060xt', name: 'AMD Radeon RX 9060 XT', score1080: 76, vram: '16 GB' },
  { id: 'rtx3060ti', name: 'NVIDIA RTX 3060 Ti', score1080: 66, vram: '8 GB' },
  { id: 'rtx4060', name: 'NVIDIA RTX 4060', score1080: 64, vram: '8 GB' },
];

const RES_GPU_LOAD: Record<ResolutionId, number> = {
  '1080p': 1.0,
  '1440p': 1.32, // GPU works ~32% harder relative to CPU at 1440p
  '4k': 1.85,    // GPU works ~85% harder relative to CPU at 4K
};

const WORKLOAD_CPU_WEIGHT: Record<WorkloadId, { label: string; cpuMult: number; note: string }> = {
  esports: {
    label: 'CPU-Heavy Esports (Valorant / CS2)',
    cpuMult: 1.18,
    note: 'Competitive low-settings esports push high frame counts that rely heavily on CPU single-core & cache speed.',
  },
  aaa: {
    label: 'Balanced AAA Gaming (High/Ultra)',
    cpuMult: 1.0,
    note: 'Modern AAA titles balance CPU world simulation with heavy GPU shading and textures.',
  },
  render: {
    label: 'GPU Rendering / 4K RT / Local AI',
    cpuMult: 0.72,
    note: 'Pure GPU-bound workloads keep CPU utilization light while saturating graphics cores and VRAM.',
  },
};

export default function BottleneckCalculatorWidget() {
  const [cpuId, setCpuId] = useState('5600x');
  const [gpuId, setGpuId] = useState('rtx4070s');
  const [res, setRes] = useState<ResolutionId>('1440p');
  const [workload, setWorkload] = useState<WorkloadId>('aaa');
  const [ram, setRam] = useState<RamId>('32');
  const [copied, setCopied] = useState(false);

  const analysis = useMemo(() => {
    const cpu = CPUS.find((c) => c.id === cpuId)!;
    const gpu = GPUS.find((g) => g.id === gpuId)!;
    const wl = WORKLOAD_CPU_WEIGHT[workload];

    // Effective demand ratio: GPU demand relative to CPU capability
    const gpuDemandAtRes = (gpu.score1080 / RES_GPU_LOAD[res]) * wl.cpuMult;
    const ratio = cpu.score / gpuDemandAtRes;

    // Raw imbalance %
    let pct = 0;
    let limiter: 'Balanced' | 'CPU Bottleneck' | 'GPU Bottleneck' = 'Balanced';
    let cpuUtil = 85;
    let gpuUtil = 92;

    if (ratio < 0.92) {
      pct = Math.min(45, Number((((1 - ratio) * 100) * 0.78).toFixed(1)));
      limiter = pct >= 10 ? 'CPU Bottleneck' : 'Balanced';
      cpuUtil = Math.min(99, Math.round(86 + pct * 0.4));
      gpuUtil = Math.max(48, Math.round(98 - pct * 1.15));
    } else if (ratio > 1.12) {
      pct = Math.min(42, Number((((ratio - 1) * 100) * 0.65).toFixed(1)));
      limiter = pct >= 10 ? 'GPU Bottleneck' : 'Balanced';
      gpuUtil = 99;
      cpuUtil = Math.max(32, Math.round(90 - pct * 1.25));
    } else {
      pct = Number((Math.abs(1 - ratio) * 55).toFixed(1));
      limiter = 'Balanced';
      cpuUtil = 78;
      gpuUtil = 96;
    }

    const ramWarning =
      ram === '16' && (workload === 'aaa' || res === '4k')
        ? '16 GB RAM is fine for light gaming, though 32 GB reduces background stutters in modern open-world games.'
        : null;

    let badgeColor = 'text-emerald-300 border-emerald-400/40 bg-emerald-500/10';
    let headline = `Well Balanced (${pct}% variance)`;
    let fixAdvice = 'Under 10% imbalance is completely normal. Keep your current pairing and focus on clean cooling and monitor Hz matching.';

    if (limiter === 'CPU Bottleneck') {
      badgeColor = pct >= 20 ? 'text-rose-300 border-rose-400/40 bg-rose-500/10' : 'text-amber-300 border-amber-400/40 bg-amber-500/10';
      headline = `${pct}% CPU Bottleneck`;
      fixAdvice =
        res === '1080p'
          ? 'Free fix: Raise resolution to 1440p or increase graphics quality to shift load onto your GPU. Permanent fix: Upgrade CPU toward Ryzen 7 7800X3D / 9600X or Core i5-14600K.'
          : 'Your CPU is limiting peak 1% low frame rates. Stepping up to an X3D or modern high-clock CPU recovers most of that lost frame pacing.';
    } else if (limiter === 'GPU Bottleneck') {
      badgeColor = 'text-sky-300 border-sky-400/40 bg-sky-500/10';
      headline = `${pct}% GPU Limited (Normal at ${res.toUpperCase()})`;
      fixAdvice =
        'Having your GPU at 98%-99% utilization is actually healthy for gaming. Turn on DLSS or FSR Quality if you want higher frame rates without upgrading hardware.';
    }

    return {
      cpu,
      gpu,
      wl,
      pct,
      limiter,
      cpuUtil,
      gpuUtil,
      badgeColor,
      headline,
      fixAdvice,
      ramWarning,
    };
  }, [cpuId, gpuId, res, workload, ram]);

  const handleCopy = async () => {
    const text = `${analysis.cpu.name} + ${analysis.gpu.name} (${res.toUpperCase()}, ${analysis.wl.label}): ${analysis.headline} | CPU ~${analysis.cpuUtil}% vs GPU ~${analysis.gpuUtil}%. Checked at https://www.moderntrendsnow.store/tools/bottleneck-calculator`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#0b0e17] p-5 sm:p-8 shadow-2xl space-y-6">
      {/* CPU & GPU Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Cpu className="h-3.5 w-3.5 text-emerald-400" /> Processor (CPU)
          </span>
          <select
            value={cpuId}
            onChange={(e) => setCpuId(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#07090f] px-3.5 py-2.5 text-sm text-white focus:border-emerald-400/60 focus:outline-none"
          >
            {CPUS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.tier})
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Monitor className="h-3.5 w-3.5 text-amber-400" /> Graphics Card (GPU)
          </span>
          <select
            value={gpuId}
            onChange={(e) => setGpuId(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#07090f] px-3.5 py-2.5 text-sm text-white focus:border-amber-400/60 focus:outline-none"
          >
            {GPUS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name} ({g.vram})
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Resolution / Workload / RAM */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Display Resolution</div>
          <div className="grid grid-cols-3 gap-1.5">
            {(['1080p', '1440p', '4k'] as ResolutionId[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRes(r)}
                className={`py-2.5 rounded-lg text-xs font-mono font-bold border uppercase transition ${
                  res === r
                    ? 'bg-emerald-400/15 border-emerald-400/60 text-emerald-300'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <label className="block space-y-1.5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Primary Workload</span>
          <select
            value={workload}
            onChange={(e) => setWorkload(e.target.value as WorkloadId)}
            className="w-full rounded-lg border border-white/15 bg-[#07090f] px-3 py-2.5 text-xs font-mono text-white focus:border-emerald-400/60 focus:outline-none"
          >
            {Object.entries(WORKLOAD_CPU_WEIGHT).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </label>

        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">System RAM</div>
          <div className="grid grid-cols-3 gap-1.5">
            {(['16', '32', '64'] as RamId[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setRam(m)}
                className={`py-2.5 rounded-lg text-xs font-mono font-bold border transition ${
                  ram === m
                    ? 'bg-amber-400/15 border-amber-400/60 text-amber-300'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {m} GB
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Output */}
      <div className="rounded-2xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/[0.07] via-[#090d16] to-[#07090f] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="space-y-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-mono font-bold ${analysis.badgeColor}`}>
              {analysis.limiter === 'Balanced' ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <AlertTriangle className="h-3.5 w-3.5" />
              )}
              {analysis.headline}
            </span>
            <div className="text-lg sm:text-xl font-bold text-white">
              {analysis.cpu.name} + {analysis.gpu.name} ({res.toUpperCase()})
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-mono font-bold text-white hover:bg-white/10 transition shrink-0"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied!' : 'Copy Verdict'}
          </button>
        </div>

        {/* Dual Utilization Bars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/10 bg-[#07090f] p-4 space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Estimated CPU Load</span>
              <span className="text-emerald-300 font-bold">{analysis.cpuUtil}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${analysis.cpuUtil}%` }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#07090f] p-4 space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Estimated GPU Load</span>
              <span className="text-amber-300 font-bold">{analysis.gpuUtil}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-amber-400 transition-all duration-300"
                style={{ width: `${analysis.gpuUtil}%` }}
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#07090f] p-4 space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
            <ArrowUpRight className="h-3.5 w-3.5" />
            Practical Upgrade &amp; Settings Advice
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed m-0">{analysis.fixAdvice}</p>
          {analysis.ramWarning && (
            <p className="text-xs text-amber-200/90 pt-1 m-0">{analysis.ramWarning}</p>
          )}
        </div>

        <p className="text-xs text-slate-400 leading-relaxed m-0">
          <strong className="text-slate-200">Workload note:</strong> {analysis.wl.note}
        </p>
      </div>

      {/* Honest Methodology */}
      <div className="flex items-start gap-2 text-[11px] font-mono text-slate-500 leading-relaxed">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
        <span>
          Why 0% bottleneck does not exist: every game shifts weight between your CPU and GPU frame by frame. Anything under 10% variance means your PC build is well matched.
        </span>
      </div>
    </div>
  );
}
