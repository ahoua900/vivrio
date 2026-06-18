'use client';

import { useRouter } from 'next/navigation';
import { ChevronLeft, BadgeCheck, Minus, Plus, ShoppingCart } from 'lucide-react';
import { useCart } from '@/lib/cart-store';
import { formatPrice } from '@/lib/mock-data';
import BottomNav from '@/components/bottom-nav';

export default function CartPage() {
  const router = useRouter();
  const { items, groupedByVendor, totalItems, subtotal, updateQty } = useCart();

  const vendorCount = groupedByVendor.length;
  const deliveryFee = vendorCount * 2000;
  const total = subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-[#F7F7F8] pb-28">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white px-4 pb-3 pt-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2F2F3]"
          >
            <ChevronLeft size={20} className="text-[#6B6B6B]" />
          </button>
          <h1 className="text-lg font-bold text-[#1A1A1A]">
            Panier
            {totalItems > 0 && (
              <span className="ml-1 font-normal text-[#8A8A8A]">
                {' '}
                · {totalItems} article{totalItems > 1 ? 's' : ''}
              </span>
            )}
          </h1>
        </div>
      </div>

      {items.length === 0 ? (
        /* Empty state */
        <div className="flex flex-col items-center justify-center px-6 pt-32">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E9F3EE]">
            <ShoppingCart size={32} className="text-[#1E7A4D]" />
          </div>
          <p className="mt-5 text-lg font-semibold text-[#1A1A1A]">
            Votre panier est vide
          </p>
          <p className="mt-2 text-center text-sm text-[#8A8A8A]">
            Parcourez nos produits et ajoutez des articles pour commencer.
          </p>
          <button
            onClick={() => router.push('/')}
            className="mt-6 rounded-xl bg-[#1E7A4D] px-8 py-3 text-sm font-semibold text-white"
          >
            Voir les produits
          </button>
        </div>
      ) : (
        <>
          {/* Vendor groups */}
          <div className="space-y-3 px-4 pt-4">
            {groupedByVendor.map((group) => (
              <div
                key={group.vendorId}
                className="overflow-hidden rounded-2xl bg-white"
              >
                {/* Vendor header */}
                <div className="flex items-center gap-2 border-b border-[#E8E8EA] px-4 py-3">
                  <span className="text-sm font-semibold text-[#1A1A1A]">
                    {group.vendor}
                  </span>
                  {group.verified && (
                    <BadgeCheck size={16} className="text-[#1E7A4D]" />
                  )}
                </div>

                {/* Items */}
                <div className="divide-y divide-[#E8E8EA]">
                  {group.items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-3 px-4 py-3"
                    >
                      {/* Image placeholder */}
                      <div className="h-[60px] w-[60px] flex-shrink-0 rounded-xl bg-[#F0F0F1]" />

                      {/* Info */}
                      <div className="flex flex-1 flex-col">
                        <span className="text-sm font-medium text-[#1A1A1A]">
                          {item.product.name}
                        </span>
                        <span className="text-xs text-[#8A8A8A]">
                          {item.product.unitWeight} / {item.product.unitShort}
                        </span>

                        <div className="mt-2 flex items-center justify-between">
                          {/* Quantity stepper */}
                          <div className="flex items-center gap-0 rounded-lg border border-[#E8E8EA]">
                            <button
                              onClick={() =>
                                updateQty(item.product.id, item.qty - 1)
                              }
                              className="flex h-8 w-8 items-center justify-center text-[#6B6B6B]"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="flex h-8 w-8 items-center justify-center text-sm font-semibold text-[#1A1A1A]">
                              {item.qty}
                            </span>
                            <button
                              onClick={() =>
                                updateQty(item.product.id, item.qty + 1)
                              }
                              className="flex h-8 w-8 items-center justify-center text-[#6B6B6B]"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          {/* Price */}
                          <span className="text-sm font-semibold text-[#1A1A1A]">
                            {formatPrice(item.product.price * item.qty)} F
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subtotal per vendor */}
                <div className="flex items-center justify-between border-t border-[#E8E8EA] bg-[#FAFAFB] px-4 py-3">
                  <span className="text-xs text-[#8A8A8A]">Sous-total</span>
                  <span className="text-sm font-semibold text-[#1A1A1A]">
                    {formatPrice(group.subtotal)} F
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Summary card */}
          <div className="mx-4 mt-4 rounded-2xl bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#6B6B6B]">Sous-total</span>
              <span className="text-sm text-[#1A1A1A]">
                {formatPrice(subtotal)} F
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-sm text-[#6B6B6B]">
                Livraison ({vendorCount} vendeur{vendorCount > 1 ? 's' : ''} x
                2 000 F)
              </span>
              <span className="text-sm text-[#1A1A1A]">
                {formatPrice(deliveryFee)} F
              </span>
            </div>
            <div className="my-3 border-t border-[#E8E8EA]" />
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#1A1A1A]">Total</span>
              <span className="text-base font-bold text-[#1A1A1A]">
                {formatPrice(total)} F
              </span>
            </div>
          </div>

          {/* CTA */}
          <div className="px-4 pt-4">
            <button
              onClick={() => router.push('/checkout')}
              className="w-full rounded-2xl bg-[#1E7A4D] py-4 text-base font-semibold text-white active:bg-[#176039]"
            >
              Passer la commande
            </button>
          </div>
        </>
      )}

      <BottomNav />
    </div>
  );
}
