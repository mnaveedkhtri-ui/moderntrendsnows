'use client';

import React, { useState, useEffect } from 'react';
import { Compass, Sparkles, Search, Bookmark, ArrowUp } from 'lucide-react';
import { sound } from '../lib/sound';

interface MobileActionDockProps {
  savedCount: number;
  onOpenSaved: () => void;
  onOpenSearch: () => void;
  onScrollToCatalog: () => void;
  onScrollToBuilder: () => void;
}

export default function MobileActionDock({
  savedCount,
  onOpenSaved,
  onOpenSearch,
  onScrollToCatalog,
  onScrollToBuilder,
}: MobileActionDockProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTop = () => {
    sound.playTick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 lg:hidden w-[92%] max-w-xs sm:max-w-sm animate-in slide-in-from-bottom-3 duration-200">
      <div className="grid grid-cols-5 items-center rounded-2xl border border-white/15 bg-[#090b12]/95 backdrop-blur-xl px-2 py-2.5 shadow-2xl shadow-black/80">
        
        {/* Catalog Jump */}
        <button
          onClick={() => {
            sound.playTick();
            onScrollToCatalog();
          }}
          className="flex flex-col items-center gap-0.5 text-slate-300 hover:text-amber-400 active:scale-90 transition py-0.5"
          title="Browse Catalog"
        >
          <Compass className="h-4 w-4" />
          <span className="text-[9px] font-mono font-medium">Catalog</span>
        </button>

        {/* Studio Builder Jump */}
        <button
          onClick={() => {
            sound.playTick();
            onScrollToBuilder();
          }}
          className="flex flex-col items-center gap-0.5 text-slate-300 hover:text-amber-400 active:scale-90 transition py-0.5"
          title="Setup Studio"
        >
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span className="text-[9px] font-mono font-medium text-amber-300">Studio</span>
        </button>

        {/* Quick Search */}
        <button
          onClick={() => {
            sound.playTick();
            onOpenSearch();
          }}
          className="flex flex-col items-center gap-0.5 text-slate-300 hover:text-white active:scale-90 transition py-0.5"
          title="Search"
        >
          <Search className="h-4 w-4" />
          <span className="text-[9px] font-mono font-medium">Search</span>
        </button>

        {/* Wishlist Drawer */}
        <button
          onClick={() => {
            sound.playTick();
            onOpenSaved();
          }}
          className="relative flex flex-col items-center gap-0.5 text-slate-300 hover:text-white active:scale-90 transition py-0.5"
          title="Saved Wishlist"
        >
          <Bookmark className={`h-4 w-4 ${savedCount > 0 ? 'text-amber-400 fill-amber-400' : ''}`} />
          <span className="text-[9px] font-mono font-medium">Saved</span>
          {savedCount > 0 && (
            <span className="absolute -top-0.5 right-2 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-400 text-[8px] font-black text-slate-950">
              {savedCount}
            </span>
          )}
        </button>

        {/* Scroll to Top */}
        <button
          onClick={handleScrollTop}
          className="flex flex-col items-center gap-0.5 text-slate-300 hover:text-white active:scale-90 transition py-0.5 border-l border-white/10"
          title="Back to Top"
        >
          <ArrowUp className="h-4 w-4" />
          <span className="text-[9px] font-mono font-medium">Top</span>
        </button>

      </div>
    </div>
  );
}
