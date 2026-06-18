'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { ProductCard } from '@/components/product-card';
import BottomNav from '@/components/bottom-nav';
import { products } from '@/lib/mock-data';

const filterChips = ['Tous', 'Tubercules', 'Verifies', 'Disponible'] as const;

export default function SearchPage() {
  const [query, setQuery] = useState('igname');
  const [activeChip, setActiveChip] = useState<string>('Tous');

  const filtered = products.filter((p) => {
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase());
    if (activeChip === 'Tous') return matchesQuery;
    if (activeChip === 'Tubercules') return matchesQuery && p.category === 'Tubercules';
    if (activeChip === 'Verifies') return matchesQuery && p.verified;
    if (activeChip === 'Disponible') return matchesQuery && p.stock > 0;
    return matchesQuery;
  });

  return (
    <div className="min-h-dvh bg-white pb-24">
      {/* Sticky header */}
      <div className="sticky top-0 z-40 bg-white px-4 pt-4 pb-3">
        <div className="flex items-center gap-3">
          {/* Search input */}
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8A8A]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un produit..."
              className="w-full rounded-full bg-[#F7F7F8] py-2.5 pl-10 pr-4 text-[15px] text-[#1A1A1A] placeholder-[#8A8A8A] outline-none border border-[#E8E8EA] focus:border-[#1E7A4D] transition-colors"
            />
          </div>

          {/* Filter button */}
          <button className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E8E8EA] bg-white">
            <SlidersHorizontal size={18} className="text-[#565656]" />
            {/* Green dot indicator */}
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#1E7A4D]" />
          </button>
        </div>
      </div>

      {/* Horizontal filter chips */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar px-4 pb-3">
        {filterChips.map((chip) => {
          const isActive = activeChip === chip;
          return (
            <button
              key={chip}
              onClick={() => setActiveChip(chip)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                isActive
                  ? 'bg-[#1A1A1A] text-white'
                  : 'bg-[#F0F0F1] text-[#565656]'
              }`}
            >
              {chip === 'Verifies' ? 'Verifies' : chip}
            </button>
          );
        })}
      </div>

      {/* Results count + sort */}
      <div className="flex items-center justify-between px-4 py-2">
        <span className="text-[13px] text-[#8A8A8A]">
          {filtered.length} resultats
        </span>
        <button className="flex items-center gap-1.5 text-[13px] font-medium text-[#565656]">
          Pertinence
          <ArrowUpDown size={14} className="text-[#8A8A8A]" />
        </button>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 gap-3 px-4 pb-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
