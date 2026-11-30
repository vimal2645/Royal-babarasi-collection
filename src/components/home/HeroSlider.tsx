'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    image: 'https://picsum.photos/seed/hero1/1400/700',
    heading: 'The Bridal Edit',
    subheading: 'Pure Katan Silk & Shattir sarees for the most sacred day of your life',
    cta: 'Shop Bridal',
    href: '/collections/wedding',
  },
  {
    id: 2,
    image: 'https://picsum.photos/seed/hero2/1400/700',
    heading: 'New Arrivals',
    subheading: 'Fresh weaves, timeless traditions — explore the season\'s finest Banarasi sarees',
    cta: 'View New Arrivals',
    href: '/collections/new-arrivals',
  },
  {
    id: 3,
    image: 'https://picsum.photos/seed/hero3/1400/700',
    heading: 'Festive Favourites',
    subheading: 'Vibrant Georgette, radiant Organza — dressed for every celebration',
    cta: 'Shop Festive',
    href: '/collections/festive',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <section className="relative h-[55vh] md:h-[80vh] overflow-hidden" aria-label="Hero slider">
      <AnimatePresence mode="wait">
        <motion.div
          key={slides[current].id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <Image
            src={slides[current].image}
            alt={slides[current].heading}
            fill
            priority
            className="object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          {/* Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="font-playfair text-3xl md:text-5xl lg:text-6xl font-bold mb-3 leading-tight"
            >
              {slides[current].heading}
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="text-sm md:text-base max-w-md text-white/90 mb-7"
            >
              {slides[current].subheading}
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <Link
                href={slides[current].href}
                className="inline-block bg-[#C9A24B] hover:bg-[#b8913d] text-white font-semibold text-sm md:text-base px-8 py-3 rounded-full transition-colors shadow-lg"
              >
                {slides[current].cta}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors z-10"
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? 'bg-[#C9A24B] w-6' : 'bg-white/50 w-2'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
