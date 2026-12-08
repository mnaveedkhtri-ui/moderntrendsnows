'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Monitor, AlertTriangle, CheckCircle2, Ruler, ArrowRight, ExternalLink } from 'lucide-react';

interface SetupSpec {
  id: string;
  label: string;
  widthIn: number;
  heightIn: number;
  areaSqIn: number;
  ppi: number;
  pixelsM: number;
  centerBezel: boolean;
  recommendedDepthIn: number;
  armRec: string;
}

const SETUP_A_OPTIONS: SetupSpec[] = [
  {
    id: 'uw34',
    label: '34" Ultrawide 21:9 (3440×1440)',
    widthIn: 31.8,
    heightIn: 13.4,
    areaSqIn: 426,
    ppi: 110,
    pixelsM: 4.95,
    centerBezel: false,
    recommendedDepthIn: 24,
    armRec: 'heavy-duty-gas-monitor-arm',
  },
  {
    id: 'uw38',
    label: '38" Ultrawide 21:9 (3840×1600)',
    widthIn: 35.1,
    heightIn: 14.7,
    areaSqIn: 516,
    ppi: 111,
    pixelsM: 6.14,
    centerBezel: false,
    recommendedDepthIn: 28,
    armRec: 'heavy-duty-gas-monitor-arm',
  },
  {
    id: 'suw49',
    label: '49" Super-Ultrawide 32:9 (5120×1440)',
    widthIn: 47.4,
    heightIn: 13.4,
    areaSqIn: 635,
    ppi: 109,
    pixelsM: 7.37,
    centerBezel: false,
    recommendedDepthIn: 30,
    armRec: 'heavy-duty-gas-monitor-arm',
  },
  {
    id: 'single32',
    label: 'Single 32" 4K UHD (3840×2160)',
    widthIn: 28.2,
    heightIn: 15.9,
    areaSqIn: 448,
    ppi: 138,
    pixelsM: 8.29,
    centerBezel: false,
    recommendedDepthIn: 28,
    armRec: 'heavy-duty-gas-monitor-arm',
  },
];

const SETUP_B_OPTIONS: SetupSpec[] = [
  {
    id: 'dual27qhd',
    label: 'Dual 27" 1440p (2560×1440 × 2)',
    widthIn: 47.6,
    heightIn: 13.4,
    areaSqIn: 638,
    ppi: 109,
    pixelsM: 7.37,
    centerBezel: true,
    recommendedDepthIn: 28,
    armRec: 'dual-gas-spring-vesa-monitor-arm',
  },
  {
    id: 'dual27_4k',
    label: 'Dual 27" 4K UHD (3840×2160 × 2)',
    widthIn: 47.6,
    heightIn: 13.4,
    areaSqIn: 638,
    ppi: 163,
    pixelsM: 16.59,
    centerBezel: true,
    recommendedDepthIn: 28,
    armRec: 'dual-gas-spring-vesa-monitor-arm',
  },
  {
    id: 'dual24fhd',
    label: 'Dual 24" 1080p (1920×1080 × 2)',
    widthIn: 42.2,
    heightIn: 11.9,
    areaSqIn: 502,
    ppi: 92,
    pixelsM: 4.15,
    centerBezel: true,
    recommendedDepthIn: 24,
    armRec: 'dual-gas-spring-vesa-monitor-arm',
  },
  {
    id: 'dual32_4k',
    label: 'Dual 32" 4K UHD (3840×2160 × 2)',
    widthIn: 56.2,
    heightIn: 15.9,
    areaSqIn: 894,
    ppi: 138,
    pixelsM: 16.59,
    centerBezel: true,
    recommendedDepthIn: 32,
    armRec: 'dual-gas-spring-vesa-monitor-arm',
  },
];

