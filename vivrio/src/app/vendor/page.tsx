import Link from 'next/link';
import { BadgeCheck, Plus } from 'lucide-react';
import { vendorOrders, vendorProducts, formatPrice } from '@/lib/mock-data';
import BottomNav from '@/components/bottom-nav';

const orderStatusColors: Record<string, { text: string; bg: string }> = {
  new: { text: 'text-[#B8801C]', bg: 'bg-[#FBF3E9]' },
  shipped: { text: 'text-[#3A5A78]', bg: 'bg-[#EAF0F5]' },
};

const productStatusColors: Record<string, { text: string; bg: string }> = {
  ok: { text: 'text-[#1E7A4D]', bg: 'bg-[#E9F3EE]' },
  out: { text: 'text-[#C2453A]', bg: 'bg-[#FBECEA]' },
};

const barHeights = [40, 65, 50, 80, 60, 100, 75];
const barDays = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

export default function VendorPage() {
  return (
    <div className="min-h-dvh bg-white pb-24">
      {/* Profile header */}
      <div className="px-5 pt-14 pb-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#1E7A4D] text-lg font-bold text-white">
            CB
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <h1 className="text-lg font-bold text-[#1A1A1A]">Coop. de Bouaké</h1>
              <BadgeCheck size={18} className="text-[#1E7A4D]" />
            </div>
            <p className="text-sm text-[#8A8A8A]">Vendeur vérifié · Bouaké</p>
          </div>
          <Link
            href="/account"
            className="rounded-full border border-[#E8E8EA] px-4 py-1.5 text-xs font-semibold text-[#565656]"
          >
            Côté achat
          </Link>
        </div>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-2 gap-3 px-5 pb-5">
        <div className="rounded-2xl bg-[#E9F3EE] p-4">
          <p className="mb-1 text-xs font-medium text-[#1E7A4D]">Revenus (juin)</p>
          <p className="text-xl font-bold text-[#1A1A1A]">2,4 M F</p>
          <p className="mt-1 text-xs font-semibold text-[#1E7A4D]">+18% vs mai</p>
        </div>
        <div className="rounded-2xl bg-[#FBF3E9] p-4">
          <p className="mb-1 text-xs font-medium text-[#B8801C]">Commandes</p>
          <p className="text-xl font-bold text-[#1A1A1A]">37</p>
          <p className="mt-1 text-xs font-semibold text-[#B8801C]">4 à préparer</p>
        </div>
      </div>

      {/* Mini bar chart */}
      <div className="mx-5 mb-5 rounded-2xl border border-[#E8E8EA] p-4">
        <p className="mb-4 text-sm font-bold text-[#1A1A1A]">Ventes · 7 derniers jours</p>
        <div className="flex items-end justify-between gap-2" style={{ height: 80 }}>
          {barHeights.map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={`w-full rounded-t-md ${i === 5 ? 'bg-[#1E7A4D]' : 'bg-[#E9F3EE]'}`}
                style={{ height: `${h}%` }}
              />
              <span className="text-[10px] text-[#8A8A8A]">{barDays[i]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Vendor orders */}
      <div className="px-5 pb-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-[#1A1A1A]">Commandes reçues</h2>
          <button className="inline-flex items-center gap-1 rounded-full bg-[#1E7A4D] px-3 py-1.5 text-xs font-semibold text-white">
            <Plus size={14} />
            Produit
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {vendorOrders.map((order) => {
            const colors = orderStatusColors[order.statusType] || orderStatusColors.new;
            return (
              <div
                key={order.id}
                className="rounded-2xl border border-[#E8E8EA] p-4"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#1A1A1A]">{order.id}</span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${colors.text} ${colors.bg}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {order.status}
                  </span>
                </div>
                <p className="mb-1 text-sm text-[#565656]">{order.items}</p>
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs text-[#8A8A8A]">{order.buyer}</span>
                  <span className="text-sm font-bold text-[#1A1A1A]">
                    {formatPrice(order.total)} F
                  </span>
                </div>
                <div className="flex gap-2">
                  {order.statusType === 'new' && (
                    <button className="flex-1 rounded-xl bg-[#1E7A4D] py-2.5 text-sm font-semibold text-white">
                      Accepter
                    </button>
                  )}
                  <button className="flex-1 rounded-xl border border-[#E8E8EA] py-2.5 text-sm font-semibold text-[#565656]">
                    Détails
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Products section */}
      <div className="px-5 pb-6">
        <h2 className="mb-4 text-base font-bold text-[#1A1A1A]">Mes produits</h2>
        <div className="flex flex-col gap-3">
          {vendorProducts.map((product, i) => {
            const colors = productStatusColors[product.statusType] || productStatusColors.ok;
            return (
              <div
                key={i}
                className="flex items-center gap-3 rounded-2xl border border-[#E8E8EA] p-3"
              >
                <div className="h-14 w-14 flex-shrink-0 rounded-xl bg-[#F4F4F5]" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#1A1A1A]">{product.name}</p>
                  <p className="text-xs text-[#8A8A8A]">
                    {product.stock === '0' ? 'Rupture de stock' : `${product.stock} en stock`} · {product.price} F
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${colors.text} ${colors.bg}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {product.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
