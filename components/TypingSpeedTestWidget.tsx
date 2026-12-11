'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { Keyboard, RotateCcw, Gauge, CheckCircle2, Sparkles, Timer, Award, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { sound } from '../lib/sound';

type DurationSec = 15 | 30 | 60;
type ModeKey = 'everyday' | 'common' | 'developer';

const PASSAGES: Record<ModeKey, { label: string; badge: string; texts: string[] }> = {
  everyday: {
    label: 'Standard Prose',
    badge: 'Global Baseline',
    texts: [
      'A calm minimalist workspace helps your hands move across the keyboard without stiffness or hesitation. When your elbows rest near a ninety degree angle and your wrists hover neutrally above the keycaps, typing speed rises naturally while daily fatigue stays low.',
      'Good posture transforms long remote work sessions into effortless flow. Keep your monitor aligned with eye level, choose tactile switches that suit your finger weight, and focus on crisp accuracy before chasing triple digit speed milestones every morning.',
    ],
  },
  common: {
    label: 'Fast Top-200 Words',
    badge: 'Max Speed Mode',
    texts: [
      'time work think right before place little through house every small system move world start between point group keep under light high while number great follow early hand around state line never turn look more just take know year people would make good',
      'clean fast clear focus daily plan build simple desk frame lamp mouse screen chair cable tray shelf wood space smooth quiet steady pace find next check show real learn grow sharp strong quick track reach measure count',
    ],
  },
  developer: {
    label: 'Developer & Tech',
    badge: 'Code + Symbols',
    texts: [
      'const calcNetWpm = (correctChars: number, secs: number) => Math.round((correctChars / 5) / (secs / 60)); Clear naming and balanced mechanical switches reduce syntax typos during late afternoon code reviews and terminal sprints.',
      'export interface DeskSetup { heightCm: number; switchType: "linear" | "tactile"; wpmTarget: number; } Keep monitor glow low-glare, route USB-C power under the tray, and aim for ninety-five percent accuracy first.',
    ],
  },
};

function getTier(wpm: number) {
  if (wpm >= 100) {
    return {
      tier: 'Elite Speed (Top 1%)',
      percentile: 'Top 1% Worldwide',
      color: 'text-emerald-300',
      border: 'border-emerald-400/40 bg-emerald-500/10',
      summary: 'Faster than 99% of typists. Precision low-profile switches or tuned linear mechanical stems maximize effortless bursts.',
    };
  }
  if (wpm >= 75) {
    return {
      tier: 'Pro / Fast Typist (Top 10%)',
      percentile: 'Top 10% Worldwide',
      color: 'text-cyan-300',
      border: 'border-cyan-400/40 bg-cyan-500/10',
      summary: 'Well above the 65 WPM software developer & fast office benchmark. Consistency and neutral wrist height lock in accuracy.',
    };
  }
  if (wpm >= 55) {
    return {
      tier: 'Above Average Office Pro',
      percentile: 'Top 28% Worldwide',
      color: 'text-amber-300',
      border: 'border-amber-400/40 bg-amber-500/10',
      summary: 'Beats the 40 WPM global average easily. A padded walnut wrist rest and tactile feedback help push cleanly past 75 WPM.',
    };
  }
  if (wpm >= 35) {
    return {
      tier: 'Global Average (35–54 WPM)',
      percentile: 'Middle 45%–60%',
      color: 'text-white',
      border: 'border-white/20 bg-white/5',
      summary: 'Right at the 40 WPM worldwide average! Practising 10 minutes daily without looking down can add +15 to +20 WPM inside three weeks.',
    };
  }
  return {
    tier: 'Building Foundation (<35 WPM)',
    percentile: 'Steady Learner',
    color: 'text-slate-200',
    border: 'border-white/15 bg-white/5',
    summary: 'Focus on touch-typing accuracy (92%+) with elbows aligned to your keyboard deck—speed follows naturally once muscle memory sets.',
  };
}

