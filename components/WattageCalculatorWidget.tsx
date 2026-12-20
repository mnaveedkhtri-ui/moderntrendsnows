'use client';

import React, { useState, useMemo } from 'react';
import {
  Zap,
  Calculator,
  DollarSign,
  BatteryCharging,
  Plus,
  Trash2,
  RotateCcw,
  Copy,
  Check,
  Sun,
} from 'lucide-react';

type CalcTab = 'power' | 'cost' | 'generator';
type CurrentMode = 'dc' | 'ac1' | 'ac3';
type SolveFor = 'watts' | 'amps' | 'volts';

interface CurrencyConfig {
  code: string;
  symbol: string;
  label: string;
  defaultRate: number;
  voltage: number;
}

const CURRENCIES: CurrencyConfig[] = [
  { code: 'USD', symbol: '$', label: 'USD (US)', defaultRate: 0.17, voltage: 120 },
  { code: 'PHP', symbol: '₱', label: 'PHP (Philippines)', defaultRate: 12.0, voltage: 220 },
  { code: 'EUR', symbol: '€', label: 'EUR (Ireland)', defaultRate: 0.34, voltage: 230 },
  { code: 'NZD', symbol: 'NZ$', label: 'NZD (New Zealand)', defaultRate: 0.32, voltage: 230 },
  { code: 'GBP', symbol: '£', label: 'GBP (UK)', defaultRate: 0.27, voltage: 230 },
  { code: 'CAD', symbol: 'C$', label: 'CAD (Canada)', defaultRate: 0.16, voltage: 120 },
  { code: 'AUD', symbol: 'A$', label: 'AUD (Australia)', defaultRate: 0.31, voltage: 230 },
];

const VOLTAGE_PRESETS = [
  { label: '120V', region: 'US / CA', v: 120 },
  { label: '220V', region: 'PH', v: 220 },
  { label: '230V', region: 'IE / NZ / UK / AU', v: 230 },
  { label: '240V', region: 'Heavy / Split', v: 240 },
  { label: '12V', region: 'Solar / Car DC', v: 12 },
];

const APPLIANCE_PRESETS = [
  { name: 'Gaming PC + Monitor', runW: 480, surgeW: 650, hours: 5 },
  { name: '1.5 HP Air Conditioner', runW: 1150, surgeW: 2600, hours: 6 },
  { name: 'Microwave Oven', runW: 1200, surgeW: 1500, hours: 0.5 },
  { name: 'Refrigerator', runW: 180, surgeW: 850, hours: 8 },
  { name: 'Electric Water Heater', runW: 3000, surgeW: 3000, hours: 2 },
  { name: 'Space Heater', runW: 1500, surgeW: 1500, hours: 4 },
  { name: 'Laptop + USB-C Dock', runW: 65, surgeW: 90, hours: 8 },
  { name: '27" LED Monitor', runW: 35, surgeW: 45, hours: 8 },
];

interface LoadItem {
  id: string;
  name: string;
  runW: number;
  surgeW: number;
  qty: number;
}

const DEFAULT_LOADS: LoadItem[] = [
  { id: '1', name: 'Refrigerator', runW: 180, surgeW: 850, qty: 1 },
  { id: '2', name: 'Wi-Fi Router & Modem', runW: 25, surgeW: 30, qty: 1 },
  { id: '3', name: 'Gaming PC + Monitor', runW: 480, surgeW: 650, qty: 1 },
  { id: '4', name: 'LED Lights (Room)', runW: 60, surgeW: 60, qty: 1 },
];

