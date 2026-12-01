'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { X, ExternalLink, Film } from 'lucide-react';
import type { Product } from '@/data/products';
import { getMediaMeta } from '@/data/media';
import { formatPrice } from '@/lib/whatsapp';
import WhatsAppButton from './WhatsAppButton';
import SmartVideo from './SmartVideo';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [showVideo, setShowVideo] = useState(false);
  const primaryImage = product.images[0];
  const imgMeta = getMediaMeta(primaryImage);
  const firstVideo = product.videos?.[0];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return createPortal(
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.name}`}
      onClick={(e) => e.target === overlayRef.current && onClose()}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
    >
      <div className="relative bg-white rounded-2xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-1.5 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors text-[#1C1C1E]"
          aria-label="Close quick view"
        >
          <X size={18} />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Media preview */}
          <div className="relative aspect-[3/4] bg-[#FFF8EE]">
            {showVideo && firstVideo ? (
              <SmartVideo
                src={firstVideo.src}
                poster={firstVideo.poster}
                title={product.name}
              />
            ) : (
              <Image
                src={primaryImage}
                alt={product.name}
                width={imgMeta.width}
                height={imgMeta.height}
                sizes="(max-width: 768px) 100vw, 384px"
                placeholder={imgMeta.blurDataURL ? 'blur' : 'empty'}
                blurDataURL={imgMeta.blurDataURL}
                className="w-full h-full object-cover"
              />
            )}

            {firstVideo && (
              <button
                type="button"
                onClick={() => setShowVideo((v) => !v)}
                className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 bg-black/70 hover:bg-black/85 text-white text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
              >
                <Film size={13} />
                {showVideo ? 'View Photo' : 'Watch Video'}
              </button>
            )}
          </div>

          {/* Info */}
          <div className="p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#6B0F1A] uppercase tracking-wider mb-1">
                {product.category}
              </p>
              <h2 className="font-playfair text-xl font-bold text-gray-900 mb-1 leading-snug">
                {product.name}
              </h2>
              <p className="text-sm text-gray-600 mb-3">
                {[product.fabric, product.color].filter(Boolean).join(' · ')}
              </p>

              <p className="text-lg font-bold text-[#6B0F1A] mb-4">
                {formatPrice(product.price)}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs bg-[#FFF8EE] text-[#6B0F1A] border border-[#C9A24B]/40 px-2.5 py-1 rounded">
                  {product.category}
                </span>
                {product.fabric && (
                  <span className="text-xs bg-[#FFF8EE] text-[#6B0F1A] border border-[#C9A24B]/40 px-2.5 py-1 rounded">
                    {product.fabric}
                  </span>
                )}
                <span className="text-xs bg-[#FFF8EE] text-[#6B0F1A] border border-[#C9A24B]/40 px-2.5 py-1 rounded">
                  {product.color}
                </span>
              </div>

              {product.description ? (
                <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
                  {product.description}
                </p>
              ) : (
                <p className="text-sm text-gray-600 leading-relaxed">
                  Message us on WhatsApp to confirm price, colour options, and live video showcase.
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 mt-6">
              {product.inStock ? (
                <WhatsAppButton product={product} className="w-full" />
              ) : (
                <button
                  type="button"
                  disabled
                  className="bg-gray-200 text-gray-600 font-semibold py-3 px-6 rounded-lg text-sm cursor-not-allowed"
                >
                  Currently Unavailable
                </button>
              )}
              <Link
                href={`/products/${product.slug}`}
                onClick={onClose}
                className="flex items-center justify-center gap-1.5 border border-[#6B0F1A] text-[#6B0F1A] hover:bg-[#6B0F1A] hover:text-white font-semibold py-2.5 px-6 rounded-lg transition-colors text-sm"
              >
                View Full Details <ExternalLink size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