export default function UltrawideComparisonCalculatorWidget() {
  const [setupAId, setSetupAId] = useState<string>('uw34');
  const [setupBId, setSetupBId] = useState<string>('dual27qhd');
  const [deskWidthIn, setDeskWidthIn] = useState<number>(55);
  const [deskDepthIn, setDeskDepthIn] = useState<number>(24);
  const [deskMaterial, setDeskMaterial] = useState<'solid' | 'honeycomb' | 'glass'>('honeycomb');
  const [dualAngleDeg, setDualAngleDeg] = useState<number>(20);

  const setupA = SETUP_A_OPTIONS.find((s) => s.id === setupAId) || SETUP_A_OPTIONS[0];
  const setupB = SETUP_B_OPTIONS.find((s) => s.id === setupBId) || SETUP_B_OPTIONS[0];

  const metrics = useMemo(() => {
    const rad = (dualAngleDeg * Math.PI) / 180;
    // Angling dual monitors inward narrows effective horizontal span slightly
    const bSinglePanel = setupB.widthIn / 2;
    const bAngledSpanIn = bSinglePanel * 2 * Math.cos(rad);
    const aMarginIn = deskWidthIn - setupA.widthIn;
    const bMarginIn = deskWidthIn - bAngledSpanIn;

    const areaDeltaPct = Math.round(((setupB.areaSqIn - setupA.areaSqIn) / setupA.areaSqIn) * 100);
    const pixelDeltaPct = Math.round(((setupB.pixelsM - setupA.pixelsM) / setupA.pixelsM) * 100);

    // Viewing distance rule: shallow 24-in desk leaves ~19-21 in on stock stand; clamp arm adds ~3.5 in
    const stockViewDistIn = Math.max(15, deskDepthIn - 4.5);
    const armViewDistIn = Math.max(18, deskDepthIn - 1.2);
    const needsArmForDepth = deskDepthIn <= 26 || bMarginIn < 6;
    const needsReinforcementPlate = deskMaterial === 'honeycomb' || deskMaterial === 'glass';

    return {
      bAngledSpanIn,
      aMarginIn,
      bMarginIn,
      areaDeltaPct,
      pixelDeltaPct,
      stockViewDistIn,
      armViewDistIn,
      needsArmForDepth,
      needsReinforcementPlate,
      winnerRecommendation:
        deskWidthIn <= 50
          ? setupA.label
          : areaDeltaPct > 35 && deskWidthIn >= 55
          ? setupB.label
          : setupA.label,
    };
  }, [setupA, setupB, deskWidthIn, deskDepthIn, deskMaterial, dualAngleDeg]);

  return (
    <div className="rounded-3xl border border-white/10 bg-[#0c0f18] p-6 sm:p-8 shadow-2xl space-y-6 text-left">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
          <Monitor className="h-4 w-4" />
          <span>2026 Interactive Display &amp; Desk Fit Engine</span>
        </div>
        <div className="grid grid-cols-4 sm:flex sm:flex-wrap gap-1.5 w-full sm:w-auto">
          {[48, 55, 60, 72].map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setDeskWidthIn(w)}
              className={`px-2 sm:px-2.5 py-1.5 sm:py-1 rounded-lg text-[10.5px] sm:text-[11px] font-mono font-bold transition text-center whitespace-nowrap ${
                deskWidthIn === w
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {w}&quot; Desk
            </button>
          ))}
        </div>
      </div>

      {/* Config Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label className="block text-[11px] font-mono font-bold uppercase text-emerald-400 mb-1.5">
            Setup A (Single / UW)
          </label>
          <select
            value={setupAId}
            onChange={(e) => setSetupAId(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl bg-[#07090e] border border-white/15 text-xs font-bold text-white"
          >
            {SETUP_A_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-mono font-bold uppercase text-amber-400 mb-1.5">
            Setup B (Dual Monitors)
          </label>
          <select
            value={setupBId}
            onChange={(e) => setSetupBId(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl bg-[#07090e] border border-white/15 text-xs font-bold text-white"
          >
            {SETUP_B_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-mono font-bold uppercase text-slate-400 mb-1.5">
            Desk Width (in)
          </label>
          <input
            type="number"
            min="36"
            max="96"
            value={deskWidthIn}
            onChange={(e) => setDeskWidthIn(Number(e.target.value) || 48)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090e] border border-white/15 font-mono text-sm font-bold text-white"
          />
        </div>

        <div>
          <label className="block text-[11px] font-mono font-bold uppercase text-slate-400 mb-1.5">
            Desk Depth (in)
          </label>
          <input
            type="number"
            min="18"
            max="40"
            value={deskDepthIn}
            onChange={(e) => setDeskDepthIn(Number(e.target.value) || 24)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090e] border border-white/15 font-mono text-sm font-bold text-white"
          />
        </div>

        <div>
          <label className="block text-[11px] font-mono font-bold uppercase text-slate-400 mb-1.5">
            Desktop Core
          </label>
          <select
            value={deskMaterial}
            onChange={(e) => setDeskMaterial(e.target.value as 'solid' | 'honeycomb' | 'glass')}
            className="w-full px-3 py-2.5 rounded-xl bg-[#07090e] border border-white/15 text-xs font-bold text-white"
          >
            <option value="solid">Solid Wood / Steel Desk</option>
            <option value="honeycomb">IKEA Honeycomb / Particleboard</option>
            <option value="glass">Tempered Glass Desk</option>
          </select>
        </div>
      </div>

      {/* Angle slider for Dual Monitors */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/10">
        <div className="text-xs font-mono text-slate-300">
          Dual Monitor Inward Curve Angle: <strong className="text-amber-400">{dualAngleDeg}°</strong>{' '}
          <span className="text-slate-500">(ISO recommends 15°–25° to cut neck swivel)</span>
        </div>
        <input
          type="range"
          min="0"
          max="35"
          step="5"
          value={dualAngleDeg}
          onChange={(e) => setDualAngleDeg(Number(e.target.value))}
          className="w-full sm:w-48 accent-amber-400"
        />
      </div>

      {/* Side-by-side Live Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase font-bold text-emerald-400">Setup A</span>
            <span className="text-[11px] font-mono text-emerald-300 font-bold">
              {metrics.aMarginIn >= 8 ? 'Fits Comfortably' : metrics.aMarginIn >= 2 ? 'Tight Speaker Fit' : 'Overhangs Desk'}
            </span>
          </div>
          <div className="text-base font-black text-white">{setupA.label}</div>
          <div className="grid grid-cols-3 gap-2 pt-2 text-xs font-mono">
            <div>
              <div className="text-slate-400 text-[10px]">WIDTH</div>
              <div className="text-white font-bold">{setupA.widthIn.toFixed(1)}&quot; ({Math.round(setupA.widthIn * 2.54)}cm)</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px]">SCREEN AREA</div>
              <div className="text-white font-bold">{setupA.areaSqIn} sq in</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px]">SIDE MARGIN</div>
              <div className="text-emerald-300 font-bold">
                {metrics.aMarginIn >= 0 ? `+${metrics.aMarginIn.toFixed(1)}"` : `${metrics.aMarginIn.toFixed(1)}"`}
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase font-bold text-amber-400">Setup B ({dualAngleDeg}° Curved Span)</span>
            <span className="text-[11px] font-mono text-amber-300 font-bold">
              {metrics.bMarginIn >= 6 ? 'Fits Desk' : metrics.bMarginIn >= 0 ? 'VESA Arm Required' : 'Exceeds Desk Width'}
            </span>
          </div>
          <div className="text-base font-black text-white">{setupB.label}</div>
          <div className="grid grid-cols-3 gap-2 pt-2 text-xs font-mono">
            <div>
              <div className="text-slate-400 text-[10px]">ANGLED SPAN</div>
              <div className="text-white font-bold">{metrics.bAngledSpanIn.toFixed(1)}&quot; ({Math.round(metrics.bAngledSpanIn * 2.54)}cm)</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px]">SCREEN AREA</div>
              <div className="text-amber-300 font-bold">
                {setupB.areaSqIn} sq in ({metrics.areaDeltaPct >= 0 ? `+${metrics.areaDeltaPct}%` : `${metrics.areaDeltaPct}%`})
              </div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px]">SIDE MARGIN</div>
              <div className="text-white font-bold">
                {metrics.bMarginIn >= 0 ? `+${metrics.bMarginIn.toFixed(1)}"` : `${metrics.bMarginIn.toFixed(1)}"`}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Structural & Ergonomic Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-white">
            <Ruler className="h-4 w-4 text-amber-400" />
            <span>Eye Distance on Your {deskDepthIn}&quot; Deep Desk</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Stock Monitor Stand: <strong className="text-amber-300">{metrics.stockViewDistIn.toFixed(1)}&quot;</strong> away &rarr;
            Gas-Spring VESA Arm: <strong className="text-emerald-400">{metrics.armViewDistIn.toFixed(1)}&quot;</strong> away.{' '}
            {metrics.needsArmForDepth
              ? 'On 24–26" desks, a gas-spring VESA arm reclaims critical eye distance and frees desktop mat area.'
              : 'Your deep desk accommodates either monitor risers or articulated arms cleanly.'}
          </p>
        </div>

        <div
          className={`p-4 rounded-2xl border space-y-1.5 ${
            metrics.needsReinforcementPlate
              ? 'bg-rose-500/10 border-rose-500/30'
              : 'bg-emerald-500/10 border-emerald-500/30'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-white">
            {metrics.needsReinforcementPlate ? (
              <AlertTriangle className="h-4 w-4 text-rose-400" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            )}
            <span>
              {metrics.needsReinforcementPlate
                ? 'Clamp Safety Warning: Steel Plate Required'
                : 'Solid Core: Direct C-Clamp Safe'}
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {metrics.needsReinforcementPlate
              ? 'Hollow particleboard and glass tabletops crack under concentrated C-clamp torque. Always mount with a wide steel reinforcement plate or choose a dual walnut monitor shelf.'
              : `Direct C-clamp (0.4"–3.3") or grommet mounts anchor safely onto solid surfaces; keep total screen area focus (${setupB.label} holds ${setupB.pixelsM.toFixed(1)}M px vs ${setupA.pixelsM.toFixed(1)}M px) aligned to eye level.`}
          </p>
        </div>
      </div>

      {/* Matched Hardware Tie-Ins */}
      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-slate-400">
          <strong className="text-white">Best Ergonomic Verdict:</strong>{' '}
          <span className="text-amber-400 font-semibold">{metrics.winnerRecommendation}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="https://www.amazon.com/s?k=dual+monitor+arm+gas+spring+heavy+duty+vesa&tag=moderntren08b-20"
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black transition"
          >
            <span>Shop Dual Gas Monitor Arm</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          {metrics.needsReinforcementPlate && (
            <a
              href="https://www.amazon.com/s?k=monitor+arm+desk+reinforcement+plate+steel&tag=moderntren08b-20"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition"
            >
              <span>Clamp Steel Plate ($19.99)</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
          <Link
            href="/tools/monitor-viewing-distance-calculator"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-semibold transition"
          >
            <span>Check PPI Distance</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
