'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ChevronLeft,
  Truck,
  Store,
  MapPin,
  ChevronRight,
  CreditCard,
  Banknote,
  Check,
} from 'lucide-react';
import { useCart } from '@/lib/cart-store';
import { formatPrice } from '@/lib/mock-data';

type DeliveryMode = 'delivery' | 'pickup';
type PaymentMethod = 'orange' | 'mtn' | 'moov' | 'wave' | 'card' | 'cod';

const paymentOptions: {
  id: PaymentMethod;
  label: string;
  chip?: string;
  chipBg?: string;
  chipText?: string;
  icon?: typeof CreditCard;
}[] = [
  {
    id: 'orange',
    label: 'Orange Money',
    chip: 'OM',
    chipBg: 'bg-[#FF7900]',
    chipText: 'text-white',
  },
  {
    id: 'mtn',
    label: 'MTN MoMo',
    chip: 'MTN',
    chipBg: 'bg-[#FFCC00]',
    chipText: 'text-[#1A1A1A]',
  },
  {
    id: 'moov',
    label: 'Moov Money',
    chip: 'Moov',
    chipBg: 'bg-[#0066B3]',
    chipText: 'text-white',
  },
  {
    id: 'wave',
    label: 'Wave',
    chip: 'Wave',
    chipBg: 'bg-[#1DC3F0]',
    chipText: 'text-white',
  },
  {
    id: 'card',
    label: 'Carte bancaire',
    icon: CreditCard,
  },
  {
    id: 'cod',
    label: 'A la livraison',
    icon: Banknote,
  },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { groupedByVendor, subtotal } = useCart();

  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('orange');

  const vendorCount = groupedByVendor.length;
  const deliveryFee = deliveryMode === 'delivery' ? vendorCount * 2000 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-[#F7F7F8] pb-28">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white px-4 pb-3 pt-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/cart')}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2F2F3]"
          >
            <ChevronLeft size={20} className="text-[#6B6B6B]" />
          </button>
          <h1 className="text-lg font-bold text-[#1A1A1A]">Commande</h1>
        </div>
      </div>

      <div className="space-y-4 px-4 pt-4">
        {/* Delivery mode */}
        <div>
          <h2 className="mb-3 text-sm font-semibold text-[#1A1A1A]">
            Mode de reception
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {/* Livraison */}
            <button
              onClick={() => setDeliveryMode('delivery')}
              className={`flex flex-col items-center gap-2 rounded-2xl border-2 px-3 py-4 transition-colors ${
                deliveryMode === 'delivery'
                  ? 'border-[#1E7A4D] bg-[#E9F3EE]'
                  : 'border-[#E8E8EA] bg-white'
              }`}
            >
              <Truck
                size={24}
                className={
                  deliveryMode === 'delivery'
                    ? 'text-[#1E7A4D]'
                    : 'text-[#8A8A8A]'
                }
              />
              <span
                className={`text-sm font-semibold ${
                  deliveryMode === 'delivery'
                    ? 'text-[#1E7A4D]'
                    : 'text-[#1A1A1A]'
                }`}
              >
                Livraison
              </span>
              <span className="text-xs text-[#8A8A8A]">
                Sous 48h · {formatPrice(4000)} F
              </span>
            </button>

            {/* Retrait */}
            <button
              onClick={() => setDeliveryMode('pickup')}
              className={`flex flex-col items-center gap-2 rounded-2xl border-2 px-3 py-4 transition-colors ${
                deliveryMode === 'pickup'
                  ? 'border-[#1E7A4D] bg-[#E9F3EE]'
                  : 'border-[#E8E8EA] bg-white'
              }`}
            >
              <Store
                size={24}
                className={
                  deliveryMode === 'pickup'
                    ? 'text-[#1E7A4D]'
                    : 'text-[#8A8A8A]'
                }
              />
              <span
                className={`text-sm font-semibold ${
                  deliveryMode === 'pickup'
                    ? 'text-[#1E7A4D]'
                    : 'text-[#1A1A1A]'
                }`}
              >
                Retrait
              </span>
              <span className="text-xs text-[#8A8A8A]">
                Chez le vendeur · gratuit
              </span>
            </button>
          </div>
        </div>

        {/* Address */}
        <div>
          <h2 className="mb-3 text-sm font-semibold text-[#1A1A1A]">
            Adresse de livraison
          </h2>
          <div className="flex items-center gap-3 rounded-2xl bg-white p-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#E9F3EE]">
              <MapPin size={18} className="text-[#1E7A4D]" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-[#1A1A1A]">
                Mariam Kone
              </p>
              <p className="mt-0.5 text-xs text-[#8A8A8A]">
                Cocody Angre, Rue des Jardins
              </p>
              <p className="text-xs text-[#8A8A8A]">Abidjan, Cote d&apos;Ivoire</p>
            </div>
            <button className="text-xs font-semibold text-[#1E7A4D]">
              Modifier
            </button>
          </div>
        </div>

        {/* Payment */}
        <div>
          <h2 className="mb-3 text-sm font-semibold text-[#1A1A1A]">
            Paiement
          </h2>
          <div className="overflow-hidden rounded-2xl bg-white">
            {paymentOptions.map((option, index) => {
              const selected = paymentMethod === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => setPaymentMethod(option.id)}
                  className={`flex w-full items-center gap-3 px-4 py-3.5 transition-colors ${
                    selected ? 'bg-[#E9F3EE]' : 'bg-white'
                  } ${
                    index > 0 ? 'border-t border-[#E8E8EA]' : ''
                  } ${
                    selected ? 'border-l-2 border-l-[#1E7A4D]' : ''
                  }`}
                >
                  {/* Radio dot */}
                  <div
                    className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 ${
                      selected
                        ? 'border-[#1E7A4D]'
                        : 'border-[#DADADC]'
                    }`}
                  >
                    {selected && (
                      <div className="h-2.5 w-2.5 rounded-full bg-[#1E7A4D]" />
                    )}
                  </div>

                  {/* Chip or icon */}
                  {option.chip ? (
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs font-bold ${option.chipBg} ${option.chipText}`}
                    >
                      {option.chip}
                    </span>
                  ) : option.icon ? (
                    <option.icon size={18} className="text-[#6B6B6B]" />
                  ) : null}

                  {/* Label */}
                  <span
                    className={`flex-1 text-left text-sm ${
                      selected
                        ? 'font-semibold text-[#1E7A4D]'
                        : 'text-[#1A1A1A]'
                    }`}
                  >
                    {option.label}
                  </span>

                  {selected && (
                    <Check size={16} className="text-[#1E7A4D]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Summary card */}
        <div className="rounded-2xl bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#6B6B6B]">Sous-total</span>
            <span className="text-sm text-[#1A1A1A]">
              {formatPrice(subtotal)} F
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm text-[#6B6B6B]">
              Livraison
              {deliveryMode === 'delivery'
                ? ` (${vendorCount} vendeur${vendorCount > 1 ? 's' : ''} x 2 000 F)`
                : ''}
            </span>
            <span className="text-sm text-[#1A1A1A]">
              {deliveryMode === 'delivery'
                ? `${formatPrice(deliveryFee)} F`
                : 'Gratuit'}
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
      </div>

      {/* Sticky bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#E8E8EA] bg-white px-4 pb-8 pt-3">
        <button
          onClick={() => router.push('/confirmation')}
          className="w-full rounded-2xl bg-[#1E7A4D] py-4 text-base font-semibold text-white active:bg-[#176039]"
        >
          Payer {formatPrice(total)} F
        </button>
      </div>
    </div>
  );
}
