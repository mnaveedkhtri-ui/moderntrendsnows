'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  MousePointerClick,
  Keyboard,
  RotateCcw,
  Trophy,
  Gauge,
  Activity,
  Copy,
  Check,
  Zap,
  ShieldCheck,
} from 'lucide-react';

export type CpsMode = 'left' | 'spacebar' | 'right' | 'keyboard';
export type CpsDuration = 1 | 5 | 10 | 30 | 60;

const MODES: { id: CpsMode; label: string; short: string; hint: string; icon: 'mouse' | 'keyboard' }[] = [
  {
    id: 'left',
    label: 'Left Click CPS',
    short: 'Left Click',
    hint: 'Click anywhere inside the pad as fast as you can (works on mouse & mobile tap).',
    icon: 'mouse',
  },
  {
    id: 'spacebar',
    label: 'Spacebar CPS',
    short: 'Spacebar',
    hint: 'Tap your Spacebar rapidly. Holding the key down is blocked so every press is real.',
    icon: 'keyboard',
  },
  {
    id: 'right',
    label: 'Right Click CPS',
    short: 'Right Click',
    hint: 'Right-click rapidly inside the pad. Browser context menu is automatically disabled here.',
    icon: 'mouse',
  },
  {
    id: 'keyboard',
    label: 'Any Key CPS',
    short: 'Any Key',
    hint: 'Tap any single key or alternate two keys (e.g., Z / X) with anti-repeat enforcement.',
    icon: 'keyboard',
  },
];

const DURATIONS: CpsDuration[] = [1, 5, 10, 30, 60];
const STORAGE_KEY = 'mtn_cps_personal_bests_v1';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

function getSkillTier(cps: number): { label: string; badge: string; note: string } {
  if (cps >= 18) {
    return {
      label: 'Drag / Hyper Tier',
      badge: 'text-rose-300 border-rose-400/40 bg-rose-500/10',
      note: 'Elite burst rate typical of drag clicking or ultra-fast dual-finger alternating.',
    };
  }
  if (cps >= 13) {
    return {
      label: 'Butterfly / Elite Alt',
      badge: 'text-amber-300 border-amber-400/40 bg-amber-500/10',
      note: 'Competitive rhythm tier. Shake out your wrist between short bursts.',
    };
  }
  if (cps >= 9.5) {
    return {
      label: 'Jitter / Fast Pro',
      badge: 'text-emerald-300 border-emerald-400/40 bg-emerald-500/10',
      note: 'Well above the global average (~6.5 CPS). Strong reflex & switch control.',
    };
  }
  if (cps >= 6.5) {
    return {
      label: 'Above Average',
      badge: 'text-sky-300 border-sky-400/40 bg-sky-500/10',
      note: 'Solid everyday click rhythm for FPS tapping and productive desktop speed.',
    };
  }
  if (cps >= 4) {
    return {
      label: 'Casual Human Pace',
      badge: 'text-slate-200 border-white/20 bg-white/5',
      note: 'Typical relaxed single-finger pace. Try a 1s or 5s burst to test peak speed.',
    };
  }
  return {
    label: 'Warm-Up Pace',
    badge: 'text-slate-400 border-white/10 bg-white/[0.03]',
    note: 'Easy warm-up pace. Keep your hand loose; steady rhythm beats tense muscles.',
  };
}

