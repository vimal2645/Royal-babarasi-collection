'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye } from 'lucide-react';
import type { Product } from '@/data/products';
import { formatINR } from '@/lib/whatsapp';
import QuickViewModal from './QuickViewModal';
import WhatsAppButton from './WhatsAppButton';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [quickView, setQuickView] = useState(false);

  return (
    <>
      <motion.div
        className="group relative bg-white rounded-lg overflow-hidden flex flex-col"
        style={{
          boxShadow: hovered
            ? '0 8px 24px rgba(0,0,0,0.13)'
            : '0 2px 8px rgba(0,0,0,0.07)',
          transition: 'box-shadow 0.25s ease',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
      >
        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 bg-[#6B0F1A] text-white text-[10px] font-semibold px-2 py-0.5 rounded">
            {product.badge}
          </span>
        )}

        {/* Out of stock badge */}
        {!product.inStock && (
          <span className="absolute top-3 right-3 z-10 bg-gray-700 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
            Sold Out
          </span>
        )}

        {/* Image area */}
        <Link href={`/products/${product.slug}`} className="block relative aspect-[3/4] overflow-hidden bg-cream">
          {/* Primary image */}
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover transition-opacity duration-300 ${hovered ? 'opacity-0' : 'opacity-100'}`}
          />
          {/* Hover image */}
          <Image
            src={product.images[1]}
            alt={`${product.name} – alternate view`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}
          />

          {/* Quick View + WhatsApp overlay (desktop hover) */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="hidden md:flex absolute inset-x-0 bottom-0 gap-2 p-3"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setQuickView(true);
                  }}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-white/95 backdrop-blur-sm text-[#6B0F1A] text-xs font-semibold py-2 px-2.5 rounded hover:bg-white transition-colors cursor-pointer"
                >
                  <Eye size={13} /> Quick View
                </button>
                <WhatsAppButton
                  product={product}
                  variant="compact"
                  label="WhatsApp"
                  className="flex-1"
                  onClick={(e) => e.stopPropagation()}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </Link>

        {/* Info */}
        <div className="p-3 flex-1 flex flex-col justify-between">
          <div>
            <p className="text-[11px] text-gray-500 mb-0.5">{product.fabric} · {product.color}</p>
            <Link href={`/products/${product.slug}`}>
              <h3 className="text-[13px] font-semibold text-gray-800 leading-snug line-clamp-2 hover:text-[#6B0F1A] transition-colors">
                {product.name}
              </h3>
            </Link>
            <div className="flex items-baseline gap-2 mt-1.5">
              <span className="text-[14px] font-bold text-[#6B0F1A]">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-[12px] text-gray-400 line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          {/* Mobile action bar */}
          <div className="flex md:hidden items-center gap-1.5 mt-3 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setQuickView(true)}
              aria-label={`Quick view ${product.name}`}
              className="p-2 rounded border border-gray-200 text-[#6B0F1A] hover:bg-[#FFF8EE]"
            >
              <Eye size={14} />
            </button>
            <WhatsAppButton
              product={product}
              variant="compact"
              label="Order"
              className="flex-1"
            />
          </div>
        </div>
      </motion.div>

      {quickView && (
        <QuickViewModal product={product} onClose={() => setQuickView(false)} />
      )}
    </>
  );
}
