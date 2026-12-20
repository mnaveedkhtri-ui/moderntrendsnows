'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Zap,
  Volume2,
  Flag,
  Palette,
  RotateCcw,
  Copy,
  Check,
  Trophy,
  Timer,
  AlertTriangle,
  Keyboard,
} from 'lucide-react';

type Mode = 'visual' | 'f1' | 'audio' | 'color';
type Phase = 'idle' | 'waiting' | 'ready' | 'result' | 'tooSoon';

const DECOY_COLORS = [
  { name: 'AMBER', bg: 'bg-amber-600' },
  { name: 'SKY BLUE', bg: 'bg-sky-600' },
  { name: 'PURPLE', bg: 'bg-purple-600' },
];

function getTier(ms: number) {
  if (ms < 160) return { label: 'Pro / Esports Tier', pct: 'Top 1%', color: 'text-emerald-300' };
  if (ms < 200) return { label: 'Elite / Competitive', pct: 'Top 10%', color: 'text-sky-300' };
  if (ms < 240) return { label: 'Above Average', pct: 'Top 35%', color: 'text-amber-300' };
  if (ms < 290) return { label: 'Human Average', pct: 'Average (~250 ms)', color: 'text-white' };
  return { label: 'Warm-Up / Casual', pct: 'Below Avg', color: 'text-rose-300' };
}

