'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import QRCode from 'qrcode';
import {
  QrCode,
  Globe,
  MessageCircle,
  Wifi,
  Contact,
  FileText,
  Download,
  Copy,
  Check,
  Upload,
  Trash2,
  ShieldCheck,
} from 'lucide-react';

type QrTab = 'url' | 'whatsapp' | 'wifi' | 'vcard' | 'text';
type WifiEnc = 'WPA' | 'WEP' | 'nopass';
type ErrLevel = 'L' | 'M' | 'Q' | 'H';

const COLOR_PRESETS = [
  { label: 'Classic', fg: '#000000', bg: '#ffffff' },
  { label: 'Emerald', fg: '#065f46', bg: '#ecfdf5' },
  { label: 'Navy', fg: '#0f172a', bg: '#f8fafc' },
  { label: 'Amber', fg: '#92400e', bg: '#fffbeb' },
];

export default function QrCodeGeneratorWidget() {
  const [tab, setTab] = useState<QrTab>('url');

  // Data fields
  const [urlValue, setUrlValue] = useState<string>('https://www.moderntrendsnow.store');
  const [waPhone, setWaPhone] = useState<string>('15551234567');
  const [waMessage, setWaMessage] = useState<string>('Hi! I found your contact via QR code.');
  const [wifiSsid, setWifiSsid] = useState<string>('Studio-WiFi-5G');
  const [wifiPass, setWifiPass] = useState<string>('Welcome2026!');
  const [wifiEnc, setWifiEnc] = useState<WifiEnc>('WPA');
  const [wifiHidden, setWifiHidden] = useState<boolean>(false);
  const [vcName, setVcName] = useState<string>('Alex Morgan');
  const [vcPhone, setVcPhone] = useState<string>('+1 555 123 4567');
  const [vcEmail, setVcEmail] = useState<string>('hello@example.com');
  const [vcOrg, setVcOrg] = useState<string>('Modern Studio');
  const [vcSite, setVcSite] = useState<string>('https://www.moderntrendsnow.store');
  const [plainText, setPlainText] = useState<string>('Scan me! Permanent static QR code.');

  // Style options
  const [fgColor, setFgColor] = useState<string>('#000000');
  const [bgColor, setBgColor] = useState<string>('#ffffff');
  const [size, setSize] = useState<number>(512);
  const [errLevel, setErrLevel] = useState<ErrLevel>('M');
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);
  const [copiedPayload, setCopiedPayload] = useState<boolean>(false);
  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const [renderError, setRenderError] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const payload = useMemo(() => {
    if (tab === 'url') {
      return urlValue.trim() || 'https://www.moderntrendsnow.store';
    }
    if (tab === 'whatsapp') {
      const digits = waPhone.replace(/[^\d]/g, '');
      const base = `https://wa.me/${digits}`;
      return waMessage.trim() ? `${base}?text=${encodeURIComponent(waMessage.trim())}` : base;
    }
    if (tab === 'wifi') {
      const esc = (v: string) => v.replace(/([\\;,:"])/g, '\\$1');
      const passPart = wifiEnc === 'nopass' ? '' : `P:${esc(wifiPass)};`;
      return `WIFI:T:${wifiEnc};S:${esc(wifiSsid)};${passPart}H:${wifiHidden ? 'true' : 'false'};;`;
    }
    if (tab === 'vcard') {
      return [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${vcName.trim()}`,
        vcOrg.trim() ? `ORG:${vcOrg.trim()}` : '',
        vcPhone.trim() ? `TEL:${vcPhone.trim()}` : '',
        vcEmail.trim() ? `EMAIL:${vcEmail.trim()}` : '',
        vcSite.trim() ? `URL:${vcSite.trim()}` : '',
        'END:VCARD',
      ]
        .filter(Boolean)
        .join('\n');
    }
    return plainText || 'Static QR';
  }, [tab, urlValue, waPhone, waMessage, wifiSsid, wifiPass, wifiEnc, wifiHidden, vcName, vcOrg, vcPhone, vcEmail, vcSite, plainText]);

  const effectiveErrLevel: ErrLevel = logoDataUrl ? 'H' : errLevel;

  useEffect(() => {
    let cancelled = false;
    const draw = async () => {
      try {
        setRenderError(null);
        const canvas = canvasRef.current;
        if (!canvas) return;
        await QRCode.toCanvas(canvas, payload, {
          width: size,
          margin: 2,
          errorCorrectionLevel: effectiveErrLevel,
          color: {
            dark: fgColor,
            light: bgColor,
          },
        });

        // Overlay optional center logo
        if (logoDataUrl && !cancelled) {
          const ctx = canvas.getContext('2d');
          if (ctx) {
            const img = new Image();
            img.onload = () => {
              if (cancelled) return;
              const logoBox = Math.round(size * 0.22);
              const pad = Math.round(logoBox * 0.12);
              const x = Math.round((size - logoBox) / 2);
              const y = Math.round((size - logoBox) / 2);
              ctx.fillStyle = bgColor;
              ctx.beginPath();
              ctx.roundRect(x - pad, y - pad, logoBox + pad * 2, logoBox + pad * 2, 12);
              ctx.fill();
              ctx.drawImage(img, x, y, logoBox, logoBox);
            };
            img.src = logoDataUrl;
          }
        }

        const svgStr = await QRCode.toString(payload, {
          type: 'svg',
          width: size,
          margin: 2,
          errorCorrectionLevel: effectiveErrLevel,
          color: {
            dark: fgColor,
            light: bgColor,
          },
        });
        if (!cancelled) setSvgMarkup(svgStr);
      } catch (err) {
        if (!cancelled) {
          setRenderError(err instanceof Error ? err.message : 'Unable to generate QR code for this input.');
        }
      }
    };
    draw();
    return () => {
      cancelled = true;
    };
  }, [payload, size, fgColor, bgColor, effectiveErrLevel, logoDataUrl]);

  const downloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `static-qr-${tab}-${size}px.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const downloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `static-qr-${tab}.svg`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLogoDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const copyPayload = () => {
    navigator.clipboard?.writeText(payload);
    setCopiedPayload(true);
    setTimeout(() => setCopiedPayload(false), 1800);
  };

  return (
    <div className="rounded-3xl border border-emerald-400/25 bg-[#0b0e17] p-5 sm:p-8 shadow-2xl shadow-emerald-950/20 space-y-6">
      {/* Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          { id: 'url', label: 'URL / Site', icon: Globe },
          { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
          { id: 'wifi', label: 'WiFi Card', icon: Wifi },
          { id: 'vcard', label: 'Contact', icon: Contact },
          { id: 'text', label: 'Text / Social', icon: FileText },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as QrTab)}
              className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold border transition cursor-pointer ${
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

      {/* Main 2-Column Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Form Inputs & Styling */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-white/10 bg-[#07090f] p-5 space-y-4">
            {tab === 'url' && (
              <label className="block space-y-1.5">
                <span className="text-xs font-mono uppercase text-emerald-300 font-bold">
                  Website, Shopify, Facebook, or App URL
                </span>
                <input
                  type="url"
                  value={urlValue}
                  onChange={(e) => setUrlValue(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full rounded-xl border border-white/15 bg-[#0b0e17] px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
                <span className="text-[11px] text-slate-400 block">
                  Encoded directly inside the QR pattern. No redirect server, never expires.
                </span>
              </label>
            )}

            {tab === 'whatsapp' && (
              <div className="space-y-3">
                <label className="block space-y-1.5">
                  <span className="text-xs font-mono uppercase text-emerald-300 font-bold">
                    WhatsApp Phone Number (With Country Code)
                  </span>
                  <input
                    type="text"
                    value={waPhone}
                    onChange={(e) => setWaPhone(e.target.value)}
                    placeholder="15551234567 (no + or spaces)"
                    className="w-full rounded-xl border border-white/15 bg-[#0b0e17] px-4 py-3 text-sm font-mono text-white focus:outline-none focus:border-emerald-400"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-mono uppercase text-slate-300">
                    Pre-Filled Chat Message (Optional)
                  </span>
                  <textarea
                    rows={3}
                    value={waMessage}
                    onChange={(e) => setWaMessage(e.target.value)}
                    placeholder="Hi! I would like more info..."
                    className="w-full rounded-xl border border-white/15 bg-[#0b0e17] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400"
                  />
                </label>
              </div>
            )}

            {tab === 'wifi' && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-mono uppercase text-emerald-300 font-bold">Network Name (SSID)</span>
                    <input
                      type="text"
                      value={wifiSsid}
                      onChange={(e) => setWifiSsid(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0b0e17] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-mono uppercase text-slate-300">Security Type</span>
                    <select
                      value={wifiEnc}
                      onChange={(e) => setWifiEnc(e.target.value as WifiEnc)}
                      className="w-full rounded-xl border border-white/15 bg-[#0b0e17] px-3 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400"
                    >
                      <option value="WPA">WPA / WPA2 / WPA3</option>
                      <option value="WEP">WEP</option>
                      <option value="nopass">No Password (Open)</option>
                    </select>
                  </label>
                </div>
                {wifiEnc !== 'nopass' && (
                  <label className="block space-y-1.5">
                    <span className="text-xs font-mono uppercase text-slate-300">WiFi Password</span>
                    <input
                      type="text"
                      value={wifiPass}
                      onChange={(e) => setWifiPass(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0b0e17] px-4 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-emerald-400"
                    />
                  </label>
                )}
                <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wifiHidden}
                    onChange={(e) => setWifiHidden(e.target.checked)}
                    className="accent-emerald-400"
                  />
                  Hidden WiFi Network
                </label>
              </div>
            )}

            {tab === 'vcard' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="text-[11px] font-mono uppercase text-emerald-300">Full Name</span>
                  <input
                    type="text"
                    value={vcName}
                    onChange={(e) => setVcName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0b0e17] px-3 py-2 text-sm text-white"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[11px] font-mono uppercase text-slate-300">Company / Org</span>
                  <input
                    type="text"
                    value={vcOrg}
                    onChange={(e) => setVcOrg(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0b0e17] px-3 py-2 text-sm text-white"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[11px] font-mono uppercase text-slate-300">Phone</span>
                  <input
                    type="text"
                    value={vcPhone}
                    onChange={(e) => setVcPhone(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0b0e17] px-3 py-2 text-sm text-white"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[11px] font-mono uppercase text-slate-300">Email</span>
                  <input
                    type="email"
                    value={vcEmail}
                    onChange={(e) => setVcEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0b0e17] px-3 py-2 text-sm text-white"
                  />
                </label>
                <label className="sm:col-span-2 space-y-1">
                  <span className="text-[11px] font-mono uppercase text-slate-300">Website / LinkedIn / Social</span>
                  <input
                    type="url"
                    value={vcSite}
                    onChange={(e) => setVcSite(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0b0e17] px-3 py-2 text-sm text-white"
                  />
                </label>
              </div>
            )}

            {tab === 'text' && (
              <label className="block space-y-1.5">
                <span className="text-xs font-mono uppercase text-emerald-300 font-bold">
                  Plain Text, Note, or Any Link
                </span>
                <textarea
                  rows={4}
                  value={plainText}
                  onChange={(e) => setPlainText(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#0b0e17] px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
              </label>
            )}
          </div>

          {/* Colors, Resolution & Logo */}
          <div className="rounded-2xl border border-white/10 bg-[#07090f] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono uppercase text-slate-300 font-bold">Colors &amp; Logo Overlay</span>
              <div className="flex flex-wrap gap-1.5">
                {COLOR_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setFgColor(p.fg);
                      setBgColor(p.bg);
                    }}
                    className="px-2.5 py-1 rounded-lg border border-white/10 bg-white/[0.03] text-[11px] font-mono text-slate-200 hover:border-emerald-400/50 cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-end">
              <label className="space-y-1">
                <span className="text-[11px] font-mono text-slate-400">QR Color</span>
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="w-full h-10 rounded-lg border border-white/15 bg-[#0b0e17] cursor-pointer"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[11px] font-mono text-slate-400">Background</span>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-full h-10 rounded-lg border border-white/15 bg-[#0b0e17] cursor-pointer"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[11px] font-mono text-slate-400">PNG Size</span>
                <select
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="w-full h-10 rounded-lg border border-white/15 bg-[#0b0e17] px-2 text-xs font-mono text-white"
                >
                  <option value={256}>256 px</option>
                  <option value={512}>512 px</option>
                  <option value={768}>768 px</option>
                  <option value={1024}>1024 px</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-[11px] font-mono text-slate-400">Recovery</span>
                <select
                  value={effectiveErrLevel}
                  disabled={Boolean(logoDataUrl)}
                  onChange={(e) => setErrLevel(e.target.value as ErrLevel)}
                  className="w-full h-10 rounded-lg border border-white/15 bg-[#0b0e17] px-2 text-xs font-mono text-white disabled:opacity-60"
                >
                  <option value="L">L (7%)</option>
                  <option value="M">M (15%)</option>
                  <option value="Q">Q (25%)</option>
                  <option value="H">H (30%)</option>
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] hover:border-emerald-400/50 px-3.5 py-2 text-xs font-bold text-slate-200 cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5 text-emerald-300" />
                {logoDataUrl ? 'Change Center Logo' : 'Upload Center Logo (Optional)'}
              </button>
              {logoDataUrl && (
                <button
                  type="button"
                  onClick={() => setLogoDataUrl(null)}
                  className="inline-flex items-center gap-1 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-300 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              )}
              {logoDataUrl && (
                <span className="text-[11px] font-mono text-emerald-300">Auto-locked to H (30%) error correction</span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Live Preview + Export */}
        <div className="lg:col-span-5 rounded-2xl border border-emerald-400/30 bg-[#07090f] p-5 flex flex-col items-center gap-4">
          <div className="flex items-center justify-between w-full text-[11px] font-mono uppercase">
            <span className="text-emerald-300 font-bold flex items-center gap-1.5">
              <QrCode className="h-3.5 w-3.5" />
              Live Static Preview
            </span>
            <span className="text-slate-400 flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Never Expires
            </span>
          </div>

          <div className="rounded-2xl p-3 border border-white/10 bg-white flex items-center justify-center max-w-full overflow-hidden">
            <canvas ref={canvasRef} className="max-w-[260px] w-full h-auto block" />
          </div>

          {renderError && (
            <p className="text-xs text-rose-300 text-center">{renderError}</p>
          )}

          <div className="grid grid-cols-2 gap-2.5 w-full">
            <button
              type="button"
              onClick={downloadPng}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm py-3 transition cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download PNG
            </button>
            <button
              type="button"
              onClick={downloadSvg}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 font-bold text-xs sm:text-sm py-3 transition cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download SVG
            </button>
          </div>

          <div className="w-full space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Encoded Payload</span>
              <button
                type="button"
                onClick={copyPayload}
                className="inline-flex items-center gap-1 text-emerald-300 hover:underline cursor-pointer"
              >
                {copiedPayload ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copiedPayload ? 'Copied' : 'Copy Link / Text'}
              </button>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0b0e17] px-3 py-2 text-[11px] font-mono text-slate-300 break-all max-h-20 overflow-y-auto">
              {payload}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
