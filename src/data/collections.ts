// ============================================================
//  src/data/collections.ts
//  ALL categories, fabrics, and colours are derived dynamically
//  from src/data/products.ts — empty items never appear.
// ============================================================

import { products, type Product } from './products';

export interface DerivedCollection {
  slug: string;
  name: string;
  image: string;
  count: number;
}

export function toSlug(value: string): string {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function getCategories(): DerivedCollection[] {
  const map = new Map<string, Product[]>();
  for (const p of products) {
    const list = map.get(p.category) ?? [];
    list.push(p);
    map.set(p.category, list);
  }
  return Array.from(map.entries()).map(([name, items]) => ({
    slug: toSlug(name),
    name,
    image: items[0].images[0],
    count: items.length,
  }));
}

export function getFabrics(): DerivedCollection[] {
  const map = new Map<string, Product[]>();
  for (const p of products) {
    if (!p.fabric) continue;
    const list = map.get(p.fabric) ?? [];
    list.push(p);
    map.set(p.fabric, list);
  }
  return Array.from(map.entries()).map(([name, items]) => ({
    slug: toSlug(name),
    name,
    image: items[0].images[0],
    count: items.length,
  }));
}

export function getColors(): { slug: string; name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const p of products) {
    map.set(p.color, (map.get(p.color) ?? 0) + 1);
  }
  return Array.from(map.entries()).map(([name, count]) => ({
    slug: toSlug(name),
    name,
    count,
  }));
}

// Hero slides using real landscape photos from /public/optimized
export const heroSlides = [
  {
    id: 'hero-1',
    image: '/optimized/images/magenta-floral-brocade-1.webp',
    heading: 'Royal Banarsi Collection',
    subheading: 'Authentic Banarasi sarees & suits — handpicked weaves from Varanasi',
    cta: 'Explore Collection',
    href: '/collections/all',
  },
  {
    id: 'hero-2',
    image: '/optimized/images/wine-gold-meenakari.webp',
    heading: 'Meenakari & Mashroo Weaves',
    subheading: 'Rich zari borders and timeless craftsmanship — order directly on WhatsApp',
    cta: 'Shop Sarees',
    href: '/collections/sarees',
  },
  {
    id: 'hero-3',
    image: '/optimized/images/organza.webp',
    heading: 'Organza, Pure Silk & Suits',
    subheading: 'Message us for current pricing, colour options, and video previews',
    cta: 'View All Items',
    href: '/collections/all',
  },
];
