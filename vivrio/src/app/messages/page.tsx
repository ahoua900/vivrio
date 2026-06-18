import Link from 'next/link';
import { BadgeCheck } from 'lucide-react';
import { conversations } from '@/lib/mock-data';
import BottomNav from '@/components/bottom-nav';

export default function MessagesPage() {
  return (
    <div className="min-h-dvh bg-white pb-24">
      {/* Header */}
      <div className="px-5 pt-14 pb-4">
        <h1 className="text-2xl font-bold text-[#1A1A1A]">Messages</h1>
      </div>

      {/* Conversation list */}
      <div className="flex flex-col">
        {conversations.map((conv) => (
          <Link
            key={conv.id}
            href={`/messages/${conv.id}`}
            className="flex items-center gap-3 px-5 py-3 active:bg-[#F7F7F8]"
          >
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#1E7A4D] text-sm font-bold text-white">
              {conv.initials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-semibold text-[#1A1A1A]">{conv.name}</span>
                {conv.verified && (
                  <BadgeCheck size={14} className="flex-shrink-0 text-[#1E7A4D]" />
                )}
              </div>
              <p className="truncate text-sm text-[#8A8A8A]">{conv.last}</p>
            </div>
            <div className="flex flex-col items-end gap-1 flex-shrink-0">
              <span className="text-xs text-[#9A9A9A]">{conv.time}</span>
              {conv.unread > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1E7A4D] px-1.5 text-[11px] font-bold text-white">
                  {conv.unread}
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
