'use client';

import { useState } from 'react';
import type { Product } from '@/data/products';

interface Props { product: Product; }

const tabs = ['Description', 'Care Instructions', 'Shipping & Returns'] as const;

export default function ProductTabs({ product }: Props) {
  const [active, setActive] = useState<typeof tabs[number]>('Description');

  return (
    <div className="border-t border-gray-200">
      {/* Tab headers */}
      <div className="flex gap-0 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-5 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              active === tab
                ? 'border-[#6B0F1A] text-[#6B0F1A]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="py-6 max-w-2xl text-sm text-gray-700 leading-relaxed">
        {active === 'Description' && (
          <div>
            <p className="mb-3">{product.description}</p>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li>Fabric: {product.fabric}</li>
              <li>Pattern / Weave: {product.pattern}</li>
              <li>Colour: {product.color}</li>
              <li>Occasions: {product.occasion.join(', ')}</li>
              <li>Handloom woven by master artisans in Varanasi</li>
              <li>Pure zari thread work (gold / silver)</li>
              <li>Blouse piece included</li>
              <li>Length: Approximately 5.5 metres (saree) + 0.8 metre (blouse piece)</li>
            </ul>
          </div>
        )}
        {active === 'Care Instructions' && (
          <div className="space-y-3">
            <p>Banarasi silk sarees are delicate heirlooms that deserve gentle care. Please follow these guidelines to preserve the beauty of your saree for generations:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
              <li>Dry clean only. Avoid machine washing or hand washing.</li>
              <li>Store in a soft muslin cloth — never in plastic bags.</li>
              <li>Keep away from direct sunlight to prevent colour fading.</li>
              <li>Use a cool iron on the reverse side only. Do not iron the zari directly.</li>
              <li>Air the saree every few months to prevent moisture buildup.</li>
              <li>Keep neem leaves or cedar balls in storage to repel insects naturally.</li>
              <li>Avoid contact with perfume, deodorant and hairspray while wearing.</li>
            </ul>
          </div>
        )}
        {active === 'Shipping & Returns' && (
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Shipping</h3>
              <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                <li>Free shipping on all orders above ₹999 across India.</li>
                <li>Orders are dispatched within 1–2 business days from Varanasi.</li>
                <li>Domestic delivery in 3–6 business days via trusted couriers.</li>
                <li>International shipping available — contact us on WhatsApp for rates.</li>
                <li>You will receive a tracking link once your order is dispatched.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Returns</h3>
              <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                <li>Returns accepted within 7 days of delivery.</li>
                <li>Item must be unused, unworn and in original packaging with tags intact.</li>
                <li>Initiate a return by messaging us on WhatsApp with your order details and photos.</li>
                <li>Refunds are processed within 5–7 business days after we receive the returned item.</li>
                <li>Custom or made-to-order sarees are non-refundable.</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
