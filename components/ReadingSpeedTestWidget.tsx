'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Play, Pause, RotateCcw, CheckCircle2, Gauge, Zap, FileText } from 'lucide-react';

interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
}

interface Passage {
  id: string;
  label: string;
  level: string;
  text: string;
  quiz: QuizQuestion[];
}

const PASSAGES: Passage[] = [
  {
    id: 'productivity',
    label: 'Focus & Deep Work',
    level: 'Everyday (Easy)',
    text: 'Modern work environments constantly pull human attention across notifications, open browser tabs, and rapid chat threads. Research on cognitive switching suggests that even a brief glance at an incoming message can leave a lingering mental residue that reduces accuracy on the next task for several minutes. To protect clarity, many high-output writers and engineers now group shallow communication into two fixed blocks each day while leaving long mornings completely uninterrupted. During a deep session, they silence desktop badges, place phones across the room, and work from a single clear checklist. Over just a few weeks, this simple structural habit often lowers mental fatigue, shortens meeting times, and produces far stronger work without extending evening hours.',
    quiz: [
      {
        q: 'What happens after a brief glance at an incoming message?',
        options: [
          'Focus instantly doubles',
          'Mental residue reduces accuracy for several minutes',
          'Reading speed permanently drops by half',
        ],
        correct: 1,
      },
      {
        q: 'How many fixed blocks per day do many writers use for shallow communication?',
        options: ['Two', 'Five', 'One per hour'],
        correct: 0,
      },
      {
        q: 'Where do focused workers place their phones during a deep session?',
        options: ['Under their keyboard', 'Face up on the monitor stand', 'Across the room'],
        correct: 2,
      },
    ],
  },
  {
    id: 'tech',
    label: 'Display Refresh & Eye Comfort',
    level: 'Technology (Medium)',
    text: 'Choosing a desktop monitor involves far more than chasing the highest resolution badge on a box. Pixel density measures how sharply text renders per inch of physical glass, which directly controls how hard your eyes work during eight-hour reading sessions. A twenty-seven inch QHD screen strikes a practical balance between crisp typography and comfortable scaling without forcing constant zooming. Beyond sharpness, ambient room lighting plays an equally vital role. Working in a pitch-black room beside a bright display exaggerates contrast glare, whereas placing a soft asymmetric light bar above the frame illuminates the keyboard without bouncing reflections off the matte panel. Combining balanced luminance, neutral color temperature, and an arm-length viewing distance helps reduce evening eye strain noticeably.',
    quiz: [
      {
        q: 'What does pixel density control for long reading sessions?',
        options: [
          'How loudly built-in speakers play',
          'How sharply text renders and how hard eyes work',
          'How fast Wi-Fi downloads pages',
        ],
        correct: 1,
      },
      {
        q: 'Why is working in a pitch-black room with a bright display tiring?',
        options: ['It exaggerates contrast glare', 'It reduces monitor refresh rate', 'It disables scaling'],
        correct: 0,
      },
      {
        q: 'What is the recommended viewing distance mentioned in the passage?',
        options: ['Six inches', 'Arm-length', 'Ten feet'],
        correct: 1,
      },
    ],
  },
  {
    id: 'science',
    label: 'Habit Loops & Skill Memory',
    level: 'Non-Fiction (Standard)',
    text: 'Building a reliable reading speed habit rarely depends on forcing your eyes to race blindly across paragraphs. Skilled readers actually combine two quieter advantages: stronger vocabulary recognition and fewer backward regressions. When a sentence contains unfamiliar phrasing, the brain pauses to re-read earlier words, slashing effective words per minute in half. Practicing daily for just fifteen minutes with slightly challenging non-fiction trains visual span so the eyes capture short clusters of three or four words at once rather than decoding each letter individually. Over two months of steady effort, comprehension stays high even as pace climbs smoothly past three hundred words per minute. Consistency beats intensity every single time.',
    quiz: [
      {
        q: 'What are the two quieter advantages of skilled readers?',
        options: [
          'Loud reading and large fonts',
          'Stronger vocabulary recognition and fewer backward regressions',
          'Skipping every other page and using red ink',
        ],
        correct: 1,
      },
      {
        q: 'How long is the recommended daily reading practice?',
        options: ['15 minutes', '2 hours', '5 seconds'],
        correct: 0,
      },
      {
        q: 'How many words do trained eyes capture in a cluster at once?',
        options: ['One letter', 'Three or four words', 'Two full pages'],
        correct: 1,
      },
    ],
  },
];

