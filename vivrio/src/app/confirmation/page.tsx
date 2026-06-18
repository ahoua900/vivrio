'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import { useCart } from '@/lib/cart-store';
import { formatPrice } from '@/lib/mock-data';

export default function ConfirmationPage() {
  const router = useRouter();
  const { subtotal, groupedByVendor, clearCart } = useCart();
  const hasClearedRef = useRef(false);

  const vendorCount = groupedByVendor.length;
  const deliveryFee = vendorCount * 2000;
  const total = subtotal + deliveryFee;

  // Store total before clearing for display
  const displayTotal = useRef(0);
  if (subtotal > 0) {
    displayTotal.current = total;
  }

  useEffect(() => {
    if (!hasClearedRef.current) {
      hasClearedRef.current = true;
      clearCart();
    }
  }, [clearCart]);

  const finalTotal = displayTotal.current || total;

  const steps = [
    {
      label: 'Paiement valide',
      done: true,
      number: 1,
    },
    {
      label: 'En preparation',
      done: false,
      active: true,
      number: 2,
    },
    {
      label: 'Expedition sous 48h',
      done: false,
      active: false,
      number: 3,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col items-center bg-white px-6 pt-16">
      {/* Green checkmark circle */}
      <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-[#E9F3EE]">
        <Check size={40} className="text-[#1E7A4D]" strokeWidth={3} />
      </div>

      {/* Title */}
      <h1 className="mt-6 text-2xl font-bold text-[#1A1A1A]">
        Commande confirmee
      </h1>

      {/* Description */}
      <p className="mt-3 text-center text-sm leading-relaxed text-[#8A8A8A]">
        Un SMS de validation Mobile Money vous sera envoy&eacute;.
        Confirmez le paiement pour finaliser votre commande.
      </p>

      {/* Order number */}
      <div className="mt-5 rounded-xl bg-[#F7F7F8] px-5 py-3">
        <span className="text-sm font-semibold text-[#565656]">
          N° CMD-2042 · {formatPrice(finalTotal)} F
        </span>
      </div>

      {/* Progress tracker */}
      <div className="mt-8 w-full max-w-xs">
        {steps.map((step, index) => (
          <div key={index} className="flex gap-3">
            {/* Left column: circle + line */}
            <div className="flex flex-col items-center">
              {step.done ? (
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1E7A4D]">
                  <Check size={14} className="text-white" strokeWidth={3} />
                </div>
              ) : step.active ? (
                <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#1E7A4D]">
                  <span className="text-xs font-bold text-[#1E7A4D]">
                    {step.number}
                  </span>
                </div>
              ) : (
                <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#DADADC]">
                  <span className="text-xs font-bold text-[#9A9A9A]">
                    {step.number}
                  </span>
                </div>
              )}
              {/* Connecting line */}
              {index < steps.length - 1 && (
                <div
                  className={`w-0.5 flex-1 min-h-6 ${
                    step.done ? 'bg-[#1E7A4D]' : 'bg-[#DADADC]'
                  }`}
                />
              )}
            </div>

            {/* Right column: label */}
            <div className="pb-6">
              <span
                className={`text-sm ${
                  step.done
                    ? 'font-semibold text-[#1E7A4D]'
                    : step.active
                    ? 'font-semibold text-[#1A1A1A]'
                    : 'text-[#9A9A9A]'
                }`}
              >
                {step.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Action buttons */}
      <div className="mt-8 w-full space-y-3">
        <button
          onClick={() => router.push('/account')}
          className="w-full rounded-2xl bg-[#1E7A4D] py-4 text-base font-semibold text-white active:bg-[#176039]"
        >
          Suivre ma commande
        </button>
        <button
          onClick={() => router.push('/')}
          className="w-full rounded-2xl border-2 border-[#E8E8EA] bg-white py-4 text-base font-semibold text-[#1A1A1A] active:bg-[#F4F4F5]"
        >
          Retour a l&apos;accueil
        </button>
      </div>
    </div>
  );
}
