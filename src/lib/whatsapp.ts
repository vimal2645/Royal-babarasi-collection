// ============================================================
//  src/lib/whatsapp.ts
//  Central helper for all WhatsApp order links and price formatting.
// ============================================================

import { siteConfig } from '@/config/site';
import type { Product } from '@/data/products';

export function formatPrice(price: number | null): string {
  if (price === null) return 'Price on WhatsApp';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

export function getWhatsAppLink(
  product: Pick<Product, 'slug' | 'name' | 'category' | 'fabric' | 'color' | 'price'>,
  pageUrl?: string
): string {
  const url = pageUrl ?? `${siteConfig.siteUrl}/products/${product.slug}`;
  const priceText = product.price !== null ? formatPrice(product.price) : 'Please share price';

  const lines = [
    "Hello! I'm interested in ordering:",
    '',
    `*${product.name}*`,
    `Category: ${product.category}`,
    ...(product.fabric ? [`Fabric: ${product.fabric}`] : []),
    `Colour: ${product.color}`,
    `Price: ${priceText}`,
    '',
    `Product link: ${url}`,
    '',
    'Please share availability and details. Thank you!',
  ];

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function getWhatsAppInquiryLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
