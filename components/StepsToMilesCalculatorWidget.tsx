'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Footprints, Flame, Clock, Gauge, Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import { sound } from '../lib/sound';

const STEP_PRESETS = [5000, 7500, 10000, 12000, 15000, 20000];

// Interpolated Compendium of Physical Activities walking MET values (1.0 - 4.5 mph)
function getWalkingMet(mph: number): number {
  const points: [number, number][] = [
    [1.0, 2.0],
    [1.5, 2.3],
    [2.0, 2.8],
    [2.5, 3.0],
    [3.0, 3.5],
    [3.5, 4.3],
    [4.0, 5.0],
    [4.5, 6.0],
  ];
  if (mph <= points[0][0]) return points[0][1];
  if (mph >= points[points.length - 1][0]) return points[points.length - 1][1];
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    if (mph >= x0 && mph <= x1) {
      const t = (mph - x0) / (x1 - x0);
      return +(y0 + t * (y1 - y0)).toFixed(2);
    }
  }
  return 3.0;
}

function formatDuration(totalMinutes: number): string {
  const rounded = Math.max(1, Math.round(totalMinutes));
  const h = Math.floor(rounded / 60);
  const m = rounded % 60;
  if (h === 0) return `${m} min`;
  return `${h} hr ${m.toString().padStart(2, '0')} min`;
}

