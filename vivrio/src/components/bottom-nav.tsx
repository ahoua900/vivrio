'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, ShoppingCart, MessageCircle, User } from 'lucide-react';
import { useCart } from '@/lib/cart-store';

const tabs = [
  { href: '/', label: 'Accueil', icon: Home },
  { href: '/search', label: 'Recherche', icon: Search },
  { href: '/cart', label: 'Panier', icon: ShoppingCart },
  { href: '/messages', label: 'Messages', icon: MessageCircle },
  { href: '/account', label: 'Compte', icon: User },
] as const;

export default function BottomNav() {
  const pathname = usePathname();
  const { totalItems } = useCart();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#E8E8EA] bg-white pb-5 max-w-[430px] mx-auto">
      <div className="flex justify-around pt-2">
        {tabs.map(({ href, label, icon: Icon }) => {
          const active =
            href === '/' ? pathname === '/' : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-1 ${
                active ? 'text-[#1E7A4D]' : 'text-[#9A9A9A]'
              }`}
            >
              <span className="relative">
                <Icon size={22} />
                {href === '/cart' && totalItems > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C24A1E] px-1 text-[10px] font-bold leading-none text-white">
                    {totalItems}
                  </span>
                )}
              </span>
              <span className="text-[10px] font-semibold">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
