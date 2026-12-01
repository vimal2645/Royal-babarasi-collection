'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ZoomIn, Play } from 'lucide-react';
import type { Product } from '@/data/products';
import { getMediaMeta } from '@/data/media';
import SmartVideo from './SmartVideo';

interface Props {
  product: Product;
}

type MediaItem =
  | { kind: 'image'; src: string }
  | { kind: 'video'; src: string; poster: string };

export default function ProductGallery({ product }: Props) {
  const items: MediaItem[] = [
    ...product.images.map((src) => ({ kind: 'image' as const, src })),
    ...(product.videos ?? []).map((v) => ({
      kind: 'video' as const,
      src: v.src,
      poster: v.poster,
    })),
  ];

  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const current = items[active] ?? items[0];
  const imgMeta = current.kind === 'image' ? getMediaMeta(current.src) : null;

  return (
    <div className="flex flex-col-reverse md:flex-row gap-3">
      {/* Thumbnails */}
      {items.length > 1 && (
        <div className="flex md:flex-col gap-2 overflow-x-auto no-scrollbar md:w-[72px]">
          {items.map((item, i) => {
            const thumbSrc = item.kind === 'image' ? item.src : item.poster;
            const meta = getMediaMeta(thumbSrc);
            return (
              <button
                type="button"
                key={i}
                onClick={() => {
                  setActive(i);
                  setZoomed(false);
                }}
                aria-label={
                  item.kind === 'video'
                    ? `${product.name} video preview`
                    : `${product.name} view ${i + 1}`
                }
                className={`relative flex-shrink-0 w-16 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                  i === active ? 'border-[#6B0F1A]' : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <Image
                  src={thumbSrc}
                  alt={`${product.name} thumbnail ${i + 1}`}
                  width={meta.width}
                  height={meta.height}
                  sizes="64px"
                  placeholder={meta.blurDataURL ? 'blur' : 'empty'}
                  blurDataURL={meta.blurDataURL}
                  className="w-full h-full object-cover"
                />
                {item.kind === 'video' && (
                  <span className="absolute inset-0 bg-black/35 flex items-center justify-center text-white">
                    <Play size={16} fill="white" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Main viewer */}
      <div className="relative flex-1 aspect-[3/4] rounded-2xl overflow-hidden bg-[#FFF8EE]">
        {current.kind === 'video' ? (
          <SmartVideo
            src={current.src}
            poster={current.poster}
            title={`${product.name} showcase video`}
          />
        ) : (
          <div
            className="relative w-full h-full cursor-zoom-in group"
            onClick={() => setZoomed((z) => !z)}
          >
            <Image
              src={current.src}
              alt={product.name}
              width={imgMeta!.width}
              height={imgMeta!.height}
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              placeholder={imgMeta!.blurDataURL ? 'blur' : 'empty'}
              blurDataURL={imgMeta!.blurDataURL}
              className={`w-full h-full object-cover transition-transform duration-300 ${
                zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
              }`}
            />
            <div className="absolute top-3 right-3 bg-white/85 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <ZoomIn size={16} className="text-gray-700" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