export default function StepsToMilesCalculatorWidget() {
  const [unit, setUnit] = useState<'imperial' | 'metric'>('imperial');
  const [steps, setSteps] = useState<number>(10000);
  const [sexRatio, setSexRatio] = useState<'avg' | 'male' | 'female'>('avg');
  const [heightCm, setHeightCm] = useState<number>(175); // 5ft 9in
  const [weightLbs, setWeightLbs] = useState<number>(165);
  const [speedMph, setSpeedMph] = useState<number>(2.5);
  const [useCustomStride, setUseCustomStride] = useState<boolean>(false);
  const [customStrideIn, setCustomStrideIn] = useState<number>(28.5);

  const heightIn = heightCm / 2.54;
  const weightKg = weightLbs * 0.45359237;

  // Step length ratio from biomechanical anthropometric norms
  const ratio = sexRatio === 'male' ? 0.415 : sexRatio === 'female' ? 0.4 : 0.413;
  const computedStepLengthIn = useCustomStride ? customStrideIn : heightIn * ratio;
  const stepLengthIn = Math.max(15, Math.min(48, computedStepLengthIn));
  const stepLengthCm = stepLengthIn * 2.54;

  // Distance math: 63,360 inches = 1 statute mile
  const safeSteps = Math.max(100, Math.min(100000, steps || 0));
  const miles = (safeSteps * stepLengthIn) / 63360;
  const km = miles * 1.609344;
  const stepsPerMile = Math.round(63360 / stepLengthIn);

  // Speed & Duration math
  const hoursCustom = miles / speedMph;
  const minutesCustom = hoursCustom * 60;
  const paceMinutesDesk = (miles / 1.5) * 60;
  const paceMinutesMod = (miles / 2.5) * 60;
  const paceMinutesBrisk = (miles / 3.5) * 60;

  // ACSM Metabolic Equation / MET Burn: kcal/min = (MET * 3.5 * kg) / 200
  const met = getWalkingMet(speedMph);
  const kcalPerMin = (met * 3.5 * weightKg) / 200;
  const totalCalories = Math.round(kcalPerMin * minutesCustom);
  const monthlyCalories = totalCalories * 30;
  const monthlyFatLossLbs = +(monthlyCalories / 3500).toFixed(1);
  const monthlyFatLossKg = +(monthlyFatLossLbs * 0.45359237).toFixed(1);

  // Walking pad motor load guidance
  const minSafePadRatingLbs = Math.ceil((weightLbs + 35) / 10) * 10;

  const feet = Math.floor(heightIn / 12);
  const remIn = Math.round(heightIn - feet * 12);
  const displayFeet = remIn === 12 ? feet + 1 : feet;
  const displayIn = remIn === 12 ? 0 : remIn;

  const handleReset = () => {
    sound.playTick();
    setSteps(10000);
    setSexRatio('avg');
    setHeightCm(175);
    setWeightLbs(165);
    setSpeedMph(2.5);
    setUseCustomStride(false);
    setCustomStrideIn(28.5);
  };

  return (
    <div className="my-8 rounded-2xl border-2 border-amber-400/40 bg-gradient-to-b from-[#101424] to-[#0a0d16] p-5 sm:p-8 shadow-2xl text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400">
            <Footprints className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-xl font-black text-white tracking-tight">
              Steps to Miles, Time &amp; Calories Calculator
            </h2>
            <p className="text-[11px] font-mono text-amber-300/80">
              Height-Calibrated Stride + ACSM MET Burn + Walking Pad Speed Engine
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="inline-flex rounded-xl bg-white/5 p-1 border border-white/10">
            <button
              type="button"
              onClick={() => {
                sound.playTick();
                setUnit('imperial');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                unit === 'imperial' ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              mi / lbs / ft
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playTick();
                setUnit('metric');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                unit === 'metric' ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              km / kg / cm
            </button>
          </div>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset calculator"
            className="p-2 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-amber-300 hover:border-amber-400/40 transition"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Step Count + Quick Presets */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label htmlFor="steps-input" className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
            Step Goal / Daily Steps
          </label>
          <span className="text-xs font-mono text-emerald-400 font-bold">
            {stepsPerMile.toLocaleString()} steps = 1 mile
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="steps-input"
            type="number"
            min={100}
            max={100000}
            step={250}
            value={steps}
            onChange={(e) => setSteps(Math.max(100, Number(e.target.value) || 0))}
            className="w-full sm:w-48 rounded-xl bg-[#07090f] border border-amber-400/40 px-4 py-2.5 text-lg font-mono font-black text-white focus:outline-none focus:border-amber-400"
          />
          <div className="flex flex-wrap gap-1.5 items-center">
            {STEP_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  sound.playTick();
                  setSteps(preset);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-mono font-bold border transition ${
                  steps === preset
                    ? 'bg-amber-400 text-slate-950 border-amber-400'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:border-amber-400/40'
                }`}
              >
                {preset.toLocaleString()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Height & Sex Stride Profile */}
        <div className="p-4 rounded-xl bg-[#07090f] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400 uppercase font-bold">Height</span>
            <span className="text-amber-300 font-bold">
              {unit === 'imperial' ? `${displayFeet}'${displayIn}" (${heightCm} cm)` : `${heightCm} cm (${displayFeet}'${displayIn}")`}
            </span>
          </div>
          <input
            type="range"
            min={145}
            max={200}
            value={heightCm}
            onChange={(e) => setHeightCm(Number(e.target.value))}
            className="w-full accent-amber-400"
            aria-label="Your height"
          />
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {(['avg', 'female', 'male'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  sound.playTick();
                  setSexRatio(k);
                  setUseCustomStride(false);
                }}
                className={`py-1.5 rounded-lg text-[11px] font-mono font-bold border transition ${
                  sexRatio === k && !useCustomStride
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50'
                    : 'bg-white/5 text-slate-400 border-white/10 hover:text-white'
                }`}
              >
                {k === 'avg' ? 'Average' : k === 'female' ? 'Women' : 'Men'}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
            <span>Est. Step: {unit === 'imperial' ? `${stepLengthIn.toFixed(1)}"` : `${stepLengthCm.toFixed(1)} cm`}</span>
            <button
              type="button"
              onClick={() => setUseCustomStride((v) => !v)}
              className="text-amber-400 underline hover:text-amber-300"
            >
              {useCustomStride ? 'Auto' : 'Custom Stride'}
            </button>
          </div>
          {useCustomStride && (
            <input
              type="number"
              min={15}
              max={48}
              step={0.5}
              value={customStrideIn}
              onChange={(e) => setCustomStrideIn(Number(e.target.value) || 28.5)}
              className="w-full rounded-lg bg-[#0c0f18] border border-amber-400/40 px-2.5 py-1 text-xs font-mono text-white"
              aria-label="Custom step length in inches"
            />
          )}
        </div>

        {/* Body Weight */}
        <div className="p-4 rounded-xl bg-[#07090f] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400 uppercase font-bold">Body Weight</span>
            <span className="text-amber-300 font-bold">
              {unit === 'imperial' ? `${weightLbs} lbs` : `${Math.round(weightKg)} kg`}
            </span>
          </div>
          <input
            type="range"
            min={95}
            max={310}
            step={5}
            value={weightLbs}
            onChange={(e) => setWeightLbs(Number(e.target.value))}
            className="w-full accent-amber-400"
            aria-label="Body weight"
          />
          <div className="text-[11px] font-mono text-slate-400 leading-relaxed pt-1">
            Safe Walking Pad Motor Rating:{' '}
            <strong className="text-emerald-300">{minSafePadRatingLbs}+ lbs</strong> (+35 lb endurance buffer)
          </div>
        </div>

        {/* Walking Speed */}
        <div className="p-4 rounded-xl bg-[#07090f] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400 uppercase font-bold">Walking Pace</span>
            <span className="text-cyan-300 font-bold">
              {unit === 'imperial'
                ? `${speedMph.toFixed(1)} mph`
                : `${(speedMph * 1.60934).toFixed(1)} km/h`}
            </span>
          </div>
          <input
            type="range"
            min={1.0}
            max={4.5}
            step={0.1}
            value={speedMph}
            onChange={(e) => setSpeedMph(Number(e.target.value))}
            className="w-full accent-cyan-400"
            aria-label="Walking speed"
          />
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {[
              { label: '1.5 mph', desc: 'Typing', val: 1.5 },
              { label: '2.5 mph', desc: 'Moderate', val: 2.5 },
              { label: '3.5 mph', desc: 'Brisk', val: 3.5 },
            ].map((p) => (
              <button
                key={p.val}
                type="button"
                onClick={() => {
                  sound.playTick();
                  setSpeedMph(p.val);
                }}
                className={`py-1.5 rounded-lg text-[10px] font-mono font-bold border transition ${
                  Math.abs(speedMph - p.val) < 0.05
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/50'
                    : 'bg-white/5 text-slate-400 border-white/10 hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Primary Live Outputs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-400/35">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-300 uppercase mb-1">
            <Gauge className="h-3.5 w-3.5" />
            <span>Exact Distance</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono">
            {miles.toFixed(2)} <span className="text-sm text-emerald-300">mi</span>
          </div>
          <div className="text-xs font-mono text-slate-300 mt-0.5">
            {km.toFixed(2)} km &bull; ~{Math.round(miles * 20).toLocaleString()} city blocks
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-400/35">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-cyan-300 uppercase mb-1">
            <Clock className="h-3.5 w-3.5" />
            <span>Time to Walk</span>
          </div>
          <div className="text-xl sm:text-2xl font-black text-white font-mono leading-tight">
            {formatDuration(minutesCustom)}
          </div>
          <div className="text-xs font-mono text-slate-300 mt-1">At {speedMph.toFixed(1)} mph pace</div>
        </div>

        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/35">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-300 uppercase mb-1">
            <Flame className="h-3.5 w-3.5" />
            <span>Calories Burned</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono">
            {totalCalories.toLocaleString()} <span className="text-sm text-amber-300">kcal</span>
          </div>
          <div className="text-xs font-mono text-slate-300 mt-0.5">{met} MET intensity</div>
        </div>

        <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-400/35">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-purple-300 uppercase mb-1">
            <Sparkles className="h-3.5 w-3.5" />
            <span>30-Day Fat Burn</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono">
            {unit === 'imperial' ? `${monthlyFatLossLbs} lbs` : `${monthlyFatLossKg} kg`}
          </div>
          <div className="text-xs font-mono text-slate-300 mt-0.5">{monthlyCalories.toLocaleString()} kcal / mo</div>
        </div>
      </div>

      {/* Walking Pad Speed Breakdown Strip */}
      <div className="rounded-xl bg-[#07090f] border border-white/10 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono mb-5">
        <div>
          <span className="text-slate-400 block">Desk Typing (1.5 mph):</span>
          <strong className="text-white">{formatDuration(paceMinutesDesk)}</strong>
        </div>
        <div>
          <span className="text-slate-400 block">Moderate Walk (2.5 mph):</span>
          <strong className="text-emerald-300">{formatDuration(paceMinutesMod)}</strong>
        </div>
        <div>
          <span className="text-slate-400 block">Brisk Cardio (3.5 mph):</span>
          <strong className="text-amber-300">{formatDuration(paceMinutesBrisk)}</strong>
        </div>
      </div>

      {/* Contextual Links into Walking Pad Cluster */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono pt-3 border-t border-white/10">
        <span className="text-slate-400">
          Walking under a desk? Verify standing elevation (+4&ndash;6&quot;) and speed limits first:
        </span>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/blog/standing-desk-height-with-walking-pad-setup-guide"
            className="text-amber-400 hover:underline font-bold inline-flex items-center gap-1"
          >
            <span>Walking Pad Desk Height Guide</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
          <Link
            href="/blog/can-you-run-on-a-walking-pad-speed-motor-guide"
            className="text-emerald-400 hover:underline font-bold inline-flex items-center gap-1"
          >
            <span>Speed &amp; Motor Limits</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
