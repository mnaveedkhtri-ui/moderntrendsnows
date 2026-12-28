'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Copy,
  Check,
  Plus,
  Trash2,
  Download,
  BookMarked,
  FileCode2,
  Globe,
  BookOpen,
  FileText,
  Video,
  RotateCcw,
} from 'lucide-react';

type StyleKey = 'ieee' | 'ama' | 'chicago' | 'apa' | 'mla';
type SourceType = 'website' | 'journal' | 'book' | 'video';

interface SourceInput {
  id: string;
  style: StyleKey;
  type: SourceType;
  authorFirst: string;
  authorLast: string;
  title: string;
  container: string; // website name / journal name / publisher / channel
  year: string;
  monthDay: string;
  volume: string;
  issue: string;
  pages: string;
  doiOrUrl: string;
  accessDate: string;
}

interface SavedCitation {
  id: string;
  style: StyleKey;
  type: SourceType;
  text: string;
  inText: string;
  bibtex: string;
}

const STYLES: { id: StyleKey; label: string; sub: string }[] = [
  { id: 'ieee', label: 'IEEE', sub: 'Engineering & CS' },
  { id: 'ama', label: 'AMA 11th', sub: 'Medical & Health' },
  { id: 'chicago', label: 'Chicago 17th', sub: 'Notes & Bib' },
  { id: 'apa', label: 'APA 7th', sub: 'Social Sciences' },
  { id: 'mla', label: 'MLA 9th', sub: 'Humanities' },
];

const SOURCE_TYPES: { id: SourceType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'website', label: 'Website', icon: Globe },
  { id: 'journal', label: 'Journal Article', icon: FileText },
  { id: 'book', label: 'Book', icon: BookOpen },
  { id: 'video', label: 'Video / YouTube', icon: Video },
];

function clean(s: string): string {
  return s.trim().replace(/\s+/g, ' ');
}

function initialOf(first: string): string {
  const f = clean(first);
  if (!f) return '';
  return f
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + '.')
    .join(' ');
}

function amaInitial(first: string): string {
  const f = clean(first);
  if (!f) return '';
  return f
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0].toUpperCase())
    .join('');
}

