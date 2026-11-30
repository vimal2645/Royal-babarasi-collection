// ============================================================
//  src/lib/whatsapp.ts
//  Central helper for all WhatsApp order links.
//  Pass a product object; it returns a ready-to-use href.
// ============================================================

import { siteConfig } from '@/config/site';
import type { Product } from '@/data/products';

export function getWhatsAppLink(product: Product, pageUrl?: string): string {
  const url =
    pageUrl ??
    `${siteConfig.siteUrl}/products/${product.slug}`;

  const price = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(product.price);

  const message =
    `Hello! I'd like to order the following:\n\n` +
    `*${product.name}*\n` +
    `Fabric: ${product.fabric}\n` +
    `Price: ${price}\n\n` +
    `Product link: ${url}\n\n` +
    `Please let me know about availability and delivery details. Thank you!`;

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppInquiryLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
