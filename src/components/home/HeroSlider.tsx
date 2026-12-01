'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface HeroSlideData {
  id: string;
  image: string;
  width: number;
  height: number;
  heading: string;
  subheading: string;
  cta: string;
  href: string;
}

export default function HeroSlider({ slides }: { slides: HeroSlideData[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);
  const slide = slides[current] ?? slides[0];

  return (
    <section
      className="relative h-[52vh] min-h-[360px] max-h-[600px] md:h-[70vh] overflow-hidden bg-[#2b070c]"
      aria-label="Hero showcase"
    >
      <div className="absolute inset-0">
        <Image
          src={slide.image}
          alt={slide.heading}
          width={slide.width}
          height={slide.height}
          priority={current === 0}
          sizes="100vw"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/20" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-14 md:px-16">
          {current === 0 ? (
            <h1 className="font-playfair text-3xl md:text-5xl lg:text-6xl font-bold mb-3 leading-tight max-w-3xl">
              {slide.heading}
            </h1>
          ) : (
            <p className="font-playfair text-3xl md:text-5xl lg:text-6xl font-bold mb-3 leading-tight max-w-3xl">
              {slide.heading}
            </p>
          )}
          <p className="text-sm md:text-base max-w-lg text-white/90 mb-7">
            {slide.subheading}
          </p>
          <Link
            href={slide.href}
            className="inline-block bg-[#C9A24B] hover:bg-[#b58e3b] text-[#1C1C1E] font-semibold text-sm md:text-base px-8 py-3 rounded-full transition-colors shadow-lg"
          >
            {slide.cta}
          </Link>
        </div>
      </div>

      {/* Arrows */}
      <button
        type="button"
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 md:w-11 md:h-11 bg-black/45 hover:bg-black/65 rounded-full flex items-center justify-center text-white transition-colors z-20"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 md:w-11 md:h-11 bg-black/45 hover:bg-black/65 rounded-full flex items-center justify-center text-white transition-colors z-20"
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Accessible 28px+ touch target dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 z-20">
        {slides.map((s, i) => (
          <button
            type="button"
            key={s.id}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="w-8 h-8 flex items-center justify-center"
          >
            <span
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? 'bg-[#C9A24B] w-6' : 'bg-white/65 w-2'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