function formatCitation(src: SourceInput, refNumber = 1): { text: string; inText: string; bibtex: string } {
  const first = clean(src.authorFirst);
  const last = clean(src.authorLast);
  const title = clean(src.title) || 'Untitled Source';
  const container = clean(src.container);
  const year = clean(src.year) || '2026';
  const monthDay = clean(src.monthDay);
  const vol = clean(src.volume);
  const iss = clean(src.issue);
  const pages = clean(src.pages);
  const url = clean(src.doiOrUrl);
  const access = clean(src.accessDate) || 'Dec. 28, 2026';

  const hasAuthor = Boolean(last || first);
  const fullName = last && first ? `${first} ${last}` : last || first;
  const lastFirst = last && first ? `${last}, ${first}` : last || first;
  const lastInitial = last && first ? `${last}, ${initialOf(first)}` : last || first;
  const ieeeAuthor = hasAuthor ? `${initialOf(first)} ${last}`.trim() : '';
  const amaAuthor = hasAuthor ? `${last} ${amaInitial(first)}`.trim() : '';

  let text = '';
  let inText = '';

  if (src.style === 'ieee') {
    inText = `[${refNumber}]`;
    const prefix = ieeeAuthor ? `[${refNumber}] ${ieeeAuthor}, ` : `[${refNumber}] `;
    if (src.type === 'website') {
      text = `${prefix}"${title}," ${container ? `${container}. ` : ''}${monthDay ? `${monthDay}, ` : ''}${year}. [Online].${url ? ` Available: ${url}.` : ''} [Accessed: ${access}].`;
    } else if (src.type === 'journal') {
      text = `${prefix}"${title}," ${container || 'Journal'},${vol ? ` vol. ${vol},` : ''}${iss ? ` no. ${iss},` : ''}${pages ? ` pp. ${pages},` : ''} ${monthDay ? `${monthDay} ` : ''}${year}.${url ? ` doi/url: ${url}` : ''}`;
    } else if (src.type === 'book') {
      text = `${prefix}${title}. ${container || 'Publisher'}, ${year}.${pages ? ` pp. ${pages}.` : ''}`;
    } else {
      text = `${prefix}"${title}," ${container || 'YouTube'}, ${monthDay ? `${monthDay}, ` : ''}${year}. [Video].${url ? ` Available: ${url}.` : ''} [Accessed: ${access}].`;
    }
  } else if (src.style === 'ama') {
    inText = `^${refNumber}`;
    const prefix = amaAuthor ? `${refNumber}. ${amaAuthor}. ` : `${refNumber}. `;
    if (src.type === 'website') {
      text = `${prefix}${title}. ${container ? `${container}. ` : ''}${monthDay ? `Published ${monthDay}, ` : ''}${year}. Accessed ${access}.${url ? ` ${url}` : ''}`;
    } else if (src.type === 'journal') {
      const volPart = vol ? `${year};${vol}` : year;
      const issPart = iss ? `(${iss})` : '';
      const pgPart = pages ? `:${pages}` : '';
      text = `${prefix}${title}. ${container || 'Journal'}. ${volPart}${issPart}${pgPart}.${url ? ` ${url}` : ''}`;
    } else if (src.type === 'book') {
      text = `${prefix}${title}. ${container || 'Publisher'}; ${year}.`;
    } else {
      text = `${prefix}${title} [video]. ${container || 'YouTube'}; ${year}. Accessed ${access}.${url ? ` ${url}` : ''}`;
    }
  } else if (src.style === 'chicago') {
    inText = `(${last || container || title.slice(0, 12)} ${year}${pages ? `, ${pages}` : ''})`;
    const prefix = lastFirst ? `${lastFirst}. ` : '';
    if (src.type === 'website') {
      text = `${prefix}"${title}." ${container || 'Website'}. ${monthDay ? `${monthDay}, ` : ''}${year}. Accessed ${access}.${url ? ` ${url}.` : ''}`;
    } else if (src.type === 'journal') {
      text = `${prefix}"${title}." ${container || 'Journal'}${vol ? ` ${vol}` : ''}${iss ? `, no. ${iss}` : ''} (${year})${pages ? `: ${pages}` : ''}.${url ? ` ${url}.` : ''}`;
    } else if (src.type === 'book') {
      text = `${prefix}${title}. ${container || 'Publisher'}, ${year}.`;
    } else {
      text = `${prefix}"${title}." ${container || 'YouTube'} video.${monthDay ? ` ${monthDay},` : ''} ${year}.${url ? ` ${url}.` : ''}`;
    }
  } else if (src.style === 'apa') {
    inText = `(${last || container || 'Source'}, ${year}${pages ? `, p. ${pages}` : ''})`;
    const prefix = lastInitial ? `${lastInitial} ` : '';
    if (src.type === 'website') {
      text = `${prefix}(${year}${monthDay ? `, ${monthDay}` : ''}). ${title}. ${container ? `${container}. ` : ''}${url || ''}`.trim();
    } else if (src.type === 'journal') {
      text = `${prefix}(${year}). ${title}. ${container || 'Journal'}${vol ? `, ${vol}` : ''}${iss ? `(${iss})` : ''}${pages ? `, ${pages}` : ''}.${url ? ` ${url}` : ''}`;
    } else if (src.type === 'book') {
      text = `${prefix}(${year}). ${title}. ${container || 'Publisher'}.`;
    } else {
      text = `${prefix}(${year}${monthDay ? `, ${monthDay}` : ''}). ${title} [Video]. ${container || 'YouTube'}.${url ? ` ${url}` : ''}`;
    }
  } else {
    // MLA 9th
    inText = `(${last || title.split(' ')[0]}${pages ? ` ${pages}` : ''})`;
    const prefix = lastFirst ? `${lastFirst}. ` : '';
    if (src.type === 'website') {
      text = `${prefix}"${title}." ${container ? `${container}, ` : ''}${monthDay ? `${monthDay} ` : ''}${year}.${url ? ` ${url}.` : ''} Accessed ${access}.`;
    } else if (src.type === 'journal') {
      text = `${prefix}"${title}." ${container || 'Journal'}${vol ? `, vol. ${vol}` : ''}${iss ? `, no. ${iss}` : ''}, ${year}${pages ? `, pp. ${pages}` : ''}.${url ? ` ${url}.` : ''}`;
    } else if (src.type === 'book') {
      text = `${prefix}${title}. ${container || 'Publisher'}, ${year}.`;
    } else {
      text = `${prefix}"${title}." ${container || 'YouTube'}, ${monthDay ? `${monthDay} ` : ''}${year}.${url ? ` ${url}.` : ''}`;
    }
  }

  const citeKey = `${(last || 'ref').toLowerCase().replace(/[^a-z0-9]/g, '')}${year}`;
  const bibType = src.type === 'journal' ? 'article' : src.type === 'book' ? 'book' : 'misc';
  const bibtex = `@${bibType}{${citeKey},
  author = {${fullName || container || 'Unknown'}},
  title = {${title}},
  ${src.type === 'journal' ? 'journal' : src.type === 'book' ? 'publisher' : 'howpublished'} = {${container || 'Online'}},
  year = {${year}}${vol ? `,\n  volume = {${vol}}` : ''}${iss ? `,\n  number = {${iss}}` : ''}${pages ? `,\n  pages = {${pages}}` : ''}${url ? `,\n  url = {${url}}` : ''}
}`;

  return { text: text.replace(/\s+\./g, '.').trim(), inText, bibtex };
}

