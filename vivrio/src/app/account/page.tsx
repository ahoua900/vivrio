import Link from 'next/link';
import { ChevronRight, Package, Truck, Users } from 'lucide-react';
import { buyerOrders, formatPrice } from '@/lib/mock-data';
import BottomNav from '@/components/bottom-nav';

const statusColors: Record<string, { text: string; bg: string }> = {
  shipped: { text: 'text-[#3A5A78]', bg: 'bg-[#EAF0F5]' },
  delivered: { text: 'text-[#1E7A4D]', bg: 'bg-[#E9F3EE]' },
  preparing: { text: 'text-[#B8801C]', bg: 'bg-[#FBF3E9]' },
};

export default function AccountPage() {
  return (
    <div className="min-h-dvh bg-white pb-24">
      {/* Profile header */}
      <div className="px-5 pt-14 pb-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1E7A4D] text-lg font-bold text-white">
            MK
          </div>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-[#1A1A1A]">Mariam Koné</h1>
            <p className="text-sm text-[#8A8A8A]">Revendeuse · Abidjan</p>
          </div>
          <Link
            href="/vendor"
            className="rounded-full border border-[#1E7A4D] px-4 py-1.5 text-xs font-semibold text-[#1E7A4D]"
          >
            Espace vendeur
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 px-5 pb-6">
        <div className="flex flex-col items-center rounded-2xl bg-[#F7F7F8] py-4">
          <Package size={20} className="mb-1 text-[#8A8A8A]" />
          <span className="text-xl font-bold text-[#1A1A1A]">12</span>
          <span className="text-xs text-[#8A8A8A]">Commandes</span>
        </div>
        <div className="flex flex-col items-center rounded-2xl bg-[#F7F7F8] py-4">
          <Truck size={20} className="mb-1 text-[#8A8A8A]" />
          <span className="text-xl font-bold text-[#1A1A1A]">3</span>
          <span className="text-xs text-[#8A8A8A]">En cours</span>
        </div>
        <div className="flex flex-col items-center rounded-2xl bg-[#F7F7F8] py-4">
          <Users size={20} className="mb-1 text-[#8A8A8A]" />
          <span className="text-xl font-bold text-[#1A1A1A]">8</span>
          <span className="text-xs text-[#8A8A8A]">Vendeurs</span>
        </div>
      </div>

      {/* Orders section */}
      <div className="px-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-[#1A1A1A]">Mes commandes</h2>
          <button className="text-sm font-semibold text-[#1E7A4D]">Tout voir</button>
        </div>

        <div className="flex flex-col gap-3">
          {buyerOrders.map((order) => {
            const colors = statusColors[order.statusType] || statusColors.preparing;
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
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#8A8A8A]">
                    {order.vendor} · {order.date}
                  </span>
                  <span className="text-sm font-bold text-[#1A1A1A]">
                    {formatPrice(order.total)} F
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
