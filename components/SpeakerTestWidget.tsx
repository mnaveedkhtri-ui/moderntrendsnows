'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Volume2,
  VolumeX,
  Play,
  Square,
  Sliders,
  Activity,
  Radio,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  RotateCcw,
  Waves,
  ArrowLeftRight,
} from 'lucide-react';

type TestTab = 'stereo' | 'polarity' | 'frequency' | 'diagnostic';
type ActiveChannel = 'none' | 'left' | 'right' | 'both' | 'pingpong';
type StereoStyle = 'chime' | 'tone' | 'pink';
type WaveShape = 'sine' | 'triangle' | 'sawtooth' | 'square';
type NoiseKind = 'white' | 'pink' | 'brown';
type PhaseMode = 'in-phase' | 'out-of-phase';

const FREQ_PRESETS = [
  { label: '30 Hz', tag: 'Sub-Bass', hz: 30 },
  { label: '60 Hz', tag: 'Hum Check', hz: 60 },
  { label: '100 Hz', tag: 'Rattle Check', hz: 100 },
  { label: '440 Hz', tag: 'Concert A', hz: 440 },
  { label: '1,000 Hz', tag: 'Reference', hz: 1000 },
  { label: '8,000 Hz', tag: 'Presence', hz: 8000 },
  { label: '15,000 Hz', tag: 'Tweeter', hz: 15000 },
];

