'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export default function AnnouncementBar() {
  const messages = siteConfig.announcements;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % messages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [messages.length]);

  return (
    <div className="bg-[#6B0F1A] text-white h-9 flex items-center justify-center relative overflow-hidden">
      <button
        type="button"
        onClick={() => setCurrent((c) => (c - 1 + messages.length) % messages.length)}
        className="absolute left-3 p-1 hover:opacity-75 transition-opacity"
        aria-label="Previous announcement"
      >
        <ChevronLeft size={14} />
      </button>

      <p className="text-xs font-medium text-center px-10 truncate tracking-wide transition-opacity duration-200">
        {messages[current]}
      </p>

      <button
        type="button"
        onClick={() => setCurrent((c) => (c + 1) % messages.length)}
        className="absolute right-3 p-1 hover:opacity-75 transition-opacity"
        aria-label="Next announcement"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}
