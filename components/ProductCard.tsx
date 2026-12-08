'use client';

import React from 'react';
import Image from 'next/image';
import { ExternalLink, Star, Bookmark, Eye, ShieldCheck } from 'lucide-react';
import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({
  product,
  isSaved,
  onToggleSave,
  onQuickView,
}: ProductCardProps) {
  const [imgSrc, setImgSrc] = React.useState(product.imageUrl);

  React.useEffect(() => {
    setImgSrc(product.imageUrl);
  }, [product.imageUrl]);

  const discountPercent = Math.round(
    ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
  );

  return (
    <div 
      id={`product-${product.id}`}
      className="group relative flex flex-row sm:flex-col justify-between gap-3 sm:gap-0 rounded-2xl border border-white/10 bg-[#0c0f18] p-3 sm:p-4 text-left transition-all duration-300 hover:border-amber-400/50 hover:bg-[#101422] hover:shadow-2xl hover:shadow-amber-500/10 scroll-mt-28"
    >
      {/* Product Image Container */}
      <div
        onClick={() => onQuickView(product)}
        className="relative w-28 h-28 sm:w-full sm:h-auto sm:aspect-square shrink-0 rounded-xl overflow-hidden bg-slate-900 border border-white/5 sm:mb-3 shadow-inner cursor-pointer"
      >
        <Image
          src={imgSrc}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 128px, (max-width: 1024px) 33vw, 25vw"
          className="object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
          onError={() => {
            setImgSrc('https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80');
          }}
        />

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 max-w-[calc(100%-12px)] sm:max-w-[calc(100%-76px)] truncate rounded-md bg-amber-400 text-slate-950 font-black text-[8px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 shadow-md uppercase tracking-wider">
            {product.badge}
          </span>
        )}

        {/* Bookmark & Quick View Hover Controls (Desktop hover only; mobile uses clean card footer buttons) */}
        <div className="hidden sm:flex absolute top-2 right-2 items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="p-1.5 rounded-lg bg-black/80 backdrop-blur-md text-slate-200 hover:text-white hover:bg-black/95 border border-white/10 transition active:scale-90 shadow-md"
            title="Quick view specs"
            aria-label={`Quick view ${product.title}`}
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(product.id);
            }}
            className={`p-1.5 rounded-lg backdrop-blur-md border border-white/10 transition active:scale-90 shadow-md ${
              isSaved
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-black/80 text-slate-200 hover:text-white hover:bg-black/95'
            }`}
            title="Save item"
            aria-label={`Save ${product.title}`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-slate-950' : ''}`} />
          </button>
        </div>

        {/* Prime Tag overlay on bottom */}
        <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:flex items-center gap-1 bg-black/80 backdrop-blur-md text-[9px] font-mono text-cyan-300 px-1.5 py-0.5 rounded border border-white/10">
          <ShieldCheck className="h-3 w-3 text-cyan-400" />
          <span>Prime 2-Day</span>
        </div>
      </div>

      {/* Content + Action Column */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          {/* Category & Star Rating */}
          <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] mb-1 font-mono">
            <span className="text-slate-400 uppercase tracking-wider truncate">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-slate-200 shrink-0">
              <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
              <span className="font-bold">{product.rating}</span>
              <span className="hidden sm:inline text-slate-500 text-[10px]">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => onQuickView(product)}
            className="text-[13px] sm:text-sm font-bold text-white line-clamp-2 leading-snug group-hover:text-amber-300 transition cursor-pointer"
          >
            {product.title}
          </h3>

          {/* Pricing */}
          <div className="flex flex-wrap items-baseline gap-1.5 mt-1.5 sm:mt-2">
            <span className="text-sm sm:text-base font-black text-white">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-[11px] sm:text-xs text-slate-500 line-through">
              ${product.compareAtPrice.toFixed(2)}
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded sm:ml-auto whitespace-nowrap">
              Save {discountPercent}%
            </span>
          </div>
        </div>

        {/* Action Footer: Direct Amazon CTA + Clean Mobile Bookmark */}
        <div className="mt-2.5 sm:mt-3 pt-2 sm:pt-2.5 border-t border-white/5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onQuickView(product)}
              className="text-[11px] font-mono text-slate-300 hover:text-white transition py-1"
            >
              Details
            </button>
            <button
              onClick={() => onToggleSave(product.id)}
              className={`sm:hidden p-1.5 rounded-lg border transition ${
                isSaved
                  ? 'bg-amber-400 text-slate-950 border-amber-300'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:text-white'
              }`}
              title="Save item"
              aria-label={`Save ${product.title}`}
            >
              <Bookmark className={`h-3 w-3 ${isSaved ? 'fill-slate-950' : ''}`} />
            </button>
          </div>

          <a
            href={product.amazonUrl}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="px-3 py-1.5 rounded-lg bg-amber-400/15 hover:bg-amber-400 text-amber-300 hover:text-slate-950 text-[11px] font-mono font-bold flex items-center gap-1 transition-all active:scale-95 whitespace-nowrap"
          >
            <span>Amazon</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

    </div>
  );
}
