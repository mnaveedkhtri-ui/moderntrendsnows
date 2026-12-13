'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Crosshair, RotateCcw, Gauge, ArrowRight, CheckCircle2, Ruler } from 'lucide-react';
import { sound } from '../lib/sound';

type GameKey = 'valorant' | 'cs2' | 'overwatch' | 'apex' | 'fortnite';

const GAMES: Record<
  GameKey,
  {
    name: string;
    yaw: number;
    defaultSens: number;
    proMin: number;
    proMax: number;
    unitLabel: string;
  }
> = {
  valorant: {
    name: 'Valorant',
    yaw: 0.07,
    defaultSens: 0.35,
    proMin: 200,
    proMax: 400,
    unitLabel: 'Sens',
  },
  cs2: {
    name: 'Counter-Strike 2',
    yaw: 0.022,
    defaultSens: 1.1,
    proMin: 650,
    proMax: 1000,
    unitLabel: 'Sens',
  },
  overwatch: {
    name: 'Overwatch 2',
    yaw: 0.0066,
    defaultSens: 5.0,
    proMin: 2800,
    proMax: 4800,
    unitLabel: 'Sens',
  },
  apex: {
    name: 'Apex Legends',
    yaw: 0.022,
    defaultSens: 1.5,
    proMin: 800,
    proMax: 1400,
    unitLabel: 'Sens',
  },
  fortnite: {
    name: 'Fortnite (%)',
    yaw: 0.005555,
    defaultSens: 7.0,
    proMin: 4000,
    proMax: 7200,
    unitLabel: '%',
  },
};

const DPI_PRESETS = [400, 800, 1200, 1600, 3200];

