'use client';

import Link from 'next/link';
import { ImageIcon, Heart, CheckCircle } from 'lucide-react';
import { type MockProduct, formatPrice } from '@/lib/mock-data';

type ProductCardProps = {
  product: MockProduct;
};

const badgeColorMap: Record<string, { fg: string; bg: string }> = {
  promo: { fg: 'text-[#C24A1E]', bg: 'bg-[#FBF3E9]' },
  preorder: { fg: 'text-[#3A5A78]', bg: 'bg-[#EAF0F5]' },
  stock: { fg: 'text-[#1E7A4D]', bg: 'bg-[#E9F3EE]' },
};

export { ProductCard };
export default function ProductCard({ product }: ProductCardProps) {
  const badge = badgeColorMap[product.badgeType] || { fg: '', bg: '' };

  return (
    <Link
      href={`/products/${product.id}`}
      className="block border border-[#E8E8EA] rounded-[14px] overflow-hidden bg-white"
    >
      <div className="relative aspect-square bg-[#EFEFF0] flex items-center justify-center">
        <ImageIcon size={34} className="text-[#C8C8CB]" />

        {product.badge && (
          <span className={`absolute top-2.5 left-2.5 ${badge.fg} ${badge.bg} text-[11px] font-semibold rounded-md px-2 py-0.5`}>
            {product.badge}
          </span>
        )}

        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
          className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center"
        >
          <Heart size={15} className="text-[#8A8A8A]" />
        </button>
      </div>

      <div className="p-2.5 pb-3">
        <div className="text-sm font-semibold leading-snug text-[#1A1A1A]">{product.name}</div>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="text-[11px] text-[#8A8A8A]">{product.vendor}</span>
          {product.verified && <CheckCircle size={12} className="text-[#1E7A4D]" />}
        </div>
        <div className="flex items-baseline gap-1 mt-1.5">
          <span className="text-base font-bold">{formatPrice(product.price)}</span>
          <span className="text-[11px] text-[#8A8A8A]">F/{product.unitShort}</span>
        </div>
      </div>
    </Link>
  );
}
