'use client';

import { siteConfig } from '@/config/site';
import type { Product } from '@/data/products';
import WhatsAppButton from '@/components/WhatsAppButton';

interface Props {
  product: Product;
}

export default function ProductActions({ product }: Props) {
  return (
    <div className="flex flex-col gap-3">
      {product.inStock ? (
        <WhatsAppButton
          product={product}
          className="py-4 px-8 text-base shadow-md hover:shadow-lg w-full"
        />
      ) : (
        <button
          disabled
          className="bg-gray-200 text-gray-500 font-semibold py-4 px-8 rounded-xl text-base cursor-not-allowed"
        >
          Currently Unavailable
        </button>
      )}

      <a
        href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
        className="flex items-center justify-center gap-2 border-2 border-[#6B0F1A] text-[#6B0F1A] hover:bg-[#6B0F1A] hover:text-white font-semibold py-3.5 px-8 rounded-xl text-sm transition-colors"
      >
        Call to Order — {siteConfig.phone}
      </a>
    </div>
  );
}
