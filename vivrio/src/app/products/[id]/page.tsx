'use client';

import { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Heart,
  Star,
  ChevronRight,
  BadgeCheck,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { products, formatPrice } from '@/lib/mock-data';
import { useCart } from '@/lib/cart-store';

type Props = {
  params: Promise<{ id: string }>;
};

export default function ProductDetailPage({ params }: Props) {
  const { id } = use(params);
  const router = useRouter();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-white">
        <p className="text-[#8A8A8A] text-sm">Produit introuvable</p>
      </div>
    );
  }

  const total = product.price * qty;

  function handleAddToCart() {
    if (!product) return;
    addItem(product, qty);
    router.push('/cart');
  }

  return (
    <div className="min-h-dvh bg-white pb-24">
      {/* Image section */}
      <div className="relative aspect-square bg-[#F2F2F3] flex items-center justify-center">
        <ShoppingBag size={64} className="text-[#8A8A8A]/30" />

        {/* Back button */}
        <button
          onClick={() => router.back()}
          className="absolute top-4 left-4 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm"
        >
          <ArrowLeft size={18} className="text-[#1A1A1A]" />
        </button>

        {/* Heart / favorite button */}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm"
        >
          <Heart
            size={18}
            className={liked ? 'fill-red-500 text-red-500' : 'text-[#8A8A8A]'}
          />
        </button>

        {/* Image dots indicator */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1E7A4D]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#DADADC]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#DADADC]" />
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pt-4">
        {/* Badges */}
        <div className="flex items-center gap-2">
          {product.badgeType === 'promo' && (
            <span className="rounded-full bg-[#FBF3E9] px-2.5 py-0.5 text-[12px] font-semibold text-[#C24A1E]">
              {product.badge} en gros
            </span>
          )}
          {product.stock > 0 && (
            <span className="rounded-full bg-[#E9F3EE] px-2.5 py-0.5 text-[12px] font-semibold text-[#1E7A4D]">
              En stock
            </span>
          )}
        </div>

        {/* Product name */}
        <h1 className="mt-3 text-[24px] font-bold leading-tight text-[#1A1A1A]">
          {product.name}
        </h1>
        <p className="mt-1 text-[14px] text-[#6B6B6B]">
          {product.category} - {product.unitWeight} / {product.unit}
        </p>

        {/* Price */}
        <div className="mt-3 flex items-baseline gap-1.5">
          <span className="text-[30px] font-bold leading-none text-[#1A1A1A]">
            {formatPrice(product.price)}
          </span>
          <span className="text-[14px] text-[#8A8A8A]">
            FCFA / {product.unit}
          </span>
        </div>

        {/* Price tiers */}
        <div className="mt-5">
          <h3 className="text-[13px] font-semibold text-[#565656] mb-2">
            Prix dégressif par quantité
          </h3>
          <div className="overflow-hidden rounded-xl border border-[#E8E8EA]">
            {product.priceTiers.map((tier, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between px-3.5 py-2.5 text-[13px] ${
                  tier.active
                    ? 'bg-[#E9F3EE] text-[#1E7A4D] font-semibold'
                    : 'bg-white text-[#1A1A1A]'
                } ${
                  idx < product.priceTiers.length - 1
                    ? 'border-b border-[#E8E8EA]'
                    : ''
                }`}
              >
                <span>{tier.range}</span>
                <span className="font-semibold">
                  {formatPrice(tier.price)} F
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Vendor card */}
        <div className="mt-5">
          <button
            className="flex w-full items-center gap-3 rounded-xl border border-[#E8E8EA] p-3.5"
            onClick={() => {}}
          >
            {/* Avatar */}
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E9F3EE] text-[#1E7A4D] text-[14px] font-bold">
              {product.vendorInitials}
            </div>

            {/* Info */}
            <div className="flex-1 text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-[14px] font-semibold text-[#1A1A1A]">
                  {product.vendor}
                </span>
                {product.verified && (
                  <BadgeCheck size={14} className="text-[#1E7A4D]" />
                )}
              </div>

              <div className="mt-0.5 flex items-center gap-1 text-[13px]">
                <Star size={13} className="fill-[#1E7A4D] text-[#1E7A4D]" />
                <span className="font-semibold text-[#1A1A1A]">{product.rating}</span>
                <span className="text-[#8A8A8A]">· {product.location} · {product.sales} ventes</span>
              </div>
            </div>

            <ChevronRight size={18} className="shrink-0 text-[#8A8A8A]" />
          </button>
        </div>

        {/* Description */}
        <div className="mt-5">
          <h3 className="text-[13px] font-semibold text-[#565656] mb-1.5">
            Description
          </h3>
          <p className="text-[14px] leading-relaxed text-[#6B6B6B]">
            {product.description}
          </p>
        </div>
      </div>

      {/* Sticky bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#E8E8EA] bg-white px-4 pb-7 pt-3">
        <div className="mx-auto flex max-w-[430px] items-center gap-3">
          {/* Quantity selector */}
          <div className="flex items-center rounded-full border border-[#E8E8EA] bg-[#F7F7F8]">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="flex h-10 w-10 items-center justify-center"
            >
              <Minus size={16} className="text-[#565656]" />
            </button>
            <span className="w-8 text-center text-[15px] font-semibold text-[#1A1A1A]">
              {qty}
            </span>
            <button
              onClick={() => setQty((q) => q + 1)}
              className="flex h-10 w-10 items-center justify-center"
            >
              <Plus size={16} className="text-[#565656]" />
            </button>
          </div>

          {/* Add to cart button */}
          <button
            onClick={handleAddToCart}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1E7A4D] py-3 text-[15px] font-semibold text-white active:bg-[#176039] transition-colors"
          >
            Ajouter &middot; {formatPrice(total)} F
          </button>
        </div>
      </div>
    </div>
  );
}
