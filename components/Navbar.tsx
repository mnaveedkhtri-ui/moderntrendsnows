'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bookmark, Search, Menu, X, ArrowRight, Sparkles, Volume2, VolumeX } from 'lucide-react';
import Logo from './Logo';
import { sound } from '../lib/sound';

interface NavbarProps {
  savedCount?: number;
  onOpenSaved?: () => void;
  onOpenSearch?: () => void;
  selectedCategory?: string;
  onSelectCategory?: (cat: string) => void;
}

export default function Navbar({
  savedCount = 0,
  onOpenSaved,
  onOpenSearch,
  selectedCategory = 'All Products',
  onSelectCategory,
}: NavbarProps = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    setIsMuted(sound.getMuted());
  }, []);

  const handleToggleSound = () => {
    const next = sound.toggleMute();
    setIsMuted(next);
  };

  const categories = ['All Products', 'Workspace', 'Lighting', 'Living', 'Gadgets'];

  const handleCategorySelect = (cat: string) => {
    sound.playTick();
    if (onSelectCategory) {
      onSelectCategory(cat);
    } else {
      window.location.href = '/#catalog';
    }
  };

  const handleSearchClick = () => {
    sound.playTick();
    if (onOpenSearch) {
      onOpenSearch();
    } else {
      window.location.href = '/#catalog';
    }
  };

  const handleSavedClick = () => {
    sound.playTick();
    if (onOpenSaved) {
      onOpenSaved();
    } else {
      window.location.href = '/#catalog';
    }
  };

  return (
    <>
      {/* Top Notification Bar */}
      <div className="border-b border-white/10 bg-[#06070a] px-3 sm:px-4 py-2 text-center text-[10px] sm:text-[11px] text-slate-300 font-medium whitespace-nowrap overflow-hidden text-ellipsis">
        <span className="sm:hidden">⚡ Prime 2-Day Shipping &nbsp;|&nbsp; 30-Day Free Returns</span>
        <span className="hidden sm:inline">⚡ Verified Amazon Prime 2-Day Shipping &nbsp;|&nbsp; 30-Day Hassle-Free Returns</span>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090a0f]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          
          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Logo / Brand Name */}
          <Logo size="md" />

          {/* Desktop Category Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  className={`transition-colors py-1 ${
                    active
                      ? 'text-amber-400 border-b-2 border-amber-400 font-bold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
            <a
              href="/#setup-builder"
              className="text-amber-400 hover:text-amber-300 transition-colors py-1 flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider"
            >
              <Sparkles className="h-3 w-3 text-amber-400" />
              <span>Setup Studio</span>
            </a>
            <Link
              href="/tools"
              className="text-emerald-300 hover:text-emerald-200 transition-colors py-1 flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider font-bold"
            >
              <span>Calculators</span>
            </Link>
            <Link
              href="/blog"
              className="text-slate-400 hover:text-white transition-colors py-1 flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider"
            >
              <span>Field Guides</span>
            </Link>
          </nav>

          {/* Action Icons (Sound + Search + Saved) */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Desktop Audio Toggle */}
            <button
              onClick={handleToggleSound}
              className="hidden sm:flex p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition"
              title={isMuted ? 'Unmute Tactile Sound' : 'Mute Tactile Sound'}
              aria-label="Toggle Sound"
            >
              {isMuted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4 text-emerald-400" />}
            </button>

            <button
              onClick={handleSearchClick}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition"
              title="Search Products"
              aria-label="Search Products"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              onClick={handleSavedClick}
              className="relative p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition"
              title="Saved Items"
              aria-label="Saved Items"
            >
              <Bookmark className={`h-4 w-4 ${savedCount > 0 ? 'text-amber-400 fill-amber-400' : ''}`} />
              {savedCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[10px] font-black text-slate-950">
                  {savedCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0c0e14] px-4 py-4 space-y-2 animate-in slide-in-from-top-2 duration-150 text-left">
            <p className="text-[10px] font-mono uppercase text-slate-500 px-3 pb-1">Categories</p>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  handleCategorySelect(cat);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  selectedCategory === cat
                    ? 'bg-amber-400/10 text-amber-400 font-bold'
                    : 'text-slate-200 hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
            <a
              href="/#setup-builder"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition text-amber-400 hover:bg-amber-400/10 flex items-center justify-between"
            >
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-amber-400" />
                <span>Custom Setup Studio</span>
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-400/20 text-amber-300">Interactive</span>
            </a>
            <Link
              href="/tools"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition text-emerald-300 hover:bg-emerald-400/10 flex items-center justify-between"
            >
              <span>Workspace Calculators</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-400/20 text-emerald-300">Tools</span>
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition text-slate-300 hover:bg-white/5 flex items-center justify-between"
            >
              <span>Field Guides &amp; Research</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-400/20 text-amber-300">Blog</span>
            </Link>
            <button
              onClick={handleToggleSound}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition text-slate-300 hover:bg-white/5 flex items-center justify-between border-t border-white/10 mt-1 pt-3"
            >
              <span className="flex items-center gap-2">
                {isMuted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4 text-emerald-400" />}
                <span>Tactile Sound FX</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400">{isMuted ? 'Muted' : 'On'}</span>
            </button>
          </div>
        )}
      </header>
    </>
  );
}
