'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export default function AnnouncementBar() {
  const messages = siteConfig.announcements;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % messages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [messages.length]);

  return (
    <div className="bg-[#6B0F1A] text-white h-9 flex items-center justify-center relative overflow-hidden">
      <button
        onClick={() => setCurrent((c) => (c - 1 + messages.length) % messages.length)}
        className="absolute left-3 p-1 hover:opacity-70 transition-opacity"
        aria-label="Previous announcement"
      >
        <ChevronLeft size={14} />
      </button>

      <div className="relative h-full flex items-center overflow-hidden px-10 w-full max-w-2xl">
        <AnimatePresence mode="wait">
          <motion.p
            key={current}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="text-xs font-medium text-center w-full tracking-wide"
          >
            {messages[current]}
          </motion.p>
        </AnimatePresence>
      </div>

      <button
        onClick={() => setCurrent((c) => (c + 1) % messages.length)}
        className="absolute right-3 p-1 hover:opacity-70 transition-opacity"
        aria-label="Next announcement"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}