export default function WattageCalculatorWidget() {
  const [tab, setTab] = useState<CalcTab>('power');

  // Tab 1: Volts/Amps <-> Watts
  const [mode, setMode] = useState<CurrentMode>('ac1');
  const [solveFor, setSolveFor] = useState<SolveFor>('watts');
  const [volts, setVolts] = useState<number>(230);
  const [amps, setAmps] = useState<number>(10);
  const [watts, setWatts] = useState<number>(2300);
  const [pf, setPf] = useState<number>(0.95);
  const [copied, setCopied] = useState<boolean>(false);

  // Tab 2: Electricity Cost
  const [currencyCode, setCurrencyCode] = useState<string>('USD');
  const [rate, setRate] = useState<number>(0.17);
  const [appName, setAppName] = useState<string>('Gaming PC + Monitor');
  const [appWatts, setAppWatts] = useState<number>(480);
  const [hoursPerDay, setHoursPerDay] = useState<number>(5);

  // Tab 3: Generator & Solar Load Builder
  const [loads, setLoads] = useState<LoadItem[]>(DEFAULT_LOADS);
  const [backupHours, setBackupHours] = useState<number>(4);

  const activeCurrency = CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];

  const powerResult = useMemo(() => {
    const safePf = Math.max(0.1, Math.min(1, pf));
    const phaseFactor = mode === 'ac3' ? Math.sqrt(3) : 1;
    const effectivePf = mode === 'dc' ? 1 : safePf;

    if (solveFor === 'watts') {
      const w = volts * amps * effectivePf * phaseFactor;
      const va = volts * amps * phaseFactor;
      return { watts: w, amps, volts, va, kw: w / 1000 };
    }
    if (solveFor === 'amps') {
      const denom = Math.max(0.001, volts * effectivePf * phaseFactor);
      const a = watts / denom;
      const va = watts / effectivePf;
      return { watts, amps: a, volts, va, kw: watts / 1000 };
    }
    const denom = Math.max(0.001, amps * effectivePf * phaseFactor);
    const v = watts / denom;
    const va = watts / effectivePf;
    return { watts, amps, volts: v, va, kw: watts / 1000 };
  }, [mode, solveFor, volts, amps, watts, pf]);

  const costResult = useMemo(() => {
    const dailyKwh = (appWatts * hoursPerDay) / 1000;
    const monthlyKwh = dailyKwh * 30;
    const yearlyKwh = dailyKwh * 365;
    return {
      dailyKwh,
      monthlyKwh,
      yearlyKwh,
      dailyCost: dailyKwh * rate,
      monthlyCost: monthlyKwh * rate,
      yearlyCost: yearlyKwh * rate,
    };
  }, [appWatts, hoursPerDay, rate]);

  const generatorResult = useMemo(() => {
    const totalRunW = loads.reduce((sum, item) => sum + item.runW * item.qty, 0);
    // Peak surge = running watts + largest single startup delta
    const maxExtraSurge = loads.reduce(
      (max, item) => Math.max(max, Math.max(0, item.surgeW - item.runW)),
      0
    );
    const peakSurgeW = totalRunW + maxExtraSurge;
    const recommendedGenW = Math.ceil((Math.max(peakSurgeW, totalRunW * 1.25) / 100)) * 100;
    const totalWhNeeded = totalRunW * backupHours;
    // Account for 85% inverter/battery DoD efficiency
    const batteryWh = Math.ceil(totalWhNeeded / 0.85 / 100) * 100;
    // Assume ~4 peak sun hours/day
    const solarPanelW = Math.ceil((totalWhNeeded / 4) / 50) * 50;

    return {
      totalRunW,
      peakSurgeW,
      recommendedGenW,
      batteryWh,
      solarPanelW,
      ampsAt120: totalRunW / 120,
      ampsAt230: totalRunW / 230,
    };
  }, [loads, backupHours]);

  const handleCopySummary = () => {
    const text = `Wattage Calculation (${mode.toUpperCase()}): ${powerResult.watts.toFixed(1)} W (${powerResult.kw.toFixed(3)} kW) | ${powerResult.volts.toFixed(1)} V | ${powerResult.amps.toFixed(2)} A | PF: ${mode === 'dc' ? '1.00' : pf.toFixed(2)} | Calculated at moderntrendsnow.store/tools/wattage-calculator`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const addLoadPreset = (p: { name: string; runW: number; surgeW: number }) => {
    setLoads((prev) => [
      ...prev,
      { id: String(Date.now() + Math.random()), name: p.name, runW: p.runW, surgeW: p.surgeW, qty: 1 },
    ]);
  };

  return (
    <div className="rounded-3xl border border-emerald-400/25 bg-[#0b0e17] p-5 sm:p-8 shadow-2xl shadow-emerald-950/20 space-y-6">
      {/* Mode Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {[
          { id: 'power', label: 'Volts / Amps <-> Watts', icon: Zap },
          { id: 'cost', label: 'Electricity Cost (kWh)', icon: DollarSign },
          { id: 'generator', label: 'Generator & Solar Load', icon: BatteryCharging },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as CalcTab)}
              className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold border transition cursor-pointer ${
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

      {/* TAB 1: VOLTS / AMPS <-> WATTS */}
      {tab === 'power' && (
        <div className="space-y-5">
          {/* Solve & Circuit Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase text-slate-400">What to Calculate</div>
              <div className="grid grid-cols-3 gap-2">
                {(['watts', 'amps', 'volts'] as SolveFor[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSolveFor(s)}
                    className={`rounded-xl py-2 text-xs font-bold capitalize border transition cursor-pointer ${
                      solveFor === s
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                        : 'border-white/10 bg-white/[0.03] text-slate-300'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase text-slate-400">Circuit Type</div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'dc', label: 'DC Power' },
                  { id: 'ac1', label: 'AC 1-Phase' },
                  { id: 'ac3', label: 'AC 3-Phase' },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setMode(c.id as CurrentMode)}
                    className={`rounded-xl py-2 text-xs font-bold border transition cursor-pointer ${
                      mode === c.id
                        ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                        : 'border-white/10 bg-white/[0.03] text-slate-300'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Regional Voltage Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono uppercase text-slate-400 mr-1">Voltage Preset:</span>
            {VOLTAGE_PRESETS.map((vp) => (
              <button
                key={vp.label}
                type="button"
                onClick={() => setVolts(vp.v)}
                className={`rounded-lg px-2.5 py-1 text-xs font-mono border transition cursor-pointer ${
                  volts === vp.v
                    ? 'border-sky-400 bg-sky-500/20 text-sky-200 font-bold'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                }`}
              >
                {vp.label} ({vp.region})
              </button>
            ))}
          </div>

          {/* Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {solveFor !== 'volts' && (
              <label className="space-y-1.5">
                <span className="text-xs font-mono text-slate-300 uppercase">Voltage (Volts, V)</span>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={volts}
                  onChange={(e) => setVolts(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-xl border border-white/15 bg-[#07090f] px-4 py-3 text-base font-mono font-bold text-white focus:outline-none focus:border-emerald-400"
                />
              </label>
            )}
            {solveFor !== 'amps' && (
              <label className="space-y-1.5">
                <span className="text-xs font-mono text-slate-300 uppercase">Current (Amps, A)</span>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={amps}
                  onChange={(e) => setAmps(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-xl border border-white/15 bg-[#07090f] px-4 py-3 text-base font-mono font-bold text-white focus:outline-none focus:border-emerald-400"
                />
              </label>
            )}
            {solveFor !== 'watts' && (
              <label className="space-y-1.5">
                <span className="text-xs font-mono text-slate-300 uppercase">Power (Watts, W)</span>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={watts}
                  onChange={(e) => setWatts(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-xl border border-white/15 bg-[#07090f] px-4 py-3 text-base font-mono font-bold text-white focus:outline-none focus:border-emerald-400"
                />
              </label>
            )}
            {mode !== 'dc' && (
              <label className="space-y-1.5">
                <span className="text-xs font-mono text-slate-300 uppercase">Power Factor (PF: 0.1 - 1.0)</span>
                <input
                  type="number"
                  min={0.1}
                  max={1}
                  step={0.01}
                  value={pf}
                  onChange={(e) => setPf(Math.max(0.1, Math.min(1, Number(e.target.value) || 0.95)))}
                  className="w-full rounded-xl border border-white/15 bg-[#07090f] px-4 py-3 text-base font-mono font-bold text-white focus:outline-none focus:border-amber-400"
                />
              </label>
            )}
          </div>

          {/* Result Card */}
          <div className="rounded-2xl border border-emerald-400/30 bg-[#07090f] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 flex-1">
              <div>
                <div className="text-[11px] font-mono uppercase text-slate-400">Real Power</div>
                <div className="text-2xl font-black font-mono text-emerald-300">
                  {powerResult.watts.toFixed(1)} W
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase text-slate-400">Kilowatts</div>
                <div className="text-2xl font-black font-mono text-white">
                  {powerResult.kw.toFixed(2)} kW
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase text-slate-400">Current</div>
                <div className="text-2xl font-black font-mono text-sky-300">
                  {powerResult.amps.toFixed(2)} A
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase text-slate-400">Apparent (VA)</div>
                <div className="text-2xl font-black font-mono text-amber-300">
                  {powerResult.va.toFixed(0)} VA
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25 cursor-pointer shrink-0"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: ELECTRICITY COST CALCULATOR */}
      {tab === 'cost' && (
        <div className="space-y-5">
          {/* Quick Appliance Chips */}
          <div className="flex flex-wrap gap-2">
            {APPLIANCE_PRESETS.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => {
                  setAppName(p.name);
                  setAppWatts(p.runW);
                  setHoursPerDay(p.hours);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition cursor-pointer ${
                  appName === p.name
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                }`}
              >
                {p.name} ({p.runW}W)
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <label className="space-y-1.5">
              <span className="text-xs font-mono text-slate-300 uppercase">Region &amp; Currency</span>
              <select
                value={currencyCode}
                onChange={(e) => {
                  const found = CURRENCIES.find((c) => c.code === e.target.value);
                  setCurrencyCode(e.target.value);
                  if (found) setRate(found.defaultRate);
                }}
                className="w-full rounded-xl border border-white/15 bg-[#07090f] px-3 py-3 text-sm font-bold text-white focus:outline-none focus:border-emerald-400"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label} - {c.symbol}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5">
              <span className="text-xs font-mono text-slate-300 uppercase">Rate ({activeCurrency.symbol} / kWh)</span>
              <input
                type="number"
                min={0}
                step="0.01"
                value={rate}
                onChange={(e) => setRate(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-white/15 bg-[#07090f] px-4 py-3 text-base font-mono font-bold text-white focus:outline-none focus:border-emerald-400"
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-xs font-mono text-slate-300 uppercase">Appliance Watts (W)</span>
              <input
                type="number"
                min={0}
                value={appWatts}
                onChange={(e) => setAppWatts(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-white/15 bg-[#07090f] px-4 py-3 text-base font-mono font-bold text-white focus:outline-none focus:border-emerald-400"
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-xs font-mono text-slate-300 uppercase">Hours Used / Day</span>
              <input
                type="number"
                min={0}
                max={24}
                step={0.5}
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(Math.max(0, Math.min(24, Number(e.target.value) || 0)))}
                className="w-full rounded-xl border border-white/15 bg-[#07090f] px-4 py-3 text-base font-mono font-bold text-white focus:outline-none focus:border-emerald-400"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-white/10 bg-[#07090f] p-5">
              <div className="text-xs font-mono uppercase text-slate-400">Daily Cost</div>
              <div className="text-3xl font-black font-mono text-white mt-1">
                {activeCurrency.symbol}{costResult.dailyCost.toFixed(2)}
              </div>
              <div className="text-xs font-mono text-emerald-300 mt-1">{costResult.dailyKwh.toFixed(2)} kWh / day</div>
            </div>
            <div className="rounded-2xl border border-emerald-400/35 bg-emerald-500/[0.06] p-5">
              <div className="text-xs font-mono uppercase text-emerald-300">Monthly Cost (30 Days)</div>
              <div className="text-3xl font-black font-mono text-emerald-200 mt-1">
                {activeCurrency.symbol}{costResult.monthlyCost.toFixed(2)}
              </div>
              <div className="text-xs font-mono text-slate-300 mt-1">{costResult.monthlyKwh.toFixed(1)} kWh / month</div>
            </div>
            <div className="rounded-2xl border border-amber-400/30 bg-amber-500/[0.05] p-5">
              <div className="text-xs font-mono uppercase text-amber-300">Yearly Cost (365 Days)</div>
              <div className="text-3xl font-black font-mono text-amber-200 mt-1">
                {activeCurrency.symbol}{costResult.yearlyCost.toFixed(2)}
              </div>
              <div className="text-xs font-mono text-slate-300 mt-1">{costResult.yearlyKwh.toFixed(0)} kWh / year</div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: GENERATOR & SOLAR LOAD BUILDER */}
      {tab === 'generator' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-mono uppercase text-slate-300 font-bold flex items-center gap-1.5">
              <Calculator className="h-3.5 w-3.5 text-emerald-300" />
              Add Appliances to Your Backup Load
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <span>Backup Hours:</span>
                <input
                  type="number"
                  min={1}
                  max={72}
                  value={backupHours}
                  onChange={(e) => setBackupHours(Math.max(1, Math.min(72, Number(e.target.value) || 1)))}
                  className="w-16 rounded-lg border border-white/15 bg-[#07090f] px-2 py-1 text-xs font-mono text-white text-center"
                />
              </label>
              <button
                type="button"
                onClick={() => setLoads(DEFAULT_LOADS)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {APPLIANCE_PRESETS.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => addLoadPreset(p)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] hover:border-emerald-400/50 px-2.5 py-1 text-[11px] font-bold text-slate-200 cursor-pointer"
              >
                <Plus className="h-3 w-3 text-emerald-300" />
                {p.name}
              </button>
            ))}
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {loads.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#07090f] px-3.5 py-2.5"
              >
                <div className="min-w-[140px] flex-1">
                  <div className="text-xs font-bold text-white">{item.name}</div>
                  <div className="text-[11px] font-mono text-slate-400">
                    Run: {item.runW}W | Surge: {item.surgeW}W
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-400">Qty</span>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={item.qty}
                    onChange={(e) => {
                      const q = Math.max(1, Math.min(20, Number(e.target.value) || 1));
                      setLoads((prev) => prev.map((x) => (x.id === item.id ? { ...x, qty: q } : x)));
                    }}
                    className="w-12 rounded-lg border border-white/15 bg-[#0b0e17] px-1.5 py-1 text-xs font-mono text-white text-center"
                  />
                  <button
                    type="button"
                    onClick={() => setLoads((prev) => prev.filter((x) => x.id !== item.id))}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                    aria-label="Remove appliance"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-2xl border border-white/10 bg-[#07090f] p-4">
              <div className="text-[11px] font-mono uppercase text-slate-400">Running Load</div>
              <div className="text-2xl font-black font-mono text-white mt-1">
                {generatorResult.totalRunW.toLocaleString()} W
              </div>
              <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                {generatorResult.ampsAt120.toFixed(1)}A @120V | {generatorResult.ampsAt230.toFixed(1)}A @230V
              </div>
            </div>
            <div className="rounded-2xl border border-amber-400/30 bg-amber-500/[0.06] p-4">
              <div className="text-[11px] font-mono uppercase text-amber-300">Peak Surge</div>
              <div className="text-2xl font-black font-mono text-amber-200 mt-1">
                {generatorResult.peakSurgeW.toLocaleString()} W
              </div>
              <div className="text-[11px] font-mono text-slate-400 mt-0.5">Startup spike load</div>
            </div>
            <div className="rounded-2xl border border-emerald-400/35 bg-emerald-500/[0.06] p-4">
              <div className="text-[11px] font-mono uppercase text-emerald-300">Generator Size</div>
              <div className="text-2xl font-black font-mono text-emerald-200 mt-1">
                {generatorResult.recommendedGenW.toLocaleString()} W
              </div>
              <div className="text-[11px] font-mono text-slate-400 mt-0.5">Includes +25% buffer</div>
            </div>
            <div className="rounded-2xl border border-sky-400/30 bg-sky-500/[0.06] p-4">
              <div className="text-[11px] font-mono uppercase text-sky-300 flex items-center gap-1">
                <Sun className="h-3.5 w-3.5" />
                Solar / Battery
              </div>
              <div className="text-2xl font-black font-mono text-sky-200 mt-1">
                {generatorResult.solarPanelW} W
              </div>
              <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                {generatorResult.batteryWh.toLocaleString()} Wh LiFePO4
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
