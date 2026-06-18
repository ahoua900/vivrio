'use client';

import { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, BadgeCheck, Send } from 'lucide-react';
import { conversations, threadMessages } from '@/lib/mock-data';

export default function MessageThreadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const conversation = conversations.find((c) => c.id === id);
  const name = conversation?.name ?? 'Conversation';
  const initials = conversation?.initials ?? '??';
  const verified = conversation?.verified ?? false;

  return (
    <div className="flex min-h-dvh flex-col bg-white">
      {/* Sticky header */}
      <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-[#E8E8EA] bg-white px-4 py-3">
        <Link href="/messages" className="flex-shrink-0 p-1">
          <ArrowLeft size={22} className="text-[#1A1A1A]" />
        </Link>
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#1E7A4D] text-xs font-bold text-white">
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold text-[#1A1A1A]">{name}</span>
            {verified && (
              <BadgeCheck size={14} className="flex-shrink-0 text-[#1E7A4D]" />
            )}
          </div>
          <p className="text-xs text-[#1E7A4D]">En ligne</p>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto bg-[#FAFAFB] px-4 py-4">
        {/* Date pill */}
        <div className="mb-4 flex justify-center">
          <span className="rounded-full bg-[#EFEFF0] px-3 py-1 text-xs font-medium text-[#8A8A8A]">
            Aujourd&apos;hui
          </span>
        </div>

        {/* Messages */}
        <div className="flex flex-col gap-3">
          {threadMessages.map((msg, i) =>
            msg.me ? (
              <div key={i} className="flex justify-end">
                <div className="max-w-[75%]">
                  <div className="rounded-2xl rounded-br-md bg-[#1E7A4D] px-4 py-2.5 text-sm text-white">
                    {msg.text}
                  </div>
                  <p className="mt-1 text-right text-[10px] text-[#9A9A9A]">{msg.time}</p>
                </div>
              </div>
            ) : (
              <div key={i} className="flex justify-start">
                <div className="max-w-[75%]">
                  <div className="rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-sm text-[#1A1A1A]">
                    {msg.text}
                  </div>
                  <p className="mt-1 text-[10px] text-[#9A9A9A]">{msg.time}</p>
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* Input bar */}
      <div className="sticky bottom-0 flex items-center gap-2 border-t border-[#E8E8EA] bg-white px-4 py-3 pb-8">
        <input
          type="text"
          placeholder="Votre message..."
          className="flex-1 rounded-full bg-[#F4F4F5] px-4 py-2.5 text-sm text-[#1A1A1A] outline-none placeholder:text-[#9A9A9A]"
        />
        <button className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#1E7A4D]">
          <Send size={18} className="text-white" />
        </button>
      </div>
    </div>
  );
}