export default function CpsTestWidget() {
  const [mode, setMode] = useState<CpsMode>('left');
  const [duration, setDuration] = useState<CpsDuration>(5);
  const [status, setStatus] = useState<'idle' | 'running' | 'done'>('idle');
  const [clicks, setClicks] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [peakCps, setPeakCps] = useState(0);
  const [samples, setSamples] = useState<number[]>([]);
  const [avgGapMs, setAvgGapMs] = useState<number | null>(null);
  const [consistency, setConsistency] = useState<number | null>(null);
  const [bestMap, setBestMap] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [isNewBest, setIsNewBest] = useState(false);

  const startTimeRef = useRef<number | null>(null);
  const timestampsRef = useRef<number[]>([]);
  const timerRef = useRef<number | null>(null);
  const rippleIdRef = useRef(0);
  const lastSampleBucketRef = useRef(-1);
  const padRef = useRef<HTMLDivElement | null>(null);
  const statusRef = useRef<'idle' | 'running' | 'done'>('idle');
  const modeRef = useRef<CpsMode>('left');
  const durationRef = useRef<CpsDuration>(5);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);
  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  useEffect(() => {
    durationRef.current = duration;
  }, [duration]);

  // Load personal bests & optional URL query presets
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setBestMap(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }

    try {
      const params = new URLSearchParams(window.location.search);
      const qMode = params.get('mode');
      const qTime = Number(params.get('time'));
      if (qMode === 'left' || qMode === 'spacebar' || qMode === 'right' || qMode === 'keyboard') {
        setMode(qMode);
      }
      if ([1, 5, 10, 30, 60].includes(qTime)) {
        setDuration(qTime as CpsDuration);
      }
    } catch {
      // ignore URL errors
    }
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const computeTelemetry = useCallback((ts: number[]) => {
    if (ts.length < 2) {
      return { avg: null as number | null, cons: null as number | null };
    }
    const gaps: number[] = [];
    for (let i = 1; i < ts.length; i++) {
      gaps.push(ts[i] - ts[i - 1]);
    }
    const mean = gaps.reduce((a, b) => a + b, 0) / gaps.length;
    const variance = gaps.reduce((acc, g) => acc + Math.pow(g - mean, 2), 0) / gaps.length;
    const std = Math.sqrt(variance);
    const cv = mean > 0 ? std / mean : 0;
    const cons = Math.max(0, Math.min(100, Math.round((1 - Math.min(cv, 1)) * 100)));
    return { avg: Math.round(mean), cons };
  }, []);

  const finalizeTest = useCallback(() => {
    stopTimer();
    const dur = durationRef.current;
    const ts = timestampsRef.current;
    const finalClicks = ts.length;
    const finalCps = Number((finalClicks / dur).toFixed(2));
    const { avg, cons } = computeTelemetry(ts);

    setElapsedMs(dur * 1000);
    setClicks(finalClicks);
    setAvgGapMs(avg);
    setConsistency(cons);
    setStatus('done');

    const key = `${modeRef.current}_${dur}`;
    setBestMap((prev) => {
      const currentBest = prev[key] || 0;
      if (finalCps > currentBest) {
        setIsNewBest(true);
        const updated = { ...prev, [key]: finalCps };
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      }
      setIsNewBest(false);
      return prev;
    });
  }, [computeTelemetry, stopTimer]);

  const registerClick = useCallback(
    (clientX?: number, clientY?: number) => {
      if (statusRef.current === 'done') return;

      const now = performance.now();

      if (statusRef.current === 'idle') {
        startTimeRef.current = now;
        timestampsRef.current = [now];
        lastSampleBucketRef.current = 0;
        setSamples([1]);
        setClicks(1);
        setPeakCps(1);
        setElapsedMs(0);
        setAvgGapMs(null);
        setConsistency(null);
        setIsNewBest(false);
        setStatus('running');

        timerRef.current = window.setInterval(() => {
          if (startTimeRef.current === null) return;
          const dt = performance.now() - startTimeRef.current;
          const maxMs = durationRef.current * 1000;
          if (dt >= maxMs) {
            finalizeTest();
            return;
          }
          setElapsedMs(dt);

          // Sample rolling CPS for sparkline (~16–20 points across duration)
          const bucketSize = Math.max(200, Math.round(maxMs / 20));
          const bucket = Math.floor(dt / bucketSize);
          if (bucket > lastSampleBucketRef.current) {
            lastSampleBucketRef.current = bucket;
            const windowMs = Math.min(1000, dt);
            const cutoff = performance.now() - windowMs;
            const inWindow = timestampsRef.current.filter((t) => t >= cutoff).length;
            const instCps = Number(((inWindow / windowMs) * 1000).toFixed(1));
            setSamples((prev) => [...prev.slice(-24), instCps]);
          }
        }, 50);
      } else if (statusRef.current === 'running') {
        const start = startTimeRef.current ?? now;
        if (now - start >= durationRef.current * 1000) {
          finalizeTest();
          return;
        }
        timestampsRef.current.push(now);
        const count = timestampsRef.current.length;
        setClicks(count);

        // Peak 1-second burst window
        const cutoff1s = now - 1000;
        let windowCount = 0;
        for (let i = timestampsRef.current.length - 1; i >= 0; i--) {
          if (timestampsRef.current[i] >= cutoff1s) windowCount++;
          else break;
        }
        setPeakCps((prev) => Math.max(prev, windowCount));
      }

      // Visual ripple
      if (padRef.current && clientX !== undefined && clientY !== undefined) {
        const rect = padRef.current.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        const id = ++rippleIdRef.current;
        setRipples((prev) => [...prev.slice(-8), { id, x, y }]);
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== id));
        }, 420);
      }
    },
    [finalizeTest]
  );

  const resetTest = useCallback(() => {
    stopTimer();
    startTimeRef.current = null;
    timestampsRef.current = [];
    lastSampleBucketRef.current = -1;
    setStatus('idle');
    setClicks(0);
    setElapsedMs(0);
    setPeakCps(0);
    setSamples([]);
    setAvgGapMs(null);
    setConsistency(null);
    setIsNewBest(false);
    setRipples([]);
  }, [stopTimer]);

  useEffect(() => () => stopTimer(), [stopTimer]);

  // Keyboard listener for Spacebar & Any Key modes
  useEffect(() => {
    if (mode !== 'spacebar' && mode !== 'keyboard') return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return; // Strict anti-hold guard
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }

      if (mode === 'spacebar') {
        if (e.code !== 'Space') return;
        e.preventDefault();
        if (statusRef.current === 'done') return;
        registerClick();
      } else if (mode === 'keyboard') {
        if (['Tab', 'Escape', 'Meta', 'OS', 'F5', 'F12'].includes(e.key)) return;
        if (e.code === 'Space') e.preventDefault();
        if (statusRef.current === 'done') return;
        registerClick();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, registerClick]);

  const handleModeChange = (nextMode: CpsMode) => {
    setMode(nextMode);
    resetTest();
  };

  const handleDurationChange = (nextDuration: CpsDuration) => {
    setDuration(nextDuration);
    resetTest();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (status === 'done') return;
    if (mode === 'left' && (e.button === 0 || e.pointerType === 'touch')) {
      registerClick(e.clientX, e.clientY);
    } else if (mode === 'right' && e.button === 2) {
      e.preventDefault();
      e.stopPropagation();
      registerClick(e.clientX, e.clientY);
    }
  };

  const activeModeMeta = MODES.find((m) => m.id === mode)!;
  const remainingSec = Math.max(0, duration - elapsedMs / 1000);
  const currentCps = useMemo(() => {
    if (status === 'done') return Number((clicks / duration).toFixed(2));
    if (status === 'running' && elapsedMs > 50) {
      return Number((clicks / (elapsedMs / 1000)).toFixed(2));
    }
    return clicks > 0 ? Number(clicks.toFixed(2)) : 0;
  }, [status, clicks, duration, elapsedMs]);

  const pbKey = `${mode}_${duration}`;
  const personalBest = bestMap[pbKey] || 0;
  const tier = getSkillTier(currentCps);

  const handleCopyScore = async () => {
    const text = `My ${activeModeMeta.label} (${duration}s) score: ${currentCps.toFixed(2)} CPS (${clicks} clicks, ${tier.label}) on https://www.moderntrendsnow.store/tools/cps-test`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  // Pure SVG sparkline path
  const sparkPath = useMemo(() => {
    if (samples.length < 2) return '';
    const maxVal = Math.max(10, ...samples);
    const w = 320;
    const h = 56;
    return samples
      .map((v, i) => {
        const x = (i / (samples.length - 1)) * w;
        const y = h - (v / maxVal) * (h - 8) - 4;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  }, [samples]);

  return (
    <div className="rounded-3xl border border-white/10 bg-[#0b0e17] p-5 sm:p-8 shadow-2xl">
      {/* Mode Selector Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
          {MODES.map((m) => {
            const active = m.id === mode;
            return (
              <button
                key={m.id}
                type="button"
                onClick={(e) => {
                  e.currentTarget.blur();
                  handleModeChange(m.id);
                }}
                className={`inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition border ${
                  active
                    ? 'bg-emerald-400/15 border-emerald-400/60 text-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.15)]'
                    : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                {m.icon === 'mouse' ? (
                  <MousePointerClick className="h-3.5 w-3.5" />
                ) : (
                  <Keyboard className="h-3.5 w-3.5" />
                )}
                <span>{m.short}</span>
              </button>
            );
          })}
        </div>

        {/* Duration Selector */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mr-1">Timer:</span>
          {DURATIONS.map((d) => {
            const active = d === duration;
            return (
              <button
                key={d}
                type="button"
                onClick={(e) => {
                  e.currentTarget.blur();
                  handleDurationChange(d);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition border ${
                  active
                    ? 'bg-amber-400/15 border-amber-400/60 text-amber-300'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white hover:bg-white/[0.07]'
                }`}
              >
                {d}s
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Telemetry Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <div className="rounded-2xl border border-white/10 bg-[#07090f] p-4">
          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">Time Left</div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-white tabular-nums">
            {remainingSec.toFixed(2)}<span className="text-sm text-slate-500 ml-0.5">s</span>
          </div>
        </div>
        <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.05] p-4">
          <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 mb-1">Live CPS</div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-300 tabular-nums">
            {currentCps.toFixed(2)}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#07090f] p-4">
          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">Total Clicks</div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-white tabular-nums">{clicks}</div>
        </div>
        <div className="rounded-2xl border border-amber-400/20 bg-amber-500/[0.04] p-4">
          <div className="text-[10px] font-mono uppercase tracking-wider text-amber-300 mb-1 flex items-center gap-1">
            <Trophy className="h-3 w-3" /> Best ({duration}s)
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-amber-300 tabular-nums">
            {personalBest.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Main Interactive Test Pad */}
      <div
        ref={padRef}
        role="button"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onContextMenu={(e) => e.preventDefault()}
        className={`relative overflow-hidden select-none touch-manipulation rounded-3xl border-2 min-h-[240px] sm:min-h-[270px] flex flex-col items-center justify-center p-6 text-center transition cursor-pointer ${
          status === 'running'
            ? 'border-emerald-400/70 bg-gradient-to-br from-emerald-500/10 via-[#0d141d] to-[#0a0f18] shadow-[0_0_40px_rgba(52,211,153,0.12)]'
            : status === 'done'
            ? 'border-amber-400/60 bg-gradient-to-br from-amber-500/10 via-[#0f131f] to-[#0a0d16]'
            : 'border-white/15 bg-gradient-to-br from-white/[0.04] via-[#0c101b] to-[#07090f] hover:border-emerald-400/50'
        }`}
      >
        {/* Ripples */}
        {ripples.map((r) => (
          <span
            key={r.id}
            className="pointer-events-none absolute rounded-full bg-emerald-400/25 animate-ping"
            style={{
              left: r.x - 24,
              top: r.y - 24,
              width: 48,
              height: 48,
            }}
          />
        ))}

        {status === 'idle' && (
          <div className="relative z-10 max-w-md space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-300">
              <Zap className="h-3.5 w-3.5" />
              {activeModeMeta.label} · {duration} Second Test
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {mode === 'spacebar'
                ? 'Press Spacebar to Start'
                : mode === 'keyboard'
                ? 'Tap Any Key to Start'
                : mode === 'right'
                ? 'Right-Click Here to Start'
                : 'Click Here to Start'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{activeModeMeta.hint}</p>
          </div>
        )}

        {status === 'running' && (
          <div className="relative z-10 space-y-2">
            <div className="text-5xl sm:text-6xl font-black font-mono text-emerald-300 tabular-nums">
              {clicks}
            </div>
            <div className="text-xs font-mono uppercase tracking-widest text-emerald-200/80">
              Keep going! {remainingSec.toFixed(1)}s left
            </div>
          </div>
        )}

        {status === 'done' && (
          <div className="relative z-10 max-w-lg space-y-4">
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-mono font-bold ${tier.badge}`}>
                <Gauge className="h-3.5 w-3.5" />
                {tier.label}
              </span>
              {isNewBest && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-400/15 px-3 py-1 text-xs font-mono font-bold text-amber-300">
                  <Trophy className="h-3.5 w-3.5" />
                  New Personal Best!
                </span>
              )}
            </div>
            <div className="text-4xl sm:text-5xl font-black font-mono text-white tabular-nums">
              {currentCps.toFixed(2)} <span className="text-xl text-emerald-300">CPS</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {clicks} clicks in {duration}s. {tier.note}
            </p>
            <div className="flex items-center justify-center gap-3 pt-1 flex-wrap">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  resetTest();
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 text-xs font-mono font-bold text-[#07090f] hover:bg-emerald-300 transition"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Try Again
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCopyScore();
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-mono font-bold text-white hover:bg-white/10 transition"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Score Copied!' : 'Copy Score'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Pro Telemetry Strip */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 rounded-2xl border border-white/10 bg-[#07090f] p-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
              <Activity className="h-3.5 w-3.5 text-emerald-400" />
              Live CPS Curve
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              {samples.length < 2 ? 'Start clicking to plot burst rhythm' : `Peak 1s burst: ${peakCps} CPS`}
            </div>
          </div>
          <svg viewBox="0 0 320 56" className="w-40 sm:w-56 h-12 shrink-0 overflow-visible" aria-hidden="true">
            <line x1="0" y1="52" x2="320" y2="52" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            {sparkPath && (
              <path
                d={sparkPath}
                fill="none"
                stroke="#34d399"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>
        </div>

        <div className="md:col-span-5 grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-white/10 bg-[#07090f] p-3 text-center">
            <div className="text-[10px] font-mono uppercase text-slate-500">Peak 1s</div>
            <div className="text-base font-black font-mono text-amber-300 tabular-nums">{peakCps}</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#07090f] p-3 text-center">
            <div className="text-[10px] font-mono uppercase text-slate-500">Avg Gap</div>
            <div className="text-base font-black font-mono text-white tabular-nums">
              {avgGapMs !== null ? `${avgGapMs}ms` : '--'}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#07090f] p-3 text-center">
            <div className="text-[10px] font-mono uppercase text-slate-500">Steady</div>
            <div className="text-base font-black font-mono text-emerald-300 tabular-nums">
              {consistency !== null ? `${consistency}%` : '--'}
            </div>
          </div>
        </div>
      </div>

      {/* Integrity Bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          Anti-repeat key-hold guard active for Spacebar &amp; Keyboard modes
        </span>
        {status !== 'idle' && (
          <button
            type="button"
            onClick={resetTest}
            className="text-slate-400 hover:text-white underline underline-offset-2 transition"
          >
            Reset test
          </button>
        )}
      </div>
    </div>
  );
}