export default function TypingSpeedTestWidget() {
  const [duration, setDuration] = useState<DurationSec>(30);
  const [mode, setMode] = useState<ModeKey>('everyday');
  const [passageIdx, setPassageIdx] = useState<number>(0);
  const [typed, setTyped] = useState<string>('');
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [status, setStatus] = useState<'idle' | 'running' | 'finished'>('idle');
  const [keySound, setKeySound] = useState<boolean>(true);
  const [quickWpmCheck, setQuickWpmCheck] = useState<number>(48);

  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const targetText = useMemo(() => {
    const arr = PASSAGES[mode].texts;
    return arr[passageIdx % arr.length];
  }, [mode, passageIdx]);

  // Countdown timer loop
  useEffect(() => {
    if (status !== 'running') return;
    const interval = setInterval(() => {
      if (!startTimeRef.current) return;
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const remaining = Math.max(0, duration - elapsed);
      setTimeLeft(remaining);
      if (remaining === 0) {
        setStatus('finished');
        sound.playChime();
        clearInterval(interval);
      }
    }, 200);
    return () => clearInterval(interval);
  }, [status, duration]);

  const stats = useMemo(() => {
    let correctChars = 0;
    let errorChars = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === targetText[i]) {
        correctChars++;
      } else {
        errorChars++;
      }
    }
    const elapsedSeconds =
      status === 'idle'
        ? 0
        : status === 'finished'
        ? Math.max(1, duration - timeLeft)
        : startTimeRef.current
        ? Math.max(1, (Date.now() - startTimeRef.current) / 1000)
        : 1;

    const elapsedMin = Math.max(elapsedSeconds / 60, 1 / 60);
    const grossWpm = Math.round(typed.length / 5 / elapsedMin);
    const netWpm = Math.max(0, Math.round(correctChars / 5 / elapsedMin));
    const accuracy = typed.length === 0 ? 100 : Math.round((correctChars / typed.length) * 100);
    const cpm = Math.round(correctChars / elapsedMin);

    return {
      correctChars,
      errorChars,
      grossWpm,
      netWpm,
      accuracy,
      cpm,
      tierInfo: getTier(netWpm),
    };
  }, [typed, targetText, status, duration, timeLeft]);

  const quickTier = useMemo(() => getTier(quickWpmCheck), [quickWpmCheck]);

  const resetTest = (newDuration?: DurationSec, newMode?: ModeKey, nextText?: boolean) => {
    sound.playTick();
    const d = newDuration ?? duration;
    setDuration(d);
    setTimeLeft(d);
    if (newMode) setMode(newMode);
    if (nextText) setPassageIdx((p) => p + 1);
    setTyped('');
    setStatus('idle');
    startTimeRef.current = null;
    setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (status === 'finished') return;
    const val = e.target.value.slice(0, targetText.length);

    if (status === 'idle' && val.length > 0) {
      startTimeRef.current = Date.now();
      setStatus('running');
    }

    if (val.length > typed.length && keySound) {
      sound.playTick();
    }

    setTyped(val);

    if (val.length >= targetText.length) {
      setStatus('finished');
      sound.playChime();
    }
  };

  return (
    <div className="my-8 rounded-2xl border border-amber-400/25 bg-[#0c0f18] p-5 sm:p-7 shadow-2xl text-left">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400">
            <Keyboard className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-white leading-tight">
              Live Typing Speed Test &amp; WPM Benchmark (2026)
            </h2>
            <p className="text-xs text-slate-400 font-light mt-0.5">
              Start typing below to measure your exact Net WPM, Raw Speed, CPM &amp; Global Percentile.
            </p>
          </div>
        </div>

        {/* Sound & Reset Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              sound.playTick();
              setKeySound((s) => !s);
            }}
            className={`px-3 py-1.5 rounded-lg border text-[11px] font-mono inline-flex items-center gap-1.5 transition ${
              keySound
                ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
                : 'border-white/10 bg-[#07090f] text-slate-400'
            }`}
            title="Toggle tactile keystroke feedback"
          >
            {keySound ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>Key Click</span>
          </button>
          <button
            type="button"
            onClick={() => resetTest(duration, mode, true)}
            className="px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:border-amber-400/40 text-xs font-mono text-slate-200 inline-flex items-center gap-1.5 transition"
          >
            <RotateCcw className="h-3.5 w-3.5 text-amber-400" />
            <span>New Text</span>
          </button>
        </div>
      </div>

      {/* Duration & Passage Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        <div className="p-3 rounded-xl bg-[#07090f] border border-white/10 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase text-slate-400 flex items-center gap-1.5">
            <Timer className="h-3.5 w-3.5 text-amber-400" />
            <span>Duration:</span>
          </span>
          <div className="flex items-center gap-1.5">
            {([15, 30, 60] as DurationSec[]).map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => resetTest(sec, mode, false)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border transition ${
                  duration === sec
                    ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                    : 'border-white/10 bg-[#0c0f18] text-slate-300 hover:border-white/30'
                }`}
              >
                {sec}s
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#07090f] border border-white/10 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase text-slate-400">Text Mode:</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {(Object.keys(PASSAGES) as ModeKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => resetTest(duration, key, false)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition ${
                  mode === key
                    ? 'border-cyan-400 bg-cyan-500/15 text-cyan-300'
                    : 'border-white/10 bg-[#0c0f18] text-slate-300 hover:border-white/30'
                }`}
              >
                {PASSAGES[key].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Telemetry Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <div className="p-3.5 rounded-xl border border-amber-400/25 bg-[#07090f]">
          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Net Speed</div>
          <div className="text-2xl sm:text-3xl font-black text-amber-400 mt-0.5 tabular-nums">
            {stats.netWpm} <span className="text-xs font-mono text-slate-400">WPM</span>
          </div>
        </div>
        <div className="p-3.5 rounded-xl border border-white/10 bg-[#07090f]">
          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Accuracy</div>
          <div className={`text-2xl sm:text-3xl font-black mt-0.5 tabular-nums ${stats.accuracy >= 94 ? 'text-emerald-400' : 'text-amber-300'}`}>
            {stats.accuracy}%
          </div>
        </div>
        <div className="p-3.5 rounded-xl border border-white/10 bg-[#07090f]">
          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Raw / CPM</div>
          <div className="text-2xl sm:text-3xl font-black text-cyan-300 mt-0.5 tabular-nums">
            {stats.cpm} <span className="text-xs font-mono text-slate-400">CPM</span>
          </div>
        </div>
        <div className="p-3.5 rounded-xl border border-white/10 bg-[#07090f]">
          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Time Left</div>
          <div className={`text-2xl sm:text-3xl font-black mt-0.5 tabular-nums ${timeLeft <= 5 && status === 'running' ? 'text-rose-400' : 'text-white'}`}>
            {timeLeft}s
          </div>
        </div>
      </div>

      {/* Interactive Passage Box */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="relative p-5 sm:p-6 rounded-2xl bg-[#07090f] border border-white/15 hover:border-amber-400/40 focus-within:border-amber-400 transition cursor-text"
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-3">
          <span className="text-emerald-400 font-bold">
            {status === 'idle'
              ? 'TAP OR CLICK HERE & START TYPING TO BEGIN TIMER'
              : status === 'running'
              ? `ACTIVE — ${typed.length}/${targetText.length} CHARS`
              : 'TEST COMPLETE — REVIEW YOUR BENCHMARK BELOW'}
          </span>
          <span className="hidden sm:inline text-slate-500">Global Avg: 40 WPM | Pro: 75+ WPM</span>
        </div>

        <div className="font-mono text-base sm:text-lg leading-relaxed tracking-wide select-none break-words">
          {targetText.split('').map((char, idx) => {
            const isTyped = idx < typed.length;
            const isCurrent = idx === typed.length && status !== 'finished';
            let cls = 'text-slate-400';
            if (isTyped) {
              cls = typed[idx] === char ? 'text-emerald-400' : 'text-rose-300 bg-rose-500/25 rounded px-[1px]';
            }
            return (
              <span
                key={idx}
                className={`${cls} ${isCurrent ? 'border-l-2 border-amber-400 bg-amber-400/15 text-white animate-pulse' : ''}`}
              >
                {char}
              </span>
            );
          })}
        </div>

        {/* Accessible Input Layer for Mobile & Desktop Keyboards */}
        <textarea
          ref={inputRef}
          value={typed}
          onChange={handleInputChange}
          aria-label="Type the passage text above"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          disabled={status === 'finished'}
          rows={2}
          placeholder="Tap here on mobile or start typing on your keyboard..."
          className="mt-4 w-full rounded-xl bg-[#0c0f18] border border-white/10 focus:border-amber-400 px-3.5 py-2.5 text-sm font-mono text-white placeholder-slate-500 outline-none resize-none"
        />
      </div>

      {/* Live Result Breakdown Banner (Always Visible Upon Completion) */}
      {status === 'finished' && (
        <div className={`mt-5 p-5 rounded-2xl border ${stats.tierInfo.border} space-y-3`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Award className={`h-5 w-5 ${stats.tierInfo.color}`} />
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Your Verified Result ({duration}s {PASSAGES[mode].label})
                </div>
                <div className={`text-lg sm:text-xl font-black ${stats.tierInfo.color}`}>
                  {stats.netWpm} WPM &bull; {stats.tierInfo.tier}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => resetTest(duration, mode, true)}
              className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-mono text-xs font-black transition inline-flex items-center gap-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Run Next Test</span>
            </button>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 font-light leading-relaxed">
            <strong className="text-white">Percentile ({stats.tierInfo.percentile}):</strong> {stats.tierInfo.summary} Accuracy:{' '}
            <strong className="text-emerald-300">{stats.accuracy}%</strong> ({stats.errorChars} errors).
          </p>
          <div className="pt-2 border-t border-white/10 flex flex-wrap gap-3 text-xs font-mono">
            <Link href="/#product-cnc-low-profile-75-keyboard" className="text-amber-300 hover:underline inline-flex items-center gap-1 font-bold">
              <span>Upgrade Switches: CNC Low-Profile 75% Keyboard</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
            <Link href="/#product-magnetic-pomodoro-flip-timer" className="text-emerald-300 hover:underline inline-flex items-center gap-1 font-bold">
              <span>Pair With Flip Pomodoro Timer</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
            <Link href="/tools/desk-mat-keyboard-fit-calculator" className="text-cyan-300 hover:underline inline-flex items-center gap-1 font-bold">
              <span>Check Desk Mat &amp; Keyboard Ergonomic Fit</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      )}

      {/* Quick Existing WPM Percentile Estimator */}
      <div className="mt-6 pt-5 border-t border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
            <Gauge className="h-4 w-4 text-emerald-400" />
            <span>Already Know Your WPM? Slide to Check Rank vs Global Average (40 WPM)</span>
          </div>
          <span className="text-sm font-mono font-black text-emerald-300">{quickWpmCheck} WPM</span>
        </div>
        <input
          type="range"
          min={15}
          max={140}
          step={1}
          value={quickWpmCheck}
          onChange={(e) => setQuickWpmCheck(Number(e.target.value))}
          aria-label="Compare WPM score against global average"
          className="w-full accent-emerald-400 cursor-pointer"
        />
        <div className="mt-2.5 p-3.5 rounded-xl bg-[#07090f] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
            <span className="text-slate-200">
              <strong className={quickTier.color}>{quickTier.tier}</strong> ({quickTier.percentile}) &mdash;{' '}
              <span className="text-slate-400">{quickWpmCheck >= 40 ? `+${quickWpmCheck - 40} WPM above` : `${40 - quickWpmCheck} WPM below`} global average.</span>
            </span>
          </div>
          <Link href="/blog/mechanical-keyboard-switch-types-acoustic-dampening-thock-guide" className="text-amber-400 font-mono font-bold hover:underline shrink-0 inline-flex items-center gap-1">
            <Sparkles className="h-3 w-3" />
            <span>Faster Switch Guide</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
