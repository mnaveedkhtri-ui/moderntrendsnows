'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Lightbulb, RotateCcw, Zap, Sun, CheckCircle2, ArrowRight, DollarSign } from 'lucide-react';
import { sound } from '../lib/sound';

type BulbKey = 'led' | 'ledHigh' | 'cfl' | 'halogen' | 'incandescent';

const BULB_EFFICACY: Record<BulbKey, { label: string; lmPerWatt: number; lifespanHrs: string }> = {
  led: { label: 'Standard LED (85 lm/W)', lmPerWatt: 85, lifespanHrs: '25,000 hrs' },
  ledHigh: { label: 'High-Efficiency LED (110 lm/W)', lmPerWatt: 110, lifespanHrs: '35,000 hrs' },
  cfl: { label: 'CFL Fluorescent (60 lm/W)', lmPerWatt: 60, lifespanHrs: '10,000 hrs' },
  halogen: { label: 'Halogen Bulb (20 lm/W)', lmPerWatt: 20, lifespanHrs: '2,500 hrs' },
  incandescent: { label: 'Old Incandescent (13.3 lm/W)', lmPerWatt: 13.33, lifespanHrs: '1,000 hrs' },
};

const LUMEN_PRESETS = [150, 300, 450, 500, 800, 850, 1000, 1100, 1500, 1600, 2000, 3000];

const ZONES = [
  { id: 'desk', label: 'Desk Task Zone (12 sq ft / 1.1 m2)', areaM2: 1.11, targetNote: 'IES RP-1 target for keyboard & notes is 300 to 500 Lux.' },
  { id: 'bias', label: 'Behind-Monitor Bias Wall (25 sq ft)', areaM2: 2.32, targetNote: 'Soft 150 to 250 Lux behind screens reduces eye strain at night.' },
  { id: 'office', label: 'Home Office Room (120 sq ft / 11 m2)', areaM2: 11.15, targetNote: 'General room ambient light works best around 200 to 300 Lux.' },
];

