'use client';

import React, { useState, useMemo } from 'react';
import {
  Cpu,
  Monitor,
  HardDrive,
  Copy,
  Check,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  Search,
} from 'lucide-react';

type TabMode = 'llm' | 'gaming';
type QuantId = 'q4' | 'q6' | 'q8' | 'fp16';
type ContextId = '4k' | '8k' | '16k' | '32k';
type GamingRes = '1080p' | '1440p' | '4k';
type TextureTier = 'medium' | 'high' | 'ultra';

const LLM_PRESETS = [
  { id: 'deepseek-14b', name: 'DeepSeek R1 14B', paramsB: 14.8, note: 'Popular reasoning model. Fits tightly on 12 GB (RTX 5070) at Q4 with 4K-8K context.' },
  { id: 'llama-8b', name: 'Llama 3.1 8B', paramsB: 8.0, note: 'Fast daily local assistant. Runs cleanly on 8 GB and 12 GB cards at Q4_K_M.' },
  { id: 'qwen-32b', name: 'Qwen 2.5 / R1 32B', paramsB: 32.5, note: 'Sweet spot for coding on 24 GB (RTX 4090) and 32 GB (RTX 5090) cards.' },
  { id: 'llama-70b', name: 'Llama 3.3 70B', paramsB: 70.6, note: 'Workstation class. Needs dual 24 GB GPUs (48 GB) or unified memory at Q4.' },
  { id: 'phi-14b', name: 'Phi-4 14B', paramsB: 14.0, note: 'Strong STEM/logic efficiency. Needs ~10 to 12 GB at Q4 depending on context window.' },
  { id: 'custom', name: 'Custom Model (B)', paramsB: 14.0, note: 'Enter any parameter count in billions (e.g. 7, 14, 24, 32, 70).' },
];

const QUANTS: Record<QuantId, { label: string; bpw: number }> = {
  q4: { label: 'Q4_K_M (4-bit)', bpw: 4.55 },
  q6: { label: 'Q6_K (6-bit)', bpw: 6.56 },
  q8: { label: 'Q8_0 (8-bit)', bpw: 8.5 },
  fp16: { label: 'FP16 / BF16 (16-bit)', bpw: 16.0 },
};

const CONTEXTS: Record<ContextId, { label: string; tokens: number; kvFactor: number }> = {
  '4k': { label: '4K Tokens', tokens: 4096, kvFactor: 0.055 },
  '8k': { label: '8K Tokens', tokens: 8192, kvFactor: 0.11 },
  '16k': { label: '16K Tokens', tokens: 16384, kvFactor: 0.22 },
  '32k': { label: '32K Tokens', tokens: 32768, kvFactor: 0.44 },
};

const GPU_TARGETS = [
  { id: '8', label: '8 GB (RTX 4060 / 3070)', gb: 8 },
  { id: '12', label: '12 GB (RTX 5070 / 4070S / 3060)', gb: 12 },
  { id: '16', label: '16 GB (RTX 5080 / 5070 Ti / 4080)', gb: 16 },
  { id: '24', label: '24 GB (RTX 4090 / 3090 / 7900 XTX)', gb: 24 },
  { id: '32', label: '32 GB (RTX 5090)', gb: 32 },
  { id: '48', label: '48 GB (Dual 24 GB / A6000)', gb: 48 },
];

const GAMING_BASE: Record<GamingRes, Record<TextureTier, number>> = {
  '1080p': { medium: 5.2, high: 6.8, ultra: 8.6 },
  '1440p': { medium: 6.8, high: 9.0, ultra: 11.4 },
  '4k': { medium: 9.2, high: 12.2, ultra: 15.6 },
};

