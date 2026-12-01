'use client';

import { useState } from 'react';
import type { Product } from '@/data/products';

interface Props {
  product: Product;
}

const tabs = ['Details', 'Care', 'Ordering & Delivery'] as const;

export default function ProductTabs({ product }: Props) {
  const [active, setActive] = useState<(typeof tabs)[number]>('Details');

  return (
    <div className="border-t border-gray-200">
      <div className="flex gap-0 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-5 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              active === tab
                ? 'border-[#6B0F1A] text-[#6B0F1A]'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="py-6 max-w-2xl text-sm text-gray-700 leading-relaxed">
        {active === 'Details' && (
          <div>
            {product.description && <p className="mb-3">{product.description}</p>}
            <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
              <li>Category: {product.category}</li>
              {product.fabric && <li>Fabric: {product.fabric}</li>}
              <li>Colour: {product.color}</li>
              <li>Pricing &amp; available colour options: Confirmed on WhatsApp</li>
            </ul>
          </div>
        )}

        {active === 'Care' && (
          <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
            <li>Dry clean recommended for silk and zari weaves.</li>
            <li>Store folded in a breathable cotton or muslin cloth away from direct sunlight.</li>
            <li>Iron on low heat from the reverse side, avoiding direct heat on zari work.</li>
          </ul>
        )}

        {active === 'Ordering & Delivery' && (
          <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
            <li>Click &ldquo;Order on WhatsApp&rdquo; to connect directly with our Varanasi team.</li>
            <li>Request live photos or video previews before confirming your order.</li>
            <li>Dispatch timeline and shipping charges are confirmed directly on WhatsApp based on your pincode.</li>
          </ul>
        )}
      </div>
    </div>
  );
}