function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

function getTier(wpm: number): { label: string; color: string; desc: string } {
  if (wpm < 160) return { label: 'Careful / Steady', color: 'text-sky-300', desc: 'Great for dense textbooks, legal text, and memorizing details.' };
  if (wpm < 250) return { label: 'Average Adult', color: 'text-emerald-300', desc: 'Right inside the global adult reading range (200 to 250 WPM).' };
  if (wpm < 350) return { label: 'Fast Reader', color: 'text-amber-300', desc: 'Faster than most adults with strong daily efficiency.' };
  if (wpm < 500) return { label: 'Speed Reader', color: 'text-purple-300', desc: 'Excellent pacing. Check comprehension score to confirm retention.' };
  return { label: 'Elite / Skimmer', color: 'text-pink-300', desc: 'Top-tier pace! Verify quiz accuracy above 66% to rule out skimming.' };
}

export default function ReadingSpeedTestWidget() {
  const [tab, setTab] = useState<'test' | 'rsvp'>('test');
  const [passageId, setPassageId] = useState<string>('productivity');
  const [customMode, setCustomMode] = useState(false);
  const [customText, setCustomText] = useState('');

  // Test flow
  const [phase, setPhase] = useState<'idle' | 'reading' | 'quiz' | 'result'>('idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const startRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  // RSVP trainer state
  const [rsvpWpm, setRsvpWpm] = useState(320);
  const [rsvpRunning, setRsvpRunning] = useState(false);
  const [rsvpIndex, setRsvpIndex] = useState(0);

  const selectedPassage = useMemo(
    () => PASSAGES.find((p) => p.id === passageId) || PASSAGES[0],
    [passageId]
  );

  const activeText = customMode ? customText : selectedPassage.text;
  const words = useMemo(() => activeText.trim().split(/\s+/).filter(Boolean), [activeText]);
  const wordCount = words.length;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!rsvpRunning || tab !== 'rsvp' || words.length === 0) return;
    const intervalMs = Math.max(60, Math.round(60000 / rsvpWpm));
    const id = setInterval(() => {
      setRsvpIndex((idx) => {
        if (idx + 1 >= words.length) {
          setRsvpRunning(false);
          return idx;
        }
        return idx + 1;
      });
    }, intervalMs);
    return () => clearInterval(id);
  }, [rsvpRunning, rsvpWpm, words.length, tab]);

  const startTest = () => {
    if (wordCount < 10) return;
    setAnswers({});
    setElapsedMs(0);
    setPhase('reading');
    startRef.current = performance.now();
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (startRef.current !== null) {
        setElapsedMs(performance.now() - startRef.current);
      }
    }, 100);
  };

  const finishReading = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (startRef.current !== null) {
      setElapsedMs(Math.max(1000, performance.now() - startRef.current));
    }
    if (customMode) {
      setPhase('result');
    } else {
      setPhase('quiz');
    }
  };

  const resetTest = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    startRef.current = null;
    setElapsedMs(0);
    setAnswers({});
    setPhase('idle');
  };

  const rawWpm = elapsedMs > 0 ? Math.round((wordCount / (elapsedMs / 60000))) : 0;
  const correctCount = customMode
    ? selectedPassage.quiz.length
    : selectedPassage.quiz.filter((q, idx) => answers[idx] === q.correct).length;
  const comprehensionPct = customMode
    ? 100
    : Math.round((correctCount / selectedPassage.quiz.length) * 100);
  const effectiveWpm = customMode ? rawWpm : Math.round((rawWpm * comprehensionPct) / 100);
  const tier = getTier(effectiveWpm || rawWpm);
  const booksPerYear = Math.max(1, Math.round(((effectiveWpm || rawWpm) * 20 * 365) / 70000));

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0b0e17] p-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setTab('test');
              setRsvpRunning(false);
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
              tab === 'test'
                ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            <Gauge className="h-4 w-4" />
            Reading Speed Test
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('rsvp');
              resetTest();
              setRsvpIndex(0);
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
              tab === 'rsvp'
                ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            <Zap className="h-4 w-4" />
            RSVP Speed-Reader Trainer
          </button>
        </div>

        <span className="text-[11px] font-mono text-slate-400 px-2">
          {wordCount} words selected • 100% browser-side
        </span>
      </div>

      {/* Passage Selector */}
      {phase === 'idle' && (
        <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-4">
          <div className="flex flex-wrap gap-2">
            {PASSAGES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setCustomMode(false);
                  setPassageId(p.id);
                  setRsvpIndex(0);
                  setRsvpRunning(false);
                }}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  !customMode && passageId === p.id
                    ? 'border-emerald-400 bg-emerald-500/15 text-emerald-200'
                    : 'border-white/10 bg-[#06080f] text-slate-300 hover:border-white/25'
                }`}
              >
                <span className="block font-bold">{p.label}</span>
                <span className="text-[10px] font-mono text-slate-400">
                  {p.level} • {countWords(p.text)}w
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setCustomMode(true);
                setRsvpIndex(0);
                setRsvpRunning(false);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                customMode
                  ? 'border-amber-400 bg-amber-400/15 text-amber-200'
                  : 'border-white/10 bg-[#06080f] text-slate-300 hover:border-white/25'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Paste Your Own Text
            </button>
          </div>

          {customMode && (
            <textarea
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              rows={4}
              placeholder="Paste any article, essay, or book excerpt (at least 10 words)..."
              className="w-full rounded-xl border border-white/15 bg-[#06080f] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          )}
        </div>
      )}

      {tab === 'test' ? (
        <div className="rounded-3xl border border-white/10 bg-[#0b0e17] p-6 sm:p-8 space-y-6">
          {phase === 'idle' && (
            <div className="text-center py-6 space-y-4">
              <BookOpen className="h-10 w-10 text-emerald-300 mx-auto" />
              <h2 className="text-xl sm:text-2xl font-black text-white">
                Ready to Measure Your Real Reading Speed?
              </h2>
              <p className="text-sm text-slate-400 max-w-xl mx-auto">
                Click Start Reading, read at your normal comfortable pace, then click Done Reading. {customMode ? 'Your exact WPM is calculated immediately.' : 'A quick 3-question quiz computes your true Effective WPM.'}
              </p>
              <button
                type="button"
                disabled={wordCount < 10}
                onClick={startTest}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-black px-7 py-3 text-sm shadow-lg shadow-emerald-500/20 transition"
              >
                <Play className="h-4 w-4" />
                Start Reading Test
              </button>
            </div>
          )}

          {phase === 'reading' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
                  Timer Running
                </span>
                <span className="font-mono text-lg font-black text-white">
                  {(elapsedMs / 1000).toFixed(1)}s
                </span>
              </div>

              <p className="text-base sm:text-lg leading-[1.9] text-slate-100 max-w-3xl mx-auto font-normal">
                {activeText}
              </p>

              <div className="flex justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={finishReading}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-7 py-3 text-sm transition"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Done Reading
                </button>
                <button
                  type="button"
                  onClick={resetTest}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 px-4 py-3 text-xs font-mono transition"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Cancel
                </button>
              </div>
            </div>
          )}

          {phase === 'quiz' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
                  Quick Comprehension Check (3 Questions)
                </div>
                <p className="text-sm text-slate-400">
                  Raw WPM: <strong className="text-white">{rawWpm} WPM</strong> ({(elapsedMs / 1000).toFixed(1)}s). Answer below to calculate your true Effective WPM.
                </p>
              </div>

              <div className="space-y-4">
                {selectedPassage.quiz.map((item, idx) => (
                  <div key={item.q} className="rounded-2xl border border-white/10 bg-[#06080f] p-4 space-y-3">
                    <div className="font-bold text-white text-sm">
                      {idx + 1}. {item.q}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {item.options.map((opt, optIdx) => {
                        const selected = answers[idx] === optIdx;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [idx]: optIdx }))}
                            className={`text-left rounded-xl border px-3 py-2 text-xs transition ${
                              selected
                                ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200 font-bold'
                                : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                disabled={Object.keys(answers).length < selectedPassage.quiz.length}
                onClick={() => setPhase('result')}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-black px-6 py-3 text-sm transition"
              >
                See My Real WPM Score
              </button>
            </div>
          )}

          {phase === 'result' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-5 text-center">
                  <div className="text-[11px] font-mono uppercase text-emerald-300">Effective WPM</div>
                  <div className="text-4xl font-black text-white mt-1">{effectiveWpm}</div>
                  <div className={`text-xs font-bold mt-1 ${tier.color}`}>{tier.label}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#06080f] p-5 text-center">
                  <div className="text-[11px] font-mono uppercase text-slate-400">Raw Reading Speed</div>
                  <div className="text-4xl font-black text-white mt-1">{rawWpm}</div>
                  <div className="text-xs text-slate-400 mt-1">{(elapsedMs / 1000).toFixed(1)}s for {wordCount} words</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#06080f] p-5 text-center">
                  <div className="text-[11px] font-mono uppercase text-slate-400">Comprehension</div>
                  <div className="text-4xl font-black text-amber-300 mt-1">{comprehensionPct}%</div>
                  <div className="text-xs text-slate-400 mt-1">
                    {customMode ? 'Custom text (no quiz)' : `${correctCount}/${selectedPassage.quiz.length} correct`}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#06080f] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-bold text-white text-sm">{tier.desc}</div>
                  <div className="text-xs text-slate-400">
                    Reading 20 min/day at <strong className="text-emerald-300">{effectiveWpm} WPM</strong> equals roughly <strong className="text-amber-300">{booksPerYear} full books per year</strong> (~70,000 words/book).
                  </div>
                </div>
                <button
                  type="button"
                  onClick={resetTest}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-emerald-500 hover:text-slate-950 text-white font-bold px-5 py-2.5 text-xs transition shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Try Another Passage
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* RSVP Speed-Reader Pacer */
        <div className="rounded-3xl border border-white/10 bg-[#0b0e17] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-lg font-black text-white">RSVP Speed-Reader Pacer</h2>
              <p className="text-xs text-slate-400">Flashes one word at a time to reduce backward eye jumps and train faster pacing.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-amber-300 font-bold">{rsvpWpm} WPM</span>
              <input
                type="range"
                min={180}
                max={700}
                step={20}
                value={rsvpWpm}
                onChange={(e) => setRsvpWpm(Number(e.target.value))}
                className="w-32 sm:w-40 accent-amber-400"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-amber-400/25 bg-[#06080f] h-44 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="text-4xl sm:text-6xl font-black text-white tracking-tight select-none">
              {words[rsvpIndex] || 'Ready'}
            </div>
            <div className="absolute bottom-3 left-4 right-4 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-amber-400 transition-all"
                style={{ width: `${words.length ? ((rsvpIndex + 1) / words.length) * 100 : 0}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              disabled={wordCount < 5}
              onClick={() => {
                if (rsvpIndex + 1 >= words.length) setRsvpIndex(0);
                setRsvpRunning((r) => !r);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-6 py-2.5 text-sm transition"
            >
              {rsvpRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {rsvpRunning ? 'Pause' : 'Start Pacer'}
            </button>
            <button
              type="button"
              onClick={() => {
                setRsvpRunning(false);
                setRsvpIndex(0);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 px-4 py-2.5 text-xs font-mono transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
