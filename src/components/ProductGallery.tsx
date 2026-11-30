'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ZoomIn } from 'lucide-react';
import type { Product } from '@/data/products';

interface Props { product: Product; }

export default function ProductGallery({ product }: Props) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const images = product.images;

  return (
    <div className="flex gap-3">
      {/* Thumbnails */}
      <div className="hidden md:flex flex-col gap-2 w-[72px]">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`relative w-16 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
              i === active ? 'border-[#6B0F1A]' : 'border-transparent'
            }`}
          >
            <Image src={src} alt={`${product.name} view ${i + 1}`} fill className="object-cover" />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div
        className="relative flex-1 aspect-[3/4] rounded-2xl overflow-hidden bg-gray-50 cursor-zoom-in group"
        onClick={() => setZoomed(!zoomed)}
      >
        <Image
          src={images[active]}
          alt={product.name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`object-cover transition-transform duration-500 ${zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'}`}
        />
        <div className="absolute top-3 right-3 bg-white/80 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <ZoomIn size={16} className="text-gray-600" />
        </div>

        {/* Mobile thumbnails - horizontal strip */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 md:hidden px-3">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setActive(i); }}
              className={`h-1.5 rounded-full transition-all ${i === active ? 'w-6 bg-[#6B0F1A]' : 'w-1.5 bg-white/70'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