export default function VramCalculatorWidget() {
  const [tab, setTab] = useState<TabMode>('llm');

  // LLM state
  const [presetId, setPresetId] = useState('deepseek-14b');
  const [customB, setCustomB] = useState(14.8);
  const [quant, setQuant] = useState<QuantId>('q4');
  const [context, setContext] = useState<ContextId>('8k');
  const [includeOs, setIncludeOs] = useState(true);
  const [targetGb, setTargetGb] = useState(12);

  // Gaming state
  const [res, setRes] = useState<GamingRes>('1440p');
  const [tex, setTex] = useState<TextureTier>('high');
  const [rayTracing, setRayTracing] = useState(true);
  const [frameGen, setFrameGen] = useState(false);

  // Browser GPU detector
  const [detectedGpu, setDetectedGpu] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handlePresetChange = (id: string) => {
    setPresetId(id);
    const found = LLM_PRESETS.find((p) => p.id === id);
    if (found && id !== 'custom') {
      setCustomB(found.paramsB);
    }
  };

  const detectBrowserGpu = () => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl || !('getExtension' in gl)) {
        setDetectedGpu('WebGL unavailable in this browser. Use dxdiag or Task Manager below.');
        return;
      }
      const webgl = gl as WebGLRenderingContext;
      const ext = webgl.getExtension('WEBGL_debug_renderer_info');
      if (ext) {
        const renderer = webgl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
        setDetectedGpu(String(renderer || 'GPU detected (exact model hidden by browser privacy)'));
      } else {
        setDetectedGpu('Browser privacy masks exact GPU string. Use dxdiag or Settings below for exact GB.');
      }
    } catch {
      setDetectedGpu('Could not read WebGL renderer. Check exact VRAM via dxdiag below.');
    }
  };

  const llmCalc = useMemo(() => {
    const params = Math.max(0.5, Math.min(405, Number(customB) || 1));
    const q = QUANTS[quant];
    const ctx = CONTEXTS[context];

    const weightsGb = (params * q.bpw) / 8;
    const kvGb = Math.max(0.3, params * ctx.kvFactor);
    const osGb = includeOs ? 1.5 : 0;
    const totalGb = Number((weightsGb + kvGb + osGb).toFixed(1));
    const headroom = Number((targetGb - totalGb).toFixed(1));

    let verdict = '100% Fits in VRAM (Fast GPU Inference)';
    let color = 'text-emerald-300 border-emerald-400/40 bg-emerald-500/10';
    let ok = true;

    if (headroom < 0 && headroom >= -4) {
      ok = false;
      verdict = `Partial CPU/RAM Offload Needed (${Math.abs(headroom)} GB over)`;
      color = 'text-amber-300 border-amber-400/40 bg-amber-500/10';
    } else if (headroom < -4) {
      ok = false;
      verdict = `Exceeds ${targetGb} GB VRAM by ${Math.abs(headroom)} GB`;
      color = 'text-rose-300 border-rose-400/40 bg-rose-500/10';
    }

    const activePreset = LLM_PRESETS.find((p) => p.id === presetId)!;

    return {
      params,
      weightsGb: Number(weightsGb.toFixed(1)),
      kvGb: Number(kvGb.toFixed(1)),
      osGb,
      totalGb,
      headroom,
      verdict,
      color,
      ok,
      note: activePreset.note,
    };
  }, [customB, quant, context, includeOs, targetGb, presetId]);

  const gamingCalc = useMemo(() => {
    const base = GAMING_BASE[res][tex];
    const rtAdd = rayTracing ? (res === '4k' ? 2.6 : res === '1440p' ? 1.9 : 1.3) : 0;
    const fgAdd = frameGen ? (res === '4k' ? 1.2 : 0.8) : 0;
    const totalGb = Number((base + rtAdd + fgAdd).toFixed(1));
    const minSafeGpu = totalGb <= 8 ? 8 : totalGb <= 12 ? 12 : totalGb <= 16 ? 16 : 24;
    return { base, rtAdd, fgAdd, totalGb, minSafeGpu };
  }, [res, tex, rayTracing, frameGen]);

  const handleCopy = async () => {
    const text =
      tab === 'llm'
        ? `${LLM_PRESETS.find((p) => p.id === presetId)?.name} (${QUANTS[quant].label}, ${CONTEXTS[context].label}): Needs ${llmCalc.totalGb} GB VRAM (${llmCalc.weightsGb} GB weights + ${llmCalc.kvGb} GB KV cache + ${llmCalc.osGb} GB OS). Checked at https://www.moderntrendsnow.store/tools/vram-calculator`
        : `${res.toUpperCase()} Gaming (${tex.toUpperCase()} textures${rayTracing ? ' + RT' : ''}${frameGen ? ' + FG' : ''}): Est. ${gamingCalc.totalGb} GB VRAM needed (Recommended GPU: ${gamingCalc.minSafeGpu} GB+). Checked at https://www.moderntrendsnow.store/tools/vram-calculator`;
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
      {/* Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="grid grid-cols-2 gap-2 sm:inline-flex">
          <button
            type="button"
            onClick={() => setTab('llm')}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold border transition ${
              tab === 'llm'
                ? 'bg-emerald-400/15 border-emerald-400/60 text-emerald-300'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Local AI / LLM VRAM
          </button>
          <button
            type="button"
            onClick={() => setTab('gaming')}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold border transition ${
              tab === 'gaming'
                ? 'bg-amber-400/15 border-amber-400/60 text-amber-300'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            Gaming VRAM (1080p-4K)
          </button>
        </div>

        <button
          type="button"
          onClick={detectBrowserGpu}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-mono font-bold text-sky-300 hover:bg-white/[0.08] transition"
        >
          <Search className="h-3.5 w-3.5" />
          Detect My GPU Name
        </button>
      </div>

      {detectedGpu && (
        <div className="rounded-xl border border-sky-400/30 bg-sky-500/[0.06] px-4 py-3 text-xs font-mono text-sky-200">
          <strong className="text-sky-300 mr-2">Detected Browser Renderer:</strong>
          <span>{detectedGpu}</span>
        </div>
      )}

      {tab === 'llm' ? (
        <>
          {/* LLM Presets */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
              Select AI Model Preset (or Custom)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {LLM_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handlePresetChange(p.id)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-mono font-bold border transition ${
                    presetId === p.id
                      ? 'bg-emerald-400/15 border-emerald-400/60 text-emerald-300'
                      : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <label className="block space-y-1.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Parameters (Billions)
              </span>
              <input
                type="number"
                min={0.5}
                max={405}
                step={0.5}
                value={customB}
                onChange={(e) => {
                  setPresetId('custom');
                  setCustomB(Number(e.target.value));
                }}
                className="w-full rounded-xl border border-white/15 bg-[#07090f] px-3.5 py-2.5 text-sm font-mono text-white focus:border-emerald-400/60 focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Quantization
              </span>
              <select
                value={quant}
                onChange={(e) => setQuant(e.target.value as QuantId)}
                className="w-full rounded-xl border border-white/15 bg-[#07090f] px-3.5 py-2.5 text-sm font-mono text-white focus:border-emerald-400/60 focus:outline-none"
              >
                {Object.entries(QUANTS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Context Window (KV Cache)
              </span>
              <select
                value={context}
                onChange={(e) => setContext(e.target.value as ContextId)}
                className="w-full rounded-xl border border-white/15 bg-[#07090f] px-3.5 py-2.5 text-sm font-mono text-white focus:border-emerald-400/60 focus:outline-none"
              >
                {Object.entries(CONTEXTS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Your GPU VRAM
              </span>
              <select
                value={String(targetGb)}
                onChange={(e) => setTargetGb(Number(e.target.value))}
                className="w-full rounded-xl border border-white/15 bg-[#07090f] px-3.5 py-2.5 text-sm font-mono text-white focus:border-emerald-400/60 focus:outline-none"
              >
                {GPU_TARGETS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="inline-flex items-center gap-2.5 text-xs font-mono text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={includeOs}
              onChange={(e) => setIncludeOs(e.target.checked)}
              className="rounded border-white/20 bg-[#07090f] text-emerald-400 focus:ring-0"
            />
            Reserve 1.5 GB for Windows Desktop &amp; Browser Overhead
          </label>

          {/* LLM Output Panel */}
          <div className="rounded-2xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/[0.07] via-[#090d16] to-[#07090f] p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold mb-1">
                  Total Estimated VRAM Required
                </div>
                <div className="text-4xl sm:text-5xl font-black font-mono text-white tabular-nums">
                  {llmCalc.totalGb} <span className="text-xl text-emerald-300">GB</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-mono font-bold text-white hover:bg-white/10 transition shrink-0"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied!' : 'Copy VRAM Estimate'}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl border border-white/10 bg-[#07090f] p-3.5">
                <div className="text-[10px] font-mono uppercase text-slate-500">Model Weights</div>
                <div className="text-lg font-black font-mono text-emerald-300">{llmCalc.weightsGb} GB</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#07090f] p-3.5">
                <div className="text-[10px] font-mono uppercase text-slate-500">KV Cache</div>
                <div className="text-lg font-black font-mono text-amber-300">{llmCalc.kvGb} GB</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#07090f] p-3.5">
                <div className="text-[10px] font-mono uppercase text-slate-500">OS Reserve</div>
                <div className="text-lg font-black font-mono text-slate-200">{llmCalc.osGb} GB</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#07090f] p-3.5">
                <div className="text-[10px] font-mono uppercase text-slate-500">Target Headroom</div>
                <div className={`text-lg font-black font-mono ${llmCalc.headroom >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
                  {llmCalc.headroom >= 0 ? `+${llmCalc.headroom}` : llmCalc.headroom} GB
                </div>
              </div>
            </div>

            <div className={`rounded-xl border p-4 flex items-center gap-3 ${llmCalc.color}`}>
              {llmCalc.ok ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertTriangle className="h-4 w-4 shrink-0" />
              )}
              <span className="text-xs sm:text-sm font-bold">{llmCalc.verdict}</span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed m-0">
              <strong className="text-slate-200">Model note:</strong> {llmCalc.note}
            </p>
          </div>
        </>
      ) : (
        <>
          {/* Gaming Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Resolution</div>
              <div className="grid grid-cols-3 gap-1.5">
                {(['1080p', '1440p', '4k'] as GamingRes[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRes(r)}
                    className={`py-2.5 rounded-lg text-xs font-mono font-bold border uppercase transition ${
                      res === r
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
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Texture Quality</div>
              <select
                value={tex}
                onChange={(e) => setTex(e.target.value as TextureTier)}
                className="w-full rounded-xl border border-white/15 bg-[#07090f] px-3.5 py-2.5 text-sm font-mono text-white focus:border-amber-400/60 focus:outline-none"
              >
                <option value="medium">Medium Textures</option>
                <option value="high">High Textures</option>
                <option value="ultra">Ultra / Max Textures</option>
              </select>
            </div>

            <label className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#07090f] px-4 py-3 text-xs font-mono text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={rayTracing}
                onChange={(e) => setRayTracing(e.target.checked)}
                className="rounded border-white/20 bg-[#07090f] text-amber-400 focus:ring-0"
              />
              Ray Tracing (+1.3 to 2.6 GB)
            </label>

            <label className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#07090f] px-4 py-3 text-xs font-mono text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={frameGen}
                onChange={(e) => setFrameGen(e.target.checked)}
                className="rounded border-white/20 bg-[#07090f] text-amber-400 focus:ring-0"
              />
              Frame Gen (+0.8 to 1.2 GB)
            </label>
          </div>

          {/* Gaming Output */}
          <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/[0.07] via-[#090d16] to-[#07090f] p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold mb-1">
                  Recommended Gaming VRAM Target ({res.toUpperCase()} / {tex.toUpperCase()})
                </div>
                <div className="text-4xl sm:text-5xl font-black font-mono text-white tabular-nums">
                  {gamingCalc.totalGb} <span className="text-xl text-amber-300">GB</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-mono font-bold text-white hover:bg-white/10 transition shrink-0"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied!' : 'Copy Gaming Target'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-[#07090f] p-3.5">
                <div className="text-[10px] font-mono uppercase text-slate-500">Base + OS</div>
                <div className="text-lg font-black font-mono text-white">{gamingCalc.base} GB</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#07090f] p-3.5">
                <div className="text-[10px] font-mono uppercase text-slate-500">RT + FG Add-On</div>
                <div className="text-lg font-black font-mono text-amber-300">
                  +{(gamingCalc.rtAdd + gamingCalc.fgAdd).toFixed(1)} GB
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#07090f] p-3.5">
                <div className="text-[10px] font-mono uppercase text-slate-500">Safe GPU Tier</div>
                <div className="text-lg font-black font-mono text-emerald-300">{gamingCalc.minSafeGpu} GB+</div>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="flex items-start gap-2 text-[11px] font-mono text-slate-500 leading-relaxed">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
        <span>
          Formula: Model Weights = (Parameters in B x Bits-per-Weight) / 8, plus context KV cache and 1.5 GB Windows desktop reserve.
        </span>
      </div>
    </div>
  );
}