export default function EdpiCalculatorWidget() {
  const [game, setGame] = useState<GameKey>('valorant');
  const [dpi, setDpi] = useState<number>(800);
  const [sens, setSens] = useState<number>(0.35);
  const [targetDpi, setTargetDpi] = useState<number>(800);

  const metrics = useMemo(() => {
    const active = GAMES[game];
    const safeDpi = Math.max(100, dpi);
    const safeSens = Math.max(0.01, sens);
    const edpi = Math.round(safeDpi * safeSens * 100) / 100;

    // Exact physical 360 degree turn distance
    const countsFor360 = 360 / (active.yaw * safeSens);
    const inPer360 = countsFor360 / safeDpi;
    const cmPer360 = inPer360 * 2.54;
    const cmPer180 = cmPer360 / 2;
    const inPer180 = inPer360 / 2;

    let styleLabel = 'Balanced Hybrid Aim';
    let styleColor = 'text-emerald-400';
    let matNote = 'Fits comfortably on a 31.5 x 15.5 inch extended desk mat beside a 75% keyboard.';

    if (cmPer360 >= 48) {
      styleLabel = 'Low Arm Aim (Ultra Precision)';
      styleColor = 'text-cyan-300';
      matNote = 'Large arm sweeps require an XXL 36 x 17 inch mat with 18+ inches of unobstructed mouse room.';
    } else if (cmPer360 < 26) {
      styleLabel = 'Fast Wrist / High Speed';
      styleColor = 'text-amber-300';
      matNote = 'Compact sweeps fit tight 40 to 44 inch desks cleanly; clean low-friction cloth or leather helps micro control.';
    }

    const inProBand = edpi >= active.proMin && edpi <= active.proMax;
    const proBadge = inProBand
      ? `Inside ${active.name} Pro Range (${active.proMin}-${active.proMax} eDPI)`
      : edpi < active.proMin
      ? `Slower than ${active.name} Pro Avg (${active.proMin}-${active.proMax} eDPI)`
      : `Faster than ${active.name} Pro Avg (${active.proMin}-${active.proMax} eDPI)`;

    // Cross-game matched sensitivity preserving identical cm/360 at targetDpi
    const safeTargetDpi = Math.max(100, targetDpi);
    const equivalents = (Object.keys(GAMES) as GameKey[]).map((key) => {
      const g = GAMES[key];
      const eqSens = 360 / ((cmPer360 / 2.54) * safeTargetDpi * g.yaw);
      const eqEdpi = eqSens * safeTargetDpi;
      return {
        key,
        name: g.name,
        sens: eqSens >= 3 ? eqSens.toFixed(2) : eqSens.toFixed(3),
        edpi: Math.round(eqEdpi),
      };
    });

    return {
      active,
      edpi,
      inPer360,
      cmPer360,
      cmPer180,
      inPer180,
      styleLabel,
      styleColor,
      matNote,
      proBadge,
      inProBand,
      equivalents,
    };
  }, [game, dpi, sens, targetDpi]);

  const handleGameSelect = (key: GameKey) => {
    sound.playTick();
    setGame(key);
    setSens(GAMES[key].defaultSens);
  };

  const handleReset = () => {
    sound.playTick();
    setGame('valorant');
    setDpi(800);
    setSens(0.35);
    setTargetDpi(800);
  };

  return (
    <div className="my-8 rounded-2xl border border-amber-400/25 bg-[#0c0f18] p-5 sm:p-7 shadow-2xl text-left">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400">
            <Crosshair className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-white leading-tight">
              eDPI Calculator &amp; cm/360&deg; Desk Sweep Converter
            </h2>
            <p className="text-xs text-slate-400 font-light mt-0.5">
              Compute true mouse eDPI, match sensitivity across games, and size your desk pad sweep width.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="px-3 py-1.5 rounded-lg border border-white/10 bg-[#07090f] text-xs font-mono text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition"
        >
          <RotateCcw className="h-3.5 w-3.5 text-amber-400" />
          <span>Reset</span>
        </button>
      </div>

      {/* Game Selector */}
      <div className="mb-5">
        <div className="text-[11px] font-mono uppercase text-slate-400 font-bold mb-2">
          1. Select Primary Game Engine
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(GAMES) as GameKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handleGameSelect(key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold border transition ${
                game === key
                  ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                  : 'border-white/10 bg-[#07090f] text-slate-300 hover:border-white/30'
              }`}
            >
              {GAMES[key].name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Inputs */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-xl bg-[#07090f] border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="dpi-input" className="text-xs font-mono uppercase text-slate-300 font-bold">
                Mouse Hardware DPI
              </label>
              <input
                id="dpi-input"
                type="number"
                min={100}
                max={16000}
                step={50}
                value={dpi}
                onChange={(e) => setDpi(Math.max(100, Math.min(16000, Number(e.target.value) || 400)))}
                className="w-24 rounded-lg bg-[#0c0f18] border border-white/15 px-2.5 py-1 text-right text-sm font-mono font-black text-amber-400 outline-none focus:border-amber-400"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {DPI_PRESETS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    sound.playTick();
                    setDpi(d);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition ${
                    dpi === d
                      ? 'border-emerald-400 bg-emerald-500/15 text-emerald-300'
                      : 'border-white/10 bg-[#0c0f18] text-slate-300 hover:border-white/30'
                  }`}
                >
                  {d} DPI
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#07090f] border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="sens-input" className="text-xs font-mono uppercase text-slate-300 font-bold">
                {metrics.active.name} Sensitivity
              </label>
              <input
                id="sens-input"
                type="number"
                min={0.01}
                max={100}
                step={0.01}
                value={sens}
                onChange={(e) => setSens(Math.max(0.01, Number(e.target.value) || 0.01))}
                className="w-24 rounded-lg bg-[#0c0f18] border border-white/15 px-2.5 py-1 text-right text-sm font-mono font-black text-cyan-300 outline-none focus:border-cyan-400"
              />
            </div>
            <p className="text-[11px] text-slate-400 font-light">
              Formula: <code className="text-emerald-300">eDPI = {dpi} DPI x {sens} = {metrics.edpi}</code>
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#07090f] border border-white/10 space-y-2.5">
            <div className="flex items-center justify-between">
              <label htmlFor="target-dpi" className="text-[11px] font-mono uppercase text-slate-400 font-bold">
                Convert Output For Target DPI:
              </label>
              <select
                id="target-dpi"
                value={targetDpi}
                onChange={(e) => {
                  sound.playTick();
                  setTargetDpi(Number(e.target.value));
                }}
                className="rounded-lg bg-[#0c0f18] border border-white/15 px-2.5 py-1 text-xs font-mono text-white outline-none focus:border-amber-400"
              >
                {DPI_PRESETS.map((d) => (
                  <option key={d} value={d}>
                    {d} DPI
                  </option>
                ))}
              </select>
            </div>
            <p className="text-[11px] text-slate-400 font-light">
              Switch target DPI above if moving from 400 or 800 DPI to 1600 DPI for lower input latency.
            </p>
          </div>
        </div>

        {/* Right Outputs */}
        <div className="lg:col-span-7 space-y-4">
          {/* Primary Readout */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl border border-amber-400/35 bg-amber-400/10">
              <div className="text-[10px] font-mono uppercase text-amber-300 font-bold flex items-center gap-1">
                <Gauge className="h-3.5 w-3.5" />
                <span>Your {metrics.active.name} eDPI</span>
              </div>
              <div className="text-3xl font-black text-white mt-1 tabular-nums">{metrics.edpi}</div>
              <div className="text-[11px] text-slate-300 mt-0.5">Effective DPI</div>
            </div>

            <div className="p-4 rounded-xl border border-emerald-400/25 bg-[#07090f]">
              <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">Full 360&deg; Turn</div>
              <div className="text-2xl font-black text-emerald-400 mt-1 tabular-nums">{metrics.cmPer360.toFixed(1)} cm</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{metrics.inPer360.toFixed(1)} inches on pad</div>
            </div>

            <div className="p-4 rounded-xl border border-cyan-400/25 bg-[#07090f]">
              <div className="text-[10px] font-mono uppercase text-slate-400 font-bold flex items-center gap-1">
                <Ruler className="h-3.5 w-3.5 text-cyan-300" />
                <span>180&deg; Flick Sweep</span>
              </div>
              <div className="text-2xl font-black text-cyan-300 mt-1 tabular-nums">{metrics.inPer180.toFixed(1)} in</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{metrics.cmPer180.toFixed(1)} cm minimum glide</div>
            </div>
          </div>

          {/* Pro Comparison & Desk Pad Guidance */}
          <div className="p-4 rounded-xl border border-white/10 bg-[#07090f] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className={`font-bold flex items-center gap-1.5 ${metrics.styleColor}`}>
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{metrics.styleLabel}</span>
              </span>
              <span className={`px-2 py-0.5 rounded border text-[11px] ${metrics.inProBand ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300' : 'border-white/15 bg-white/5 text-slate-300'}`}>
                {metrics.proBadge}
              </span>
            </div>
            <p className="text-xs text-slate-300 font-light leading-relaxed">{metrics.matNote}</p>
          </div>

          {/* Cross-Game Matched Table */}
          <div className="rounded-xl border border-white/10 bg-[#07090f] p-4 space-y-2.5">
            <div className="text-[11px] font-mono uppercase text-slate-400 font-bold">
              Identical Muscle-Memory Equivalents (At {targetDpi} DPI)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {metrics.equivalents.map((eq) => (
                <div
                  key={eq.key}
                  className={`p-2.5 rounded-lg border text-xs font-mono ${
                    eq.key === game ? 'border-amber-400/40 bg-amber-400/10' : 'border-white/10 bg-[#0c0f18]'
                  }`}
                >
                  <div className="text-[10px] text-slate-400 truncate">{eq.name}</div>
                  <div className="text-sm font-black text-white mt-0.5 tabular-nums">{eq.sens}</div>
                  <div className="text-[10px] text-emerald-300">{eq.edpi} eDPI</div>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-white/10 flex flex-wrap gap-3 text-[11px] font-mono">
              <Link href="/tools/desk-mat-keyboard-fit-calculator" className="text-amber-300 hover:underline inline-flex items-center gap-1 font-bold">
                <span>Check XXL Desk Mat Clearance</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
              <Link href="/blog/how-to-clean-desk-mat-and-mousepad-guide" className="text-emerald-300 hover:underline inline-flex items-center gap-1 font-bold">
                <span>Keep Mouse Glide Smooth (Mat Wash Guide)</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