export default function ReactionTimeWidget() {
  const [mode, setMode] = useState<Mode>('visual');
  const [phase, setPhase] = useState<Phase>('idle');
  const [lastMs, setLastMs] = useState<number | null>(null);
  const [history, setHistory] = useState<number[]>([]);
  const [f1Lights, setF1Lights] = useState<number>(0); // 0..5
  const [colorPrompt, setColorPrompt] = useState<{ label: string; bg: string; isTarget: boolean }>({
    label: 'WAIT FOR EMERALD',
    bg: 'bg-slate-800',
    isTarget: false,
  });
  const [copied, setCopied] = useState<boolean>(false);

  // Ruler drop mini-calculator
  const [rulerCm, setRulerCm] = useState<number>(22);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const f1IntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const colorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startTimeRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const clearAllTimers = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (f1IntervalRef.current) {
      clearInterval(f1IntervalRef.current);
      f1IntervalRef.current = null;
    }
    if (colorTimerRef.current) {
      clearTimeout(colorTimerRef.current);
      colorTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearAllTimers();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [clearAllTimers]);

  const playBeep = useCallback(() => {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 1000;
    g.gain.setValueAtTime(0.001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.35, ctx.currentTime + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.24);
  }, []);

  const startRound = useCallback(() => {
    clearAllTimers();
    setPhase('waiting');
    setLastMs(null);
    setF1Lights(0);

    if (mode === 'visual' || mode === 'audio') {
      const delay = 1400 + Math.random() * 2800;
      timerRef.current = setTimeout(() => {
        if (mode === 'audio') {
          playBeep();
        }
        startTimeRef.current = performance.now();
        setPhase('ready');
      }, delay);
      return;
    }

    if (mode === 'f1') {
      let lit = 0;
      f1IntervalRef.current = setInterval(() => {
        lit += 1;
        setF1Lights(lit);
        if (lit >= 5) {
          if (f1IntervalRef.current) {
            clearInterval(f1IntervalRef.current);
            f1IntervalRef.current = null;
          }
          const holdDelay = 900 + Math.random() * 2600;
          timerRef.current = setTimeout(() => {
            setF1Lights(0);
            startTimeRef.current = performance.now();
            setPhase('ready');
          }, holdDelay);
        }
      }, 650);
      return;
    }

    // Color choice mode: show 1-3 decoys then Emerald
    const totalDecoys = 1 + Math.floor(Math.random() * 2);
    let shown = 0;

    const showNextColor = () => {
      if (shown < totalDecoys) {
        const decoy = DECOY_COLORS[Math.floor(Math.random() * DECOY_COLORS.length)];
        setColorPrompt({ label: `${decoy.name} - WAIT!`, bg: decoy.bg, isTarget: false });
        shown += 1;
        colorTimerRef.current = setTimeout(showNextColor, 900 + Math.random() * 700);
      } else {
        setColorPrompt({ label: 'EMERALD - CLICK NOW!', bg: 'bg-emerald-500', isTarget: true });
        startTimeRef.current = performance.now();
        setPhase('ready');
      }
    };

    setColorPrompt({ label: 'WATCH FOR EMERALD...', bg: 'bg-rose-700', isTarget: false });
    colorTimerRef.current = setTimeout(showNextColor, 900 + Math.random() * 900);
  }, [clearAllTimers, mode, playBeep]);

  const handleAction = useCallback(() => {
    if (phase === 'idle' || phase === 'result' || phase === 'tooSoon') {
      startRound();
      return;
    }
    if (phase === 'waiting') {
      clearAllTimers();
      setF1Lights(0);
      setPhase('tooSoon');
      return;
    }
    if (phase === 'ready') {
      const elapsed = Math.round(performance.now() - startTimeRef.current);
      setLastMs(elapsed);
      setHistory((prev) => {
        const next = [...prev, elapsed];
        return next.length > 5 ? next.slice(next.length - 5) : next;
      });
      setPhase('result');
    }
  }, [clearAllTimers, phase, startRound]);

  // Spacebar support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        e.preventDefault();
        if (e.repeat) return;
        handleAction();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAction]);

  const switchMode = (nextMode: Mode) => {
    clearAllTimers();
    setMode(nextMode);
    setPhase('idle');
    setLastMs(null);
    setF1Lights(0);
    setHistory([]);
  };

  const avgMs = history.length > 0 ? Math.round(history.reduce((a, b) => a + b, 0) / history.length) : null;
  const bestMs = history.length > 0 ? Math.min(...history) : null;
  const spreadMs = history.length >= 2 ? Math.max(...history) - Math.min(...history) : null;
  const activeTier = avgMs !== null ? getTier(avgMs) : null;

  // Physics: t = sqrt(2 * d / g), d in meters, g = 9.80665 m/s^2
  const rulerMs = Math.round(Math.sqrt((2 * (rulerCm / 100)) / 9.80665) * 1000);

  const copyScore = () => {
    const text = `Reaction Time Test (${mode.toUpperCase()}): Avg ${avgMs ?? '-'} ms | Best ${bestMs ?? '-'} ms | Rounds: [${history.join(', ')}] ms | Tier: ${activeTier?.label ?? '-'} | moderntrendsnow.store/tools/reaction-time-test`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  // Determine arena classes
  let arenaBg = 'bg-[#07090f] border-white/15 hover:border-emerald-400/50';
  if (phase === 'waiting') {
    arenaBg = mode === 'color' ? `${colorPrompt.bg} border-white/25` : 'bg-rose-700 border-rose-400/60';
  } else if (phase === 'ready') {
    arenaBg = 'bg-emerald-500 border-emerald-300 text-slate-950';
  } else if (phase === 'tooSoon') {
    arenaBg = 'bg-amber-600 border-amber-300';
  }

  return (
    <div className="rounded-3xl border border-emerald-400/25 bg-[#0b0e17] p-5 sm:p-8 shadow-2xl shadow-emerald-950/20 space-y-6">
      {/* Mode Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          { id: 'visual', label: 'Visual (Green)', icon: Zap },
          { id: 'f1', label: 'F1 Lights Out', icon: Flag },
          { id: 'audio', label: 'Sound Beep', icon: Volume2 },
          { id: 'color', label: 'Color Choice', icon: Palette },
        ].map((item) => {
          const Icon = item.icon;
          const active = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => switchMode(item.id as Mode)}
              className={`flex items-center justify-center gap-2 rounded-2xl px-3 py-3 text-xs sm:text-sm font-bold border transition cursor-pointer ${
                active
                  ? 'border-emerald-400 bg-emerald-500/15 text-emerald-200'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Arena */}
      <div
        role="button"
        tabIndex={0}
        onMouseDown={(e) => {
          if (e.button !== 0) return;
          handleAction();
        }}
        className={`relative select-none rounded-3xl border-2 min-h-[290px] sm:min-h-[340px] flex flex-col items-center justify-center p-6 text-center transition-colors duration-75 cursor-pointer ${arenaBg}`}
      >
        {mode === 'f1' && (phase === 'waiting' || phase === 'idle' || phase === 'ready') && (
          <div className="flex items-center gap-3 sm:gap-5 mb-6 bg-black/40 border border-white/10 rounded-2xl px-5 py-3.5">
            {[1, 2, 3, 4, 5].map((idx) => (
              <div
                key={idx}
                className={`h-9 w-9 sm:h-12 sm:w-12 rounded-full border-2 transition-all duration-75 ${
                  phase === 'waiting' && idx <= f1Lights
                    ? 'bg-rose-500 border-rose-200 shadow-lg shadow-rose-500/70'
                    : 'bg-zinc-900 border-zinc-700'
                }`}
              />
            ))}
          </div>
        )}

        {phase === 'idle' && (
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-mono uppercase text-emerald-300 font-bold">
              <Keyboard className="h-3.5 w-3.5" />
              Click or Press Spacebar
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              {mode === 'visual' && 'Wait for Green, Then Click'}
              {mode === 'f1' && 'F1 Start: Click When Lights Go Out'}
              {mode === 'audio' && 'Sound Reflex: Click on the Beep'}
              {mode === 'color' && 'Color Choice: Click Only on Emerald'}
            </h2>
            <p className="text-sm text-slate-300 max-w-md mx-auto">
              Tap anywhere inside this panel or press <strong className="text-white">Spacebar</strong> to begin your 5-round average.
            </p>
          </div>
        )}

        {phase === 'waiting' && (
          <div className="space-y-2">
            <div className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              {mode === 'color' ? colorPrompt.label : mode === 'f1' ? 'LIGHTS ON...' : mode === 'audio' ? 'LISTEN FOR BEEP...' : 'WAIT FOR GREEN...'}
            </div>
            <p className="text-xs sm:text-sm text-white/80 font-mono uppercase">Do not click yet</p>
          </div>
        )}

        {phase === 'ready' && (
          <div className="space-y-2">
            <div className="text-4xl sm:text-6xl font-black text-slate-950 tracking-tight">
              {mode === 'f1' ? 'GO! GO! GO!' : mode === 'audio' ? 'BEEP! CLICK!' : 'CLICK NOW!'}
            </div>
            <p className="text-xs sm:text-sm text-slate-900 font-mono font-bold uppercase">Tap or Press Spacebar</p>
          </div>
        )}

        {phase === 'tooSoon' && (
          <div className="space-y-2">
            <AlertTriangle className="h-10 w-10 text-white mx-auto" />
            <div className="text-3xl sm:text-4xl font-black text-white">Jump Start / Too Soon!</div>
            <p className="text-sm text-white/90">Click or press Spacebar to try this round again.</p>
          </div>
        )}

        {phase === 'result' && lastMs !== null && (
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase text-emerald-300 font-bold">
              Round {history.length} Result
            </div>
            <div className="text-5xl sm:text-7xl font-black font-mono text-white">{lastMs} ms</div>
            <div className={`text-sm font-bold ${getTier(lastMs).color}`}>
              {getTier(lastMs).label} ({getTier(lastMs).pct})
            </div>
            <p className="text-xs text-slate-400 pt-1">Click or press Spacebar to run the next round.</p>
          </div>
        )}
      </div>

      {/* Live Telemetry Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl border border-white/10 bg-[#07090f] p-4">
          <div className="text-[11px] font-mono uppercase text-slate-400 flex items-center gap-1">
            <Timer className="h-3.5 w-3.5 text-emerald-300" />
            Average ({history.length}/5)
          </div>
          <div className="text-2xl font-black font-mono text-emerald-300 mt-1">
            {avgMs !== null ? `${avgMs} ms` : '--'}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#07090f] p-4">
          <div className="text-[11px] font-mono uppercase text-slate-400 flex items-center gap-1">
            <Trophy className="h-3.5 w-3.5 text-amber-300" />
            Best Round
          </div>
          <div className="text-2xl font-black font-mono text-amber-300 mt-1">
            {bestMs !== null ? `${bestMs} ms` : '--'}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#07090f] p-4">
          <div className="text-[11px] font-mono uppercase text-slate-400">Consistency Spread</div>
          <div className="text-2xl font-black font-mono text-sky-300 mt-1">
            {spreadMs !== null ? `${spreadMs} ms` : '--'}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#07090f] p-4 flex flex-col justify-between">
          <div className="text-[11px] font-mono uppercase text-slate-400">Rank Tier</div>
          <div className={`text-sm sm:text-base font-black mt-1 ${activeTier?.color ?? 'text-slate-500'}`}>
            {activeTier ? activeTier.label : 'Complete 1 round'}
          </div>
        </div>
      </div>

      {/* Round Chips + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {[0, 1, 2, 3, 4].map((idx) => (
            <span
              key={idx}
              className={`px-3 py-1 rounded-lg font-mono text-xs border ${
                history[idx] !== undefined
                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200 font-bold'
                  : 'border-white/10 bg-white/[0.02] text-slate-500'
              }`}
            >
              R{idx + 1}: {history[idx] !== undefined ? `${history[idx]}ms` : '--'}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {history.length > 0 && (
            <button
              type="button"
              onClick={copyScore}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25 cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied Score' : 'Copy Score'}
            </button>
          )}
          <button
            type="button"
            onClick={() => switchMode(mode)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-300 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Built-in Ruler Drop Mini-Calculator */}
      <div className="rounded-2xl border border-white/10 bg-[#07090f] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-mono uppercase text-amber-300 font-bold">
            Ruler Drop Test Converter (cm to ms)
          </div>
          <p className="text-xs text-slate-400">
            Caught a dropped ruler at <strong className="text-white">{rulerCm} cm</strong>? Physics formula <span className="font-mono">t = sqrt(2d / g)</span>:
          </p>
        </div>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min={5}
            max={50}
            value={rulerCm}
            onChange={(e) => setRulerCm(Number(e.target.value))}
            aria-label="Ruler drop distance in cm"
            className="w-32 sm:w-40 accent-amber-400 cursor-pointer"
          />
          <div className="text-right min-w-[100px]">
            <div className="text-xl font-black font-mono text-amber-300">{rulerMs} ms</div>
            <div className="text-[10px] font-mono text-slate-400">{rulerCm} cm drop</div>
          </div>
        </div>
      </div>
    </div>
  );
}