export default function LumensToWattsCalculatorWidget() {
  const [direction, setDirection] = useState<'l2w' | 'w2l'>('l2w');
  const [lumens, setLumens] = useState<number>(800);
  const [wattsInput, setWattsInput] = useState<number>(9.5);
  const [bulbType, setBulbType] = useState<BulbKey>('led');
  const [hoursPerDay, setHoursPerDay] = useState<number>(6);
  const [zoneId, setZoneId] = useState<string>('desk');

  const activeLumens = useMemo(() => {
    if (direction === 'l2w') return lumens;
    return Math.round(wattsInput * BULB_EFFICACY[bulbType].lmPerWatt);
  }, [direction, lumens, wattsInput, bulbType]);

  const results = useMemo(() => {
    const ledW = Number((activeLumens / BULB_EFFICACY.led.lmPerWatt).toFixed(1));
    const ledHighW = Number((activeLumens / BULB_EFFICACY.ledHigh.lmPerWatt).toFixed(1));
    const cflW = Number((activeLumens / BULB_EFFICACY.cfl.lmPerWatt).toFixed(1));
    const halogenW = Math.round(activeLumens / BULB_EFFICACY.halogen.lmPerWatt);
    const incandW = Math.round(activeLumens / BULB_EFFICACY.incandescent.lmPerWatt);

    // Selected bulb watts & annual electric cost at $0.16 / kWh US average
    const selectedW = Number((activeLumens / BULB_EFFICACY[bulbType].lmPerWatt).toFixed(1));
    const kwhPerYearSelected = (selectedW / 1000) * hoursPerDay * 365;
    const annualCostSelected = (kwhPerYearSelected * 0.16).toFixed(2);
    const annualCostIncand = (((incandW / 1000) * hoursPerDay * 365) * 0.16).toFixed(2);
    const annualSavings = Math.max(0, Number(annualCostIncand) - Number(annualCostSelected)).toFixed(2);

    const activeZone = ZONES.find((z) => z.id === zoneId) || ZONES[0];
    const estLux = Math.round(activeLumens / activeZone.areaM2);

    let luxVerdict = 'Balanced workspace lighting';
    let luxColor = 'text-emerald-400';
    if (zoneId === 'desk') {
      if (estLux < 250) {
        luxVerdict = 'Dim for detailed reading; better as soft accent lighting';
        luxColor = 'text-cyan-300';
      } else if (estLux <= 650) {
        luxVerdict = 'Sweet spot for crisp keyboard and paper contrast';
        luxColor = 'text-emerald-400';
      } else {
        luxVerdict = 'Very bright on a desk; use dimmable optics to avoid monitor glare';
        luxColor = 'text-amber-300';
      }
    }

    return {
      ledW,
      ledHighW,
      cflW,
      halogenW,
      incandW,
      selectedW,
      annualCostSelected,
      annualCostIncand,
      annualSavings,
      estLux,
      luxVerdict,
      luxColor,
      activeZone,
    };
  }, [activeLumens, bulbType, hoursPerDay, zoneId]);

  const handleReset = () => {
    sound.playTick();
    setDirection('l2w');
    setLumens(800);
    setWattsInput(9.5);
    setBulbType('led');
    setHoursPerDay(6);
    setZoneId('desk');
  };

  return (
    <div className="my-8 rounded-2xl border border-amber-400/25 bg-[#0c0f18] p-5 sm:p-7 shadow-2xl text-left">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400">
            <Lightbulb className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-white leading-tight">
              Lumens to Watts Calculator &amp; Desk Lux Estimator
            </h2>
            <p className="text-xs text-slate-400 font-light mt-0.5">
              Convert brightness (lumens) to exact LED, CFL, halogen, and incandescent wattage.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              sound.playTick();
              setDirection((d) => (d === 'l2w' ? 'w2l' : 'l2w'));
            }}
            className="px-3 py-1.5 rounded-lg border border-amber-400/30 bg-amber-400/10 text-xs font-mono font-bold text-amber-300 hover:bg-amber-400/20 transition"
          >
            {direction === 'l2w' ? 'Mode: Lumens -> Watts' : 'Mode: Watts -> Lumens'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="p-2 rounded-lg border border-white/10 bg-[#07090f] text-slate-400 hover:text-white transition"
            title="Reset values"
            aria-label="Reset calculator"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Inputs */}
        <div className="lg:col-span-6 space-y-5">
          {direction === 'l2w' ? (
            <div className="p-4 rounded-xl bg-[#07090f] border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="lumens-slider" className="text-xs font-mono uppercase text-slate-300 font-bold">
                  Brightness (Lumens)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={50}
                    max={10000}
                    step={50}
                    value={lumens}
                    onChange={(e) => setLumens(Math.max(50, Math.min(10000, Number(e.target.value) || 50)))}
                    aria-label="Lumens value input"
                    className="w-24 rounded-lg bg-[#0c0f18] border border-white/15 px-2.5 py-1 text-right text-sm font-mono font-black text-amber-400 outline-none focus:border-amber-400"
                  />
                  <span className="text-xs font-mono text-slate-400">lm</span>
                </div>
              </div>

              <input
                id="lumens-slider"
                type="range"
                min={100}
                max={3500}
                step={50}
                value={Math.min(3500, lumens)}
                onChange={(e) => setLumens(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />

              {/* Popular Lumen Presets */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {LUMEN_PRESETS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      sound.playTick();
                      setLumens(p);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition ${
                      lumens === p
                        ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                        : 'border-white/10 bg-[#0c0f18] text-slate-300 hover:border-white/30'
                    }`}
                  >
                    {p} lm
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-[#07090f] border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="watts-slider" className="text-xs font-mono uppercase text-slate-300 font-bold">
                  Bulb Power (Watts)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={1}
                    max={300}
                    step={0.5}
                    value={wattsInput}
                    onChange={(e) => setWattsInput(Math.max(1, Math.min(300, Number(e.target.value) || 1)))}
                    aria-label="Watts value input"
                    className="w-20 rounded-lg bg-[#0c0f18] border border-white/15 px-2.5 py-1 text-right text-sm font-mono font-black text-emerald-400 outline-none focus:border-emerald-400"
                  />
                  <span className="text-xs font-mono text-slate-400">W</span>
                </div>
              </div>
              <input
                id="watts-slider"
                type="range"
                min={1}
                max={150}
                step={0.5}
                value={Math.min(150, wattsInput)}
                onChange={(e) => setWattsInput(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[5, 9, 10, 12, 15, 40, 60, 100].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => {
                      sound.playTick();
                      setWattsInput(w);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition ${
                      wattsInput === w
                        ? 'border-emerald-400 bg-emerald-500/15 text-emerald-300'
                        : 'border-white/10 bg-[#0c0f18] text-slate-300 hover:border-white/30'
                    }`}
                  >
                    {w}W
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Bulb Technology Selector */}
          <div className="p-4 rounded-xl bg-[#07090f] border border-white/10 space-y-2.5">
            <div className="text-xs font-mono uppercase text-slate-300 font-bold">
              Select Primary Bulb Type (Efficacy)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(Object.keys(BULB_EFFICACY) as BulbKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    sound.playTick();
                    setBulbType(key);
                  }}
                  className={`px-3 py-2 rounded-xl border text-left text-xs font-mono transition ${
                    bulbType === key
                      ? 'border-emerald-400 bg-emerald-500/10 text-emerald-300 font-bold'
                      : 'border-white/10 bg-[#0c0f18] text-slate-300 hover:border-white/25'
                  }`}
                >
                  <div>{BULB_EFFICACY[key].label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Daily Usage & Lighting Zone */}
          <div className="p-4 rounded-xl bg-[#07090f] border border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-300 font-bold uppercase">Daily Use (Cost Check)</span>
              <span className="text-cyan-300 font-black">{hoursPerDay} hrs / day</span>
            </div>
            <input
              type="range"
              min={1}
              max={16}
              step={1}
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(Number(e.target.value))}
              aria-label="Daily lighting hours"
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="pt-2">
              <label htmlFor="zone-select" className="text-[11px] font-mono uppercase text-slate-400 block mb-1.5">
                Workspace Placement Check (Lux Fit)
              </label>
              <select
                id="zone-select"
                value={zoneId}
                onChange={(e) => {
                  sound.playTick();
                  setZoneId(e.target.value);
                }}
                className="w-full rounded-xl bg-[#0c0f18] border border-white/15 px-3 py-2 text-xs font-mono text-white outline-none focus:border-amber-400"
              >
                {ZONES.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Right Outputs */}
        <div className="lg:col-span-6 space-y-4">
          {/* Primary Readout Banner */}
          <div className="p-5 rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-400/10 to-transparent">
            <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold">
              {direction === 'l2w'
                ? `Wattage Needed For ${activeLumens.toLocaleString()} Lumens`
                : `Brightness Output For ${wattsInput}W (${BULB_EFFICACY[bulbType].label})`}
            </div>
            <div className="text-3xl sm:text-4xl font-black text-white mt-1 tabular-nums">
              {direction === 'l2w' ? (
                <>
                  {results.selectedW} W <span className="text-sm font-mono font-normal text-slate-300">({BULB_EFFICACY[bulbType].label})</span>
                </>
              ) : (
                <>
                  {activeLumens.toLocaleString()} Lumens <span className="text-sm font-mono font-normal text-slate-300">equivalent</span>
                </>
              )}
            </div>
            <p className="text-xs text-slate-300 font-light mt-2 leading-relaxed">
              For common household fixtures, <strong className="text-white">{activeLumens.toLocaleString()} lumens</strong> requires about{' '}
              <strong className="text-emerald-300">{results.ledW}W on a standard LED</strong> compared to{' '}
              <strong className="text-amber-300">{results.incandW}W on an old incandescent bulb</strong>.
            </p>
          </div>

          {/* 4-Card Bulb Comparison Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-xl border border-emerald-400/25 bg-[#07090f]">
              <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1">
                <Zap className="h-3 w-3 text-emerald-400" />
                <span>Standard LED</span>
              </div>
              <div className="text-2xl font-black text-emerald-400 mt-1 tabular-nums">{results.ledW} W</div>
              <div className="text-[11px] text-slate-400 mt-0.5">High-eff: {results.ledHighW} W</div>
            </div>

            <div className="p-4 rounded-xl border border-white/10 bg-[#07090f]">
              <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1">
                <Sun className="h-3 w-3 text-cyan-300" />
                <span>Old Incandescent Eq.</span>
              </div>
              <div className="text-2xl font-black text-amber-300 mt-1 tabular-nums">{results.incandW} W</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Matches classic packaging</div>
            </div>

            <div className="p-4 rounded-xl border border-white/10 bg-[#07090f]">
              <div className="text-[10px] font-mono uppercase text-slate-400">CFL / Halogen</div>
              <div className="text-xl font-black text-white mt-1 tabular-nums">
                {results.cflW} W <span className="text-xs font-normal text-slate-400">/ {results.halogenW} W</span>
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">CFL vs Halogen draw</div>
            </div>

            <div className="p-4 rounded-xl border border-white/10 bg-[#07090f]">
              <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1">
                <DollarSign className="h-3 w-3 text-emerald-400" />
                <span>Yearly Electric Cost</span>
              </div>
              <div className="text-xl font-black text-cyan-300 mt-1 tabular-nums">${results.annualCostSelected}/yr</div>
              <div className="text-[11px] text-emerald-400 mt-0.5">Saves ${results.annualSavings}/yr vs old bulb</div>
            </div>
          </div>

          {/* Desk Lux & Monitor Glare Guidance */}
          <div className="p-4 rounded-xl border border-white/10 bg-[#07090f] space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-300 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Desk Illuminance Estimate:</span>
              </span>
              <span className="text-white font-black">~{results.estLux.toLocaleString()} Lux</span>
            </div>
            <p className={`text-xs font-medium ${results.luxColor}`}>{results.luxVerdict}</p>
            <p className="text-[11px] text-slate-400 font-light">{results.activeZone.targetNote}</p>
            <div className="pt-2 border-t border-white/10 flex flex-wrap gap-3 text-[11px] font-mono">
              <Link href="/blog/monitor-light-bar-vs-desk-lamp-eye-strain-optical-guide" className="text-amber-300 hover:underline inline-flex items-center gap-1 font-bold">
                <span>ScreenBar vs Desk Lamp Glare Guide</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
              <Link href="/#product-screenbar-monitor-light" className="text-cyan-300 hover:underline inline-flex items-center gap-1 font-bold">
                <span>Shop Glare-Free ScreenBar</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
              <Link href="/#product-cri95-wireless-architect-lamp" className="text-emerald-300 hover:underline inline-flex items-center gap-1 font-bold">
                <span>Shop Cordless 500 lm Architect Lamp</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
