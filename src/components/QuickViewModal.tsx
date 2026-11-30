'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import type { Product } from '@/data/products';
import { formatINR } from '@/lib/whatsapp';
import WhatsAppButton from './WhatsAppButton';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        ref={overlayRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => e.target === overlayRef.current && onClose()}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="relative bg-white rounded-2xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors"
            aria-label="Close quick view"
          >
            <X size={18} />
          </button>

          <div className="grid md:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-[3/4]">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Info */}
            <div className="p-6 flex flex-col justify-between">
              <div>
                {product.badge && (
                  <span className="inline-block bg-[#6B0F1A] text-white text-[10px] font-semibold px-2 py-0.5 rounded mb-3">
                    {product.badge}
                  </span>
                )}
                <h2 className="font-playfair text-xl font-bold text-gray-800 mb-1 leading-snug">
                  {product.name}
                </h2>
                <p className="text-sm text-gray-500 mb-3">{product.fabric} · {product.color}</p>

                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-2xl font-bold text-[#6B0F1A]">{formatINR(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">{formatINR(product.originalPrice)}</span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-[#FFF8EE] text-[#6B0F1A] border border-[#C9A24B]/30 px-2 py-1 rounded">
                    {product.fabric}
                  </span>
                  <span className="text-xs bg-[#FFF8EE] text-[#6B0F1A] border border-[#C9A24B]/30 px-2 py-1 rounded">
                    {product.pattern}
                  </span>
                  {product.occasion.map((o) => (
                    <span key={o} className="text-xs bg-[#FFF8EE] text-[#6B0F1A] border border-[#C9A24B]/30 px-2 py-1 rounded">
                      {o}
                    </span>
                  ))}
                </div>

                <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
                  {product.description}
                </p>
              </div>

              <div className="flex flex-col gap-3 mt-6">
                {product.inStock ? (
                  <WhatsAppButton product={product} className="w-full" />
                ) : (
                  <button disabled className="bg-gray-200 text-gray-500 font-semibold py-3 px-6 rounded-lg text-sm cursor-not-allowed">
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
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
