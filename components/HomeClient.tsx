'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './Navbar';
import HeroBanner from './HeroBanner';
import MarqueeTicker from './MarqueeTicker';
import StandardsBento from './StandardsBento';
import CatalogGrid from './CatalogGrid';
import JournalSection from './JournalSection';
import Testimonials from './Testimonials';
import FAQSection from './FAQSection';
import Footer from './Footer';
import SetupBuilder from './SetupBuilder';
import MobileActionDock from './MobileActionDock';
import ProductModal from './ProductModal';
import SearchModal from './SearchModal';
import SavedDrawer from './SavedDrawer';
import { Product } from '../data/products';
import { Check } from 'lucide-react';

interface HomeClientProps {
  products: Product[];
}

export default function HomeClient({ products }: HomeClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Products');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [initialSearchQuery, setInitialSearchQuery] = useState('');
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Support Google Sitelinks SearchAction (?s={search_term_string}) cleanly client-side
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get('s')?.trim();
    if (s) {
      setInitialSearchQuery(s);
      setIsSearchOpen(true);
    }
  }, []);

  const savedProducts = useMemo(() => {
    return products.filter((p) => savedIds.includes(p.id));
  }, [products, savedIds]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        triggerToast('Removed from saved list');
        return prev.filter((item) => item !== id);
      } else {
        triggerToast('Saved to your wishlist');
        return [...prev, id];
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07090e] text-slate-100 selection:bg-amber-400 selection:text-black">
      {toastMessage && (
        <div className="fixed bottom-24 lg:bottom-5 right-4 lg:right-5 z-50 flex items-center gap-2 rounded-xl bg-amber-400 text-slate-950 px-4 py-2.5 text-xs font-black shadow-2xl animate-in slide-in-from-bottom-2 duration-150">
          <Check className="h-4 w-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      <Navbar
        savedCount={savedIds.length}
        onOpenSaved={() => setIsSavedDrawerOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <main className="flex-1">
        <HeroBanner
          onShopClick={() => {
            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
        <MarqueeTicker />
        <StandardsBento />
        <SetupBuilder
          products={products}
          onQuickView={(p) => setActiveModalProduct(p)}
        />
        <CatalogGrid
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onQuickView={(p) => setActiveModalProduct(p)}
        />
        <JournalSection />
        <Testimonials />
        <FAQSection />
      </main>

      <Footer />

      <ProductModal
        product={activeModalProduct}
        onClose={() => setActiveModalProduct(null)}
        isSaved={activeModalProduct ? savedIds.includes(activeModalProduct.id) : false}
        onToggleSave={handleToggleSave}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        initialQuery={initialSearchQuery}
        onSelectProduct={(p) => setActiveModalProduct(p)}
      />

      <SavedDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedProducts={savedProducts}
        onRemove={handleToggleSave}
        onClearAll={() => {
          setSavedIds([]);
          triggerToast('Saved collection cleared');
        }}
      />

      <MobileActionDock
        savedCount={savedIds.length}
        onOpenSaved={() => setIsSavedDrawerOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onScrollToCatalog={() => {
          document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onScrollToBuilder={() => {
          document.getElementById('setup-builder')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />
    </div>
  );
}