export default function SpeakerTestWidget() {
  const [tab, setTab] = useState<TestTab>('stereo');
  const [volume, setVolume] = useState<number>(45);
  const [balance, setBalance] = useState<number>(0); // -100 left to +100 right
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeChannel, setActiveChannel] = useState<ActiveChannel>('none');
  const [stereoStyle, setStereoStyle] = useState<StereoStyle>('chime');
  const [voiceCue, setVoiceCue] = useState<boolean>(true);
  const [statusText, setStatusText] = useState<string>('Ready. Pick a channel or tone below.');

  // Polarity tab
  const [phaseMode, setPhaseMode] = useState<PhaseMode>('in-phase');

  // Frequency / Sweep tab
  const [freq, setFreq] = useState<number>(440);
  const [waveShape, setWaveShape] = useState<WaveShape>('sine');
  const [sweepActive, setSweepActive] = useState<boolean>(false);

  // Diagnostic tab
  const [activeNoise, setActiveNoise] = useState<NoiseKind | null>(null);
  const [checks, setChecks] = useState<{
    leftClear: 'pending' | 'pass' | 'fail';
    rightClear: 'pending' | 'pass' | 'fail';
    phaseCenter: 'pending' | 'pass' | 'fail';
    noBassRattle: 'pending' | 'pass' | 'fail';
  }>({
    leftClear: 'pending',
    rightClear: 'pending',
    phaseCenter: 'pending',
    noBassRattle: 'pending',
  });
  const [copied, setCopied] = useState<boolean>(false);

  // Audio refs
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const stopNodesRef = useRef<(() => void) | null>(null);
  const pingPongTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sweepTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [vuLevel, setVuLevel] = useState<{ l: number; r: number }>({ l: 0, r: 0 });

  const ensureAudioContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      master.gain.value = (volume / 100) * 0.45;
      master.connect(analyser);
      analyser.connect(ctx.destination);
      ctxRef.current = ctx;
      masterGainRef.current = master;
      analyserRef.current = analyser;
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }, [volume]);

  useEffect(() => {
    if (masterGainRef.current && ctxRef.current) {
      masterGainRef.current.gain.setTargetAtTime((volume / 100) * 0.45, ctxRef.current.currentTime, 0.03);
    }
  }, [volume]);

  const stopAllAudio = useCallback(() => {
    if (pingPongTimerRef.current) {
      clearInterval(pingPongTimerRef.current);
      pingPongTimerRef.current = null;
    }
    if (sweepTimerRef.current) {
      clearInterval(sweepTimerRef.current);
      sweepTimerRef.current = null;
    }
    if (stopNodesRef.current) {
      try {
        stopNodesRef.current();
      } catch {
        // ignore cleanup errors
      }
      stopNodesRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setActiveChannel('none');
    setSweepActive(false);
    setActiveNoise(null);
    setStatusText('Audio stopped.');
  }, []);

  useEffect(() => {
    return () => {
      stopAllAudio();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, [stopAllAudio]);

  // Canvas Visualizer Loop
  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      const analyser = analyserRef.current;
      if (canvas) {
        const c = canvas.getContext('2d');
        if (c) {
          const w = canvas.width;
          const h = canvas.height;
          c.clearRect(0, 0, w, h);
          c.fillStyle = '#07090f';
          c.fillRect(0, 0, w, h);

          // Subtle grid line
          c.strokeStyle = 'rgba(255,255,255,0.06)';
          c.lineWidth = 1;
          c.beginPath();
          c.moveTo(0, h / 2);
          c.lineTo(w, h / 2);
          c.stroke();

          if (analyser && isPlaying) {
            const bufferLen = analyser.frequencyBinCount;
            const dataArray = new Uint8Array(bufferLen);
            analyser.getByteFrequencyData(dataArray);

            const barCount = 48;
            const step = Math.max(1, Math.floor(bufferLen / barCount));
            const barW = w / barCount;
            let energy = 0;

            for (let i = 0; i < barCount; i++) {
              const v = dataArray[i * step] / 255;
              energy += v;
              const barH = Math.max(3, v * (h - 14));
              const grad = c.createLinearGradient(0, h - barH, 0, h);
              grad.addColorStop(0, '#34d399');
              grad.addColorStop(1, '#059669');
              c.fillStyle = grad;
              c.fillRect(i * barW + 2, h - barH, Math.max(2, barW - 4), barH);
            }

            const avg = Math.min(100, Math.round((energy / barCount) * 145));
            const pan = activeChannel === 'left' ? -1 : activeChannel === 'right' ? 1 : balance / 100;
            const lGain = pan <= 0 ? 1 : Math.max(0, 1 - pan);
            const rGain = pan >= 0 ? 1 : Math.max(0, 1 + pan);
            setVuLevel({
              l: Math.round(avg * lGain),
              r: Math.round(avg * rGain),
            });
          } else {
            setVuLevel({ l: 0, r: 0 });
          }
        }
      }
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, activeChannel, balance]);

  const createNoiseBuffer = (ctx: AudioContext, kind: NoiseKind, invert = false) => {
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, lastOut = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      let sample = white;
      if (kind === 'pink') {
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        sample = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      } else if (kind === 'brown') {
        lastOut = (lastOut + 0.02 * white) / 1.02;
        sample = lastOut * 3.2;
      }
      output[i] = Math.max(-1, Math.min(1, invert ? -sample : sample));
    }
    return buffer;
  };

  const speakChannel = (text: string) => {
    if (!voiceCue || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1.05;
    utter.volume = Math.min(1, volume / 100);
    window.speechSynthesis.speak(utter);
  };

  const playStereoChannel = useCallback(
    (target: 'left' | 'right' | 'both', fromPingPong = false) => {
      if (!fromPingPong) stopAllAudio();
      else if (stopNodesRef.current) {
        stopNodesRef.current();
        stopNodesRef.current = null;
      }

      const ctx = ensureAudioContext();
      if (!ctx || !masterGainRef.current) return;

      const panVal = target === 'left' ? -1 : target === 'right' ? 1 : balance / 100;
      const panner = ctx.createStereoPanner();
      panner.pan.value = panVal;
      panner.connect(masterGainRef.current);

      if (stereoStyle === 'pink') {
        const src = ctx.createBufferSource();
        src.buffer = createNoiseBuffer(ctx, 'pink');
        src.loop = true;
        src.connect(panner);
        src.start();
        stopNodesRef.current = () => {
          src.stop();
          src.disconnect();
          panner.disconnect();
        };
      } else if (stereoStyle === 'tone') {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = target === 'left' ? 440 : target === 'right' ? 554.37 : 440;
        osc.connect(panner);
        osc.start();
        stopNodesRef.current = () => {
          osc.stop();
          osc.disconnect();
          panner.disconnect();
        };
      } else {
        // Crisp melodic studio chime loop
        let chimeTimer: ReturnType<typeof setInterval> | null = null;
        const triggerChime = () => {
          const now = ctx.currentTime;
          const notes = target === 'left' ? [523.25, 659.25] : target === 'right' ? [659.25, 783.99] : [523.25, 659.25, 783.99];
          notes.forEach((hz, idx) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = hz;
            g.gain.setValueAtTime(0.001, now + idx * 0.14);
            g.gain.exponentialRampToValueAtTime(0.6, now + idx * 0.14 + 0.02);
            g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.45);
            osc.connect(g);
            g.connect(panner);
            osc.start(now + idx * 0.14);
            osc.stop(now + idx * 0.14 + 0.48);
          });
        };
        triggerChime();
        chimeTimer = setInterval(triggerChime, 1600);
        stopNodesRef.current = () => {
          if (chimeTimer) clearInterval(chimeTimer);
          panner.disconnect();
        };
      }

      if (!fromPingPong) {
        if (target === 'left') speakChannel('Left channel');
        if (target === 'right') speakChannel('Right channel');
        if (target === 'both') speakChannel('Stereo center test');
      }

      setIsPlaying(true);
      setActiveChannel(fromPingPong ? 'pingpong' : target);
      setStatusText(
        target === 'left'
          ? 'Playing LEFT channel only (-100% pan).'
          : target === 'right'
            ? 'Playing RIGHT channel only (+100% pan).'
            : 'Playing BOTH channels (Stereo Center).'
      );
    },
    [balance, ensureAudioContext, stereoStyle, stopAllAudio, voiceCue, volume]
  );

  const startPingPong = () => {
    stopAllAudio();
    let side: 'left' | 'right' = 'left';
    playStereoChannel('left', true);
    speakChannel('Left');
    setActiveChannel('pingpong');
    setStatusText('Auto Ping-Pong active: alternating Left and Right every 2 seconds.');
    pingPongTimerRef.current = setInterval(() => {
      side = side === 'left' ? 'right' : 'left';
      playStereoChannel(side, true);
      speakChannel(side === 'left' ? 'Left' : 'Right');
    }, 2000);
  };

  const playPolarityTest = (mode: PhaseMode) => {
    stopAllAudio();
    setPhaseMode(mode);
    const ctx = ensureAudioContext();
    if (!ctx || !masterGainRef.current) return;

    const merger = ctx.createChannelMerger(2);
    const leftBuf = createNoiseBuffer(ctx, 'pink', false);
    const rightBuf = mode === 'in-phase' ? leftBuf : createNoiseBuffer(ctx, 'pink', true);

    // If out-of-phase, invert exact same buffer samples for true 180-degree phase cancellation
    if (mode === 'out-of-phase') {
      const lData = leftBuf.getChannelData(0);
      const rData = rightBuf.getChannelData(0);
      for (let i = 0; i < lData.length; i++) {
        rData[i] = -lData[i];
      }
    }

    const srcL = ctx.createBufferSource();
    const srcR = ctx.createBufferSource();
    srcL.buffer = leftBuf;
    srcR.buffer = rightBuf;
    srcL.loop = true;
    srcR.loop = true;

    srcL.connect(merger, 0, 0);
    srcR.connect(merger, 0, 1);
    merger.connect(masterGainRef.current);

    srcL.start();
    srcR.start();

    stopNodesRef.current = () => {
      srcL.stop();
      srcR.stop();
      srcL.disconnect();
      srcR.disconnect();
      merger.disconnect();
    };

    setIsPlaying(true);
    setActiveChannel('both');
    setStatusText(
      mode === 'in-phase'
        ? 'Playing IN-PHASE (+/+): Sound should lock tightly in the exact center between speakers.'
        : 'Playing OUT-OF-PHASE (+/- 180 deg): Sound should feel hollow, wide, and lose bass.'
    );
  };

  const startTone = (hzVal: number, shape: WaveShape) => {
    stopAllAudio();
    const ctx = ensureAudioContext();
    if (!ctx || !masterGainRef.current) return;

    const osc = ctx.createOscillator();
    const panner = ctx.createStereoPanner();
    osc.type = shape;
    osc.frequency.value = hzVal;
    panner.pan.value = balance / 100;

    osc.connect(panner);
    panner.connect(masterGainRef.current);
    osc.start();

    stopNodesRef.current = () => {
      osc.stop();
      osc.disconnect();
      panner.disconnect();
    };

    setFreq(hzVal);
    setWaveShape(shape);
    setIsPlaying(true);
    setActiveChannel('both');
    setStatusText(`Playing ${hzVal} Hz ${shape} wave.`);
  };

  const startSweep = (startHz: number, endHz: number, durationSec: number) => {
    stopAllAudio();
    const ctx = ensureAudioContext();
    if (!ctx || !masterGainRef.current) return;

    const osc = ctx.createOscillator();
    const panner = ctx.createStereoPanner();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startHz, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(endHz, ctx.currentTime + durationSec);
    panner.pan.value = balance / 100;

    osc.connect(panner);
    panner.connect(masterGainRef.current);
    osc.start();

    const startedAt = Date.now();
    setSweepActive(true);
    setIsPlaying(true);
    setActiveChannel('both');
    setStatusText(`Sweeping ${startHz} Hz to ${endHz.toLocaleString()} Hz (${durationSec}s)...`);

    sweepTimerRef.current = setInterval(() => {
      const elapsed = (Date.now() - startedAt) / 1000;
      if (elapsed >= durationSec) {
        stopAllAudio();
        setStatusText(`Completed ${startHz} Hz to ${endHz.toLocaleString()} Hz sweep.`);
        return;
      }
      const ratio = elapsed / durationSec;
      const currentHz = Math.round(startHz * Math.pow(endHz / startHz, ratio));
      setFreq(currentHz);
    }, 60);

    stopNodesRef.current = () => {
      osc.stop();
      osc.disconnect();
      panner.disconnect();
    };
  };

  const playNoise = (kind: NoiseKind) => {
    stopAllAudio();
    const ctx = ensureAudioContext();
    if (!ctx || !masterGainRef.current) return;

    const src = ctx.createBufferSource();
    src.buffer = createNoiseBuffer(ctx, kind);
    src.loop = true;
    const panner = ctx.createStereoPanner();
    panner.pan.value = balance / 100;

    src.connect(panner);
    panner.connect(masterGainRef.current);
    src.start();

    stopNodesRef.current = () => {
      src.stop();
      src.disconnect();
      panner.disconnect();
    };

    setActiveNoise(kind);
    setIsPlaying(true);
    setActiveChannel('both');
    setStatusText(`Playing ${kind.toUpperCase()} noise.`);
  };

  const passCount = Object.values(checks).filter((v) => v === 'pass').length;
  const failCount = Object.values(checks).filter((v) => v === 'fail').length;

  const copyReport = () => {
    const lines = [
      'Modern Trends Now - Speaker Diagnostic Report',
      `Left Channel: ${checks.leftClear.toUpperCase()}`,
      `Right Channel: ${checks.rightClear.toUpperCase()}`,
      `Polarity / Phase: ${checks.phaseCenter.toUpperCase()}`,
      `80-100 Hz Clean Bass (No Rattle): ${checks.noBassRattle.toUpperCase()}`,
      `Overall Score: ${passCount}/4 Passed`,
      'Tested at https://www.moderntrendsnow.store/tools/speaker-test',
    ].join('\n');
    navigator.clipboard?.writeText(lines);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-3xl border border-emerald-400/25 bg-[#0b0e17] p-5 sm:p-8 shadow-2xl shadow-emerald-950/20 space-y-6">
      {/* Top Status + Master Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div
            className={`h-11 w-11 rounded-2xl flex items-center justify-center border ${
              isPlaying
                ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300 animate-pulse'
                : 'border-white/10 bg-white/[0.04] text-slate-400'
            }`}
          >
            {isPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
              Web Audio Studio Engine · Zero Latency
            </div>
            <p className="text-sm text-slate-200 font-medium">{statusText}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2.5 bg-white/[0.03] border border-white/10 rounded-xl px-3.5 py-2">
            <Volume2 className="h-4 w-4 text-emerald-300 shrink-0" />
            <span className="text-xs font-mono text-slate-400">Vol</span>
            <input
              type="range"
              min={5}
              max={100}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Master Volume"
              className="w-24 sm:w-28 accent-emerald-400 cursor-pointer"
            />
            <span className={`text-xs font-mono font-bold w-9 text-right ${volume > 80 ? 'text-amber-300' : 'text-white'}`}>
              {volume}%
            </span>
          </div>

          {isPlaying && (
            <button
              type="button"
              onClick={stopAllAudio}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs sm:text-sm px-4 py-2.5 transition shadow-lg shadow-rose-950/30 cursor-pointer"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              Stop Audio
            </button>
          )}
        </div>
      </div>

      {volume > 80 && (
        <div className="flex items-center gap-2.5 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
          <AlertTriangle className="h-4 w-4 text-amber-300 shrink-0" />
          <span>
            Volume is above 80%. Lower volume before running high-frequency or sine-wave tests on headphones.
          </span>
        </div>
      )}

      {/* Dual Speaker Cones + Live Frequency Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center rounded-2xl border border-white/10 bg-[#07090f] p-4 sm:p-5">
        {/* Left Speaker Cone */}
        <div className="lg:col-span-3 flex items-center lg:flex-col justify-between lg:justify-center gap-3 p-3 rounded-xl border border-white/5 bg-white/[0.02]">
          <div className="flex items-center gap-3 lg:flex-col">
            <div
              className={`h-14 w-14 rounded-full border-2 flex items-center justify-center transition-all ${
                vuLevel.l > 5
                  ? 'border-emerald-400 bg-emerald-500/15 shadow-lg shadow-emerald-500/20 scale-105'
                  : 'border-white/15 bg-white/[0.02]'
              }`}
            >
              <div
                className={`h-6 w-6 rounded-full border ${
                  vuLevel.l > 5 ? 'border-emerald-300 bg-emerald-400/30' : 'border-white/20 bg-white/5'
                }`}
              />
            </div>
            <div className="text-left lg:text-center">
              <div className="text-xs font-mono font-bold text-white">LEFT (L)</div>
              <div className="text-[11px] font-mono text-emerald-300">{vuLevel.l}% Signal</div>
            </div>
          </div>
          <div className="w-24 lg:w-full h-2 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-emerald-400 transition-all duration-75"
              style={{ width: `${vuLevel.l}%` }}
            />
          </div>
        </div>

        {/* Live Spectrum Analyzer */}
        <div className="lg:col-span-6 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>REAL-TIME SPECTRUM ANALYZER</span>
            <span>{isPlaying ? 'ACTIVE OUTPUT' : 'IDLE'}</span>
          </div>
          <canvas
            ref={canvasRef}
            width={520}
            height={110}
            className="w-full h-28 rounded-xl border border-white/10 bg-[#07090f]"
          />
        </div>

        {/* Right Speaker Cone */}
        <div className="lg:col-span-3 flex items-center lg:flex-col justify-between lg:justify-center gap-3 p-3 rounded-xl border border-white/5 bg-white/[0.02]">
          <div className="flex items-center gap-3 lg:flex-col">
            <div
              className={`h-14 w-14 rounded-full border-2 flex items-center justify-center transition-all ${
                vuLevel.r > 5
                  ? 'border-sky-400 bg-sky-500/15 shadow-lg shadow-sky-500/20 scale-105'
                  : 'border-white/15 bg-white/[0.02]'
              }`}
            >
              <div
                className={`h-6 w-6 rounded-full border ${
                  vuLevel.r > 5 ? 'border-sky-300 bg-sky-400/30' : 'border-white/20 bg-white/5'
                }`}
              />
            </div>
            <div className="text-left lg:text-center">
              <div className="text-xs font-mono font-bold text-white">RIGHT (R)</div>
              <div className="text-[11px] font-mono text-sky-300">{vuLevel.r}% Signal</div>
            </div>
          </div>
          <div className="w-24 lg:w-full h-2 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-sky-400 transition-all duration-75"
              style={{ width: `${vuLevel.r}%` }}
            />
          </div>
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          { id: 'stereo', label: 'Left / Right Stereo', icon: ArrowLeftRight },
          { id: 'polarity', label: 'Polarity & Phase', icon: Radio },
          { id: 'frequency', label: 'Bass & Hz Sweep', icon: Waves },
          { id: 'diagnostic', label: 'Noise & Health Check', icon: Activity },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as TestTab)}
              className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs sm:text-sm font-bold border transition cursor-pointer ${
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

      {/* TAB 1: STEREO L/R */}
      {tab === 'stereo' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => playStereoChannel('left')}
              className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                activeChannel === 'left'
                  ? 'border-emerald-400 bg-emerald-500/20 text-white'
                  : 'border-white/10 bg-white/[0.03] hover:border-emerald-400/50 text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono uppercase text-emerald-300 font-bold">Left Only</span>
                <Play className="h-4 w-4 text-emerald-300" />
              </div>
              <div className="text-base font-black">Test Left Speaker</div>
              <div className="text-xs text-slate-400 mt-0.5">100% Left Channel</div>
            </button>

            <button
              type="button"
              onClick={() => playStereoChannel('both')}
              className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                activeChannel === 'both'
                  ? 'border-amber-400 bg-amber-500/20 text-white'
                  : 'border-white/10 bg-white/[0.03] hover:border-amber-400/50 text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono uppercase text-amber-300 font-bold">Center Stereo</span>
                <Play className="h-4 w-4 text-amber-300" />
              </div>
              <div className="text-base font-black">Test Both Speakers</div>
              <div className="text-xs text-slate-400 mt-0.5">Dual Balanced Output</div>
            </button>

            <button
              type="button"
              onClick={() => playStereoChannel('right')}
              className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                activeChannel === 'right'
                  ? 'border-sky-400 bg-sky-500/20 text-white'
                  : 'border-white/10 bg-white/[0.03] hover:border-sky-400/50 text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono uppercase text-sky-300 font-bold">Right Only</span>
                <Play className="h-4 w-4 text-sky-300" />
              </div>
              <div className="text-base font-black">Test Right Speaker</div>
              <div className="text-xs text-slate-400 mt-0.5">100% Right Channel</div>
            </button>

            <button
              type="button"
              onClick={startPingPong}
              className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                activeChannel === 'pingpong'
                  ? 'border-purple-400 bg-purple-500/20 text-white'
                  : 'border-white/10 bg-white/[0.03] hover:border-purple-400/50 text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono uppercase text-purple-300 font-bold">Auto Sweep</span>
                <ArrowLeftRight className="h-4 w-4 text-purple-300" />
              </div>
              <div className="text-base font-black">Left &amp; Right Loop</div>
              <div className="text-xs text-slate-400 mt-0.5">Alternates every 2s</div>
            </button>
          </div>

          {/* Sound Style & Balance Slider */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">Test Signal Type</div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'chime', label: 'Studio Chime' },
                  { id: 'tone', label: 'Pure Sine Tone' },
                  { id: 'pink', label: 'Pink Noise' },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStereoStyle(s.id as StereoStyle)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                      stereoStyle === s.id
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                        : 'border-white/10 bg-white/[0.03] text-slate-300'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setVoiceCue((v) => !v)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                    voiceCue
                      ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                      : 'border-white/10 bg-white/[0.03] text-slate-400'
                  }`}
                >
                  Voice Cue: {voiceCue ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400 uppercase flex items-center gap-1.5">
                  <Sliders className="h-3.5 w-3.5 text-emerald-300" />
                  Stereo Balance
                </span>
                <button
                  type="button"
                  onClick={() => setBalance(0)}
                  className="text-emerald-300 hover:underline cursor-pointer"
                >
                  {balance === 0 ? 'Center (0%)' : balance < 0 ? `${Math.abs(balance)}% Left` : `${balance}% Right`} · Reset
                </button>
              </div>
              <input
                type="range"
                min={-100}
                max={100}
                value={balance}
                onChange={(e) => setBalance(Number(e.target.value))}
                aria-label="Stereo Channel Balance"
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: POLARITY & PHASE */}
      {tab === 'polarity' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => playPolarityTest('in-phase')}
              className={`rounded-2xl border p-5 text-left transition cursor-pointer ${
                isPlaying && phaseMode === 'in-phase'
                  ? 'border-emerald-400 bg-emerald-500/15'
                  : 'border-white/10 bg-white/[0.03] hover:border-emerald-400/50'
              }`}
            >
              <div className="text-xs font-mono uppercase text-emerald-300 font-bold mb-1">Normal Wiring (+/+)</div>
              <div className="text-lg font-black text-white mb-1">Play In-Phase Test</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Correctly wired speakers produce a focused, tight sound locked directly in the center between both speakers with strong bass.
              </p>
            </button>

            <button
              type="button"
              onClick={() => playPolarityTest('out-of-phase')}
              className={`rounded-2xl border p-5 text-left transition cursor-pointer ${
                isPlaying && phaseMode === 'out-of-phase'
                  ? 'border-amber-400 bg-amber-500/15'
                  : 'border-white/10 bg-white/[0.03] hover:border-amber-400/50'
              }`}
            >
              <div className="text-xs font-mono uppercase text-amber-300 font-bold mb-1">Inverted 180 deg (+/-)</div>
              <div className="text-lg font-black text-white mb-1">Play Out-of-Phase Test</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Simulates reversed speaker wires. Audio sounds hollow, unfocused, and thin. If In-Phase sounds like this, swap red/black wires on one speaker.
              </p>
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: FREQUENCY GENERATOR & BASS SWEEP */}
      {tab === 'frequency' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-mono uppercase text-emerald-300 font-bold">Precision Tone Generator</div>
                <div className="text-3xl font-black text-white font-mono">{freq.toLocaleString()} Hz</div>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['sine', 'triangle', 'sawtooth', 'square'] as WaveShape[]).map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => startTone(freq, w)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize border transition cursor-pointer ${
                      waveShape === w
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                        : 'border-white/10 bg-white/[0.03] text-slate-300'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <input
              type="range"
              min={20}
              max={20000}
              value={freq}
              onChange={(e) => {
                const nextHz = Number(e.target.value);
                startTone(nextHz, waveShape);
              }}
              aria-label="Frequency in Hertz"
              className="w-full accent-emerald-400 cursor-pointer"
            />

            <div className="flex flex-wrap gap-2">
              {FREQ_PRESETS.map((p) => (
                <button
                  key={p.hz}
                  type="button"
                  onClick={() => startTone(p.hz, waveShape)}
                  className={`rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                    freq === p.hz && isPlaying
                      ? 'border-emerald-400 bg-emerald-500/20 text-white'
                      : 'border-white/10 bg-white/[0.03] hover:border-white/25 text-slate-200'
                  }`}
                >
                  <div className="text-xs font-mono font-bold text-emerald-300">{p.label}</div>
                  <div className="text-[11px] text-slate-400">{p.tag}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => startSweep(20, 250, 10)}
              className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                sweepActive ? 'border-emerald-400 bg-emerald-500/15' : 'border-white/10 bg-white/[0.03] hover:border-emerald-400/50'
              }`}
            >
              <div className="text-xs font-mono uppercase text-emerald-300 font-bold mb-1">10s Subwoofer Sweep</div>
              <div className="text-base font-black text-white">Bass &amp; Rattle Sweep (20 Hz - 250 Hz)</div>
              <div className="text-xs text-slate-400 mt-0.5">Finds loose screws, buzzing desk items, and sub roll-off.</div>
            </button>

            <button
              type="button"
              onClick={() => startSweep(20, 20000, 15)}
              className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-sky-400/50 p-4 text-left transition cursor-pointer"
            >
              <div className="text-xs font-mono uppercase text-sky-300 font-bold mb-1">15s Full Range Sweep</div>
              <div className="text-base font-black text-white">Full Spectrum (20 Hz - 20,000 Hz)</div>
              <div className="text-xs text-slate-400 mt-0.5">Checks woofer, crossover transition, and tweeter extension.</div>
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: NOISE & DIAGNOSTIC CHECKLIST */}
      {tab === 'diagnostic' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'pink', title: 'Pink Noise', desc: 'Equal energy per octave. Best for speaker matching and volume calibration.' },
              { id: 'white', title: 'White Noise', desc: 'Equal energy per Hz. Bright hiss ideal for checking tweeter clarity.' },
              { id: 'brown', title: 'Brown Noise', desc: 'Deep waterfall rumble. Tests low-end smoothness without harsh treble.' },
            ].map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => playNoise(n.id as NoiseKind)}
                className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                  activeNoise === n.id
                    ? 'border-emerald-400 bg-emerald-500/15'
                    : 'border-white/10 bg-white/[0.03] hover:border-emerald-400/50'
                }`}
              >
                <div className="text-sm font-black text-white mb-1">{n.title}</div>
                <p className="text-xs text-slate-400 leading-relaxed">{n.desc}</p>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  4-Point Speaker Health Scorecard ({passCount}/4 Passed{failCount > 0 ? `, ${failCount} Issue` : ''})
                </h3>
                <p className="text-xs text-slate-400">Mark each test result to generate a copyable diagnostic summary.</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={copyReport}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25 cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy Report'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setChecks({ leftClear: 'pending', rightClear: 'pending', phaseCenter: 'pending', noBassRattle: 'pending' })
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { key: 'leftClear', label: '1. Left Speaker Crisp & Clear' },
                { key: 'rightClear', label: '2. Right Speaker Crisp & Clear' },
                { key: 'phaseCenter', label: '3. In-Phase Test Locked in Center' },
                { key: 'noBassRattle', label: '4. 80-100 Hz Clean (No Buzz/Rattle)' },
              ].map((item) => {
                const val = checks[item.key as keyof typeof checks];
                return (
                  <div key={item.key} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#07090f] px-3.5 py-2.5">
                    <span className="text-xs font-medium text-slate-200">{item.label}</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setChecks((p) => ({ ...p, [item.key]: 'pass' }))}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                          val === 'pass' ? 'bg-emerald-500 text-slate-950' : 'bg-white/5 text-slate-400 hover:text-white'
                        }`}
                      >
                        Pass
                      </button>
                      <button
                        type="button"
                        onClick={() => setChecks((p) => ({ ...p, [item.key]: 'fail' }))}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                          val === 'fail' ? 'bg-rose-500 text-white' : 'bg-white/5 text-slate-400 hover:text-white'
                        }`}
                      >
                        Issue
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
