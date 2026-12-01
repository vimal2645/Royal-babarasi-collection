'use client';

import dynamic from 'next/dynamic';
import { useCallback, useState } from 'react';
import { Eye } from 'lucide-react';
import type { Product } from '@/data/products';
import WhatsAppButton from './WhatsAppButton';

const QuickViewModal = dynamic(() => import('./QuickViewModal'), {
  ssr: false,
});

interface Props {
  product: Product;
}

export default function ProductCardActions({ product }: Props) {
  const [quickView, setQuickView] = useState(false);
  const handleClose = useCallback(() => setQuickView(false), []);

  return (
    <>
      <div className="flex items-center gap-1.5 mt-3 pt-2.5 border-t border-gray-100">
        <button
          type="button"
          onClick={() => setQuickView(true)}
          aria-label={`Quick view ${product.name}`}
          className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded border border-gray-200 text-[#6B0F1A] hover:bg-[#FFF8EE] text-xs font-semibold transition-colors cursor-pointer"
        >
          <Eye size={13} />
          <span className="hidden sm:inline">View</span>
        </button>
        <WhatsAppButton
          product={product}
          variant="compact"
          label="Order"
          className="flex-1"
        />
      </div>

      {quickView && (
        <QuickViewModal product={product} onClose={handleClose} />
      )}
    </>
  );
}