const DEFAULT_FORM: SourceInput = {
  id: 'draft',
  style: 'ieee',
  type: 'website',
  authorFirst: 'Muhammad Naveed',
  authorLast: 'Khatri',
  title: '2026 Ergonomic Desk Standards & Viewing Distance Guide',
  container: 'Modern Trends Now',
  year: '2026',
  monthDay: 'Dec. 28',
  volume: '',
  issue: '',
  pages: '',
  doiOrUrl: 'https://www.moderntrendsnow.store/research/2026-ergonomic-desk-standards',
  accessDate: 'Dec. 28, 2026',
};

export default function CitationGeneratorWidget() {
  const [form, setForm] = useState<SourceInput>(DEFAULT_FORM);
  const [savedList, setSavedList] = useState<SavedCitation[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('mtn_saved_citations_v1');
      if (raw) setSavedList(JSON.parse(raw));
    } catch {
      // ignore storage errors
    }
  }, []);

  const persist = (next: SavedCitation[]) => {
    setSavedList(next);
    try {
      localStorage.setItem('mtn_saved_citations_v1', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const livePreview = useMemo(
    () => formatCitation(form, savedList.length + 1),
    [form, savedList.length]
  );

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((c) => (c === key ? null : c)), 1600);
    } catch {
      // ignore
    }
  };

  const addToList = () => {
    const entry: SavedCitation = {
      id: `${Date.now()}`,
      style: form.style,
      type: form.type,
      text: livePreview.text,
      inText: livePreview.inText,
      bibtex: livePreview.bibtex,
    };
    persist([...savedList, entry]);
  };

  const downloadFile = (filename: string, content: string, mime = 'text/plain;charset=utf-8') => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const setField = (k: keyof SourceInput, v: string) => setForm((prev) => ({ ...prev, [k]: v }));

  return (
    <div className="space-y-6">
      {/* Style Selector */}
      <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-4 space-y-3">
        <div className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
          1. Choose Citation Style
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {STYLES.map((s) => {
            const active = form.style === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setField('style', s.id)}
                className={`rounded-xl border px-3 py-2.5 text-left transition ${
                  active
                    ? 'border-emerald-400 bg-emerald-500/15 text-white'
                    : 'border-white/10 bg-[#06080f] text-slate-300 hover:border-white/25'
                }`}
              >
                <div className={`text-sm font-black ${active ? 'text-emerald-300' : 'text-white'}`}>{s.label}</div>
                <div className="text-[10px] font-mono text-slate-400">{s.sub}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form + Live Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Source Form */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
              2. Source Details
            </span>
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...DEFAULT_FORM,
                  style: form.style,
                  type: form.type,
                  authorFirst: '',
                  authorLast: '',
                  title: '',
                  container: '',
                  volume: '',
                  issue: '',
                  pages: '',
                  doiOrUrl: '',
                })
              }
              className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-white transition"
            >
              <RotateCcw className="h-3 w-3" />
              Clear Fields
            </button>
          </div>

          {/* Source Type Pills */}
          <div className="flex flex-wrap gap-2">
            {SOURCE_TYPES.map((t) => {
              const Icon = t.icon;
              const active = form.type === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setField('type', t.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-amber-400 bg-amber-400/15 text-amber-200'
                      : 'border-white/10 bg-[#06080f] text-slate-300 hover:border-white/25'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">Author First Name</label>
              <input
                type="text"
                value={form.authorFirst}
                onChange={(e) => setField('authorFirst', e.target.value)}
                placeholder="Jane"
                className="w-full rounded-lg border border-white/15 bg-[#06080f] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">Author Last Name</label>
              <input
                type="text"
                value={form.authorLast}
                onChange={(e) => setField('authorLast', e.target.value)}
                placeholder="Doe"
                className="w-full rounded-lg border border-white/15 bg-[#06080f] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono text-slate-400 mb-1">Title (Article, Book, Page, or Video)</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setField('title', e.target.value)}
              placeholder="Enter exact title..."
              className="w-full rounded-lg border border-white/15 bg-[#06080f] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">
                {form.type === 'journal' ? 'Journal Name' : form.type === 'book' ? 'Publisher' : form.type === 'video' ? 'Channel / Platform' : 'Website Name'}
              </label>
              <input
                type="text"
                value={form.container}
                onChange={(e) => setField('container', e.target.value)}
                placeholder={form.type === 'journal' ? 'Nature' : form.type === 'book' ? 'MIT Press' : 'Modern Trends Now'}
                className="w-full rounded-lg border border-white/15 bg-[#06080f] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-mono text-slate-400 mb-1">Year</label>
                <input
                  type="text"
                  value={form.year}
                  onChange={(e) => setField('year', e.target.value)}
                  placeholder="2026"
                  className="w-full rounded-lg border border-white/15 bg-[#06080f] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-slate-400 mb-1">Month/Day</label>
                <input
                  type="text"
                  value={form.monthDay}
                  onChange={(e) => setField('monthDay', e.target.value)}
                  placeholder="Dec. 28"
                  className="w-full rounded-lg border border-white/15 bg-[#06080f] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {form.type === 'journal' && (
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[11px] font-mono text-slate-400 mb-1">Volume</label>
                <input
                  type="text"
                  value={form.volume}
                  onChange={(e) => setField('volume', e.target.value)}
                  placeholder="14"
                  className="w-full rounded-lg border border-white/15 bg-[#06080f] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-slate-400 mb-1">Issue</label>
                <input
                  type="text"
                  value={form.issue}
                  onChange={(e) => setField('issue', e.target.value)}
                  placeholder="2"
                  className="w-full rounded-lg border border-white/15 bg-[#06080f] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-slate-400 mb-1">Pages</label>
                <input
                  type="text"
                  value={form.pages}
                  onChange={(e) => setField('pages', e.target.value)}
                  placeholder="12-19"
                  className="w-full rounded-lg border border-white/15 bg-[#06080f] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">URL or DOI</label>
              <input
                type="text"
                value={form.doiOrUrl}
                onChange={(e) => setField('doiOrUrl', e.target.value)}
                placeholder="https://..."
                className="w-full rounded-lg border border-white/15 bg-[#06080f] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">Date Accessed</label>
              <input
                type="text"
                value={form.accessDate}
                onChange={(e) => setField('accessDate', e.target.value)}
                placeholder="Dec. 28, 2026"
                className="w-full rounded-lg border border-white/15 bg-[#06080f] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Live Formatted Output */}
        <div className="lg:col-span-5 rounded-2xl border border-emerald-400/30 bg-[#0b0e17] p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
                Live {STYLES.find((s) => s.id === form.style)?.label} Citation
              </span>
              <span className="text-[11px] font-mono text-amber-300">
                In-Text: <strong>{livePreview.inText}</strong>
              </span>
            </div>

            <div className="rounded-xl bg-[#06080f] border border-white/10 p-4 text-sm leading-relaxed text-white break-words">
              {livePreview.text}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => copyText('main', livePreview.text)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-4 py-2 text-xs transition"
              >
                {copiedKey === 'main' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedKey === 'main' ? 'Copied!' : 'Copy Citation'}
              </button>
              <button
                type="button"
                onClick={() => copyText('intext', livePreview.inText)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold px-3 py-2 text-xs transition"
              >
                {copiedKey === 'intext' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                Copy In-Text
              </button>
              <button
                type="button"
                onClick={addToList}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-3.5 py-2 text-xs transition"
              >
                <Plus className="h-3.5 w-3.5" />
                Save to List
              </button>
            </div>
          </div>

          {/* BibTeX preview */}
          <div className="pt-3 border-t border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                <FileCode2 className="h-3.5 w-3.5" />
                BibTeX Export
              </span>
              <button
                type="button"
                onClick={() => copyText('bib', livePreview.bibtex)}
                className="text-[11px] font-mono text-sky-300 hover:text-sky-200 transition"
              >
                {copiedKey === 'bib' ? 'Copied BibTeX!' : 'Copy .bib'}
              </button>
            </div>
            <pre className="rounded-lg bg-[#06080f] border border-white/5 p-2.5 text-[11px] font-mono text-slate-300 overflow-x-auto">
              {livePreview.bibtex}
            </pre>
          </div>
        </div>
      </div>

      {/* Saved Bibliography List */}
      <div className="rounded-2xl border border-white/10 bg-[#0b0e17] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookMarked className="h-4 w-4 text-emerald-300" />
            <h3 className="font-bold text-white text-sm">
              Saved Bibliography List ({savedList.length})
            </h3>
          </div>

          {savedList.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  copyText(
                    'all',
                    savedList.map((item) => item.text).join('\n\n')
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-emerald-500 hover:text-slate-950 text-white px-3 py-1.5 text-xs font-bold transition"
              >
                {copiedKey === 'all' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedKey === 'all' ? 'Copied All!' : 'Copy All'}
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadFile(
                    'references.txt',
                    savedList.map((item) => item.text).join('\n\n')
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 px-3 py-1.5 text-xs font-mono transition"
              >
                <Download className="h-3.5 w-3.5" />
                Export .txt
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadFile(
                    'references.bib',
                    savedList.map((item) => item.bibtex).join('\n\n')
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-500/10 hover:bg-sky-500/20 text-sky-200 px-3 py-1.5 text-xs font-mono transition"
              >
                <Download className="h-3.5 w-3.5" />
                Export .bib
              </button>
              <button
                type="button"
                onClick={() => persist([])}
                className="inline-flex items-center gap-1 rounded-lg border border-rose-400/30 bg-rose-500/10 text-rose-300 px-3 py-1.5 text-xs font-mono hover:bg-rose-500/20 transition"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </button>
            </div>
          )}
        </div>

        {savedList.length === 0 ? (
          <p className="text-xs text-slate-400">
            Click &ldquo;Save to List&rdquo; above to build a full reference list in your browser (saved automatically via localStorage, zero login required).
          </p>
        ) : (
          <ul className="space-y-2.5">
            {savedList.map((item) => (
              <li
                key={item.id}
                className="flex items-start justify-between gap-3 rounded-xl bg-[#06080f] border border-white/5 p-3.5"
              >
                <div className="space-y-1 min-w-0">
                  <span className="inline-block text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
                    {item.style} • {item.type}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed break-words">{item.text}</p>
                </div>
                <button
                  type="button"
                  onClick={() => persist(savedList.filter((s) => s.id !== item.id))}
                  aria-label="Delete citation"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 transition shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
