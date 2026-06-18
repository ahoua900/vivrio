'use client';

import Link from 'next/link';
import { MapPin, ChevronDown, Bell, Search, Leaf } from 'lucide-react';
import { categories, products } from '@/lib/mock-data';
import ProductCard from '@/components/product-card';
import BottomNav from '@/components/bottom-nav';

const categoryIcons: Record<string, React.ReactNode> = {
  leaf: <Leaf size={26} className="text-[#1E7A4D]" />,
  salad: <Leaf size={26} className="text-[#1E7A4D]" />,
  wheat: <Leaf size={26} className="text-[#1E7A4D]" />,
  apple: <Leaf size={26} className="text-[#1E7A4D]" />,
  bean: <Leaf size={26} className="text-[#1E7A4D]" />,
  flame: <Leaf size={26} className="text-[#1E7A4D]" />,
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F7F7F8] pb-24">
      {/* Top bar */}
      <div className="bg-white px-4 pt-3 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[13px] text-[#6B6B6B]">
              Livraison à
            </span>
            <button
              type="button"
              className="flex items-center gap-1 mt-0.5"
            >
              <MapPin size={16} className="text-[#1E7A4D]" />
              <span className="text-base font-bold text-[#1A1A1A]">
                Abidjan, Cocody
              </span>
              <ChevronDown size={14} className="text-[#8A8A8A]" />
            </button>
          </div>
          <button
            type="button"
            className="relative w-10 h-10 flex items-center justify-center rounded-full bg-[#F7F7F8]"
          >
            <Bell size={20} className="text-[#1A1A1A]" />
            <span className="absolute top-[7px] right-[8px] w-2 h-2 bg-[#C24A1E] rounded-full border-[1.5px] border-white" />
          </button>
        </div>
      </div>

      {/* Search bar */}
      <div className="bg-white px-4 pb-4">
        <Link
          href="/search"
          className="flex items-center gap-3 h-11 px-4 rounded-full bg-[#F2F2F3]"
        >
          <Search size={19} className="text-[#8A8A8A]" />
          <span className="text-[15px] text-[#8A8A8A]">
            Rechercher un produit, un vendeur…
          </span>
        </Link>
      </div>

      {/* Categories horizontal scroll */}
      <div className="bg-white mt-2 px-4 py-4">
        <div className="flex gap-4 overflow-x-auto hide-scrollbar">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/search?category=${cat.name}`}
              className="flex flex-col items-center gap-1.5 shrink-0"
            >
              <div className="w-[58px] h-[58px] rounded-xl bg-[#E9F3EE] flex items-center justify-center">
                {categoryIcons[cat.icon] || <Leaf size={26} className="text-[#1E7A4D]" />}
              </div>
              <span className="text-[11px] font-medium text-[#1A1A1A] text-center whitespace-nowrap">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Promo banner */}
      <div className="px-4 mt-4">
        <div className="bg-[#FBF3E9] rounded-2xl p-4.5 flex items-center gap-3.5">
          <div className="flex-1">
            <div className="text-xs font-bold text-[#C24A1E] tracking-wide">ACHAT EN GROS</div>
            <div className="text-[17px] font-bold text-[#1A1A1A] leading-tight mt-1">
              Jusqu&apos;à -20% dès 20 sacs
            </div>
            <div className="text-[13px] text-[#6B6B6B] mt-0.5">
              Prix dégressifs chez les coopératives vérifiées
            </div>
          </div>
          <div className="w-16 h-16 rounded-[14px] bg-white flex items-center justify-center shrink-0">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#C24A1E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l9 9a2 2 0 0 0 2.83 0l7.17-7.17a2 2 0 0 0 0-2.83z"/><circle cx="7.5" cy="7.5" r="1"/></svg>
          </div>
        </div>
      </div>

      {/* Featured section */}
      <div className="mt-6 px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold">En vedette</h2>
          <Link href="/search" className="text-[13px] font-semibold text-[#1E7A4D]">
            Tout voir
          </Link>
        </div>

        {/* 2-column product grid */}
        <div className="grid grid-cols-2 gap-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
