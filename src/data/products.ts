// ============================================================
//  src/data/products.ts
//  100% real catalog built from /public/assets (optimized to /public/optimized).
//  Adding, editing, or removing items here automatically updates
//  categories, filters, navigation, and collection pages.
// ============================================================

export interface ProductVideo {
  src: string;
  poster: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: 'Sarees' | 'Suits' | string;
  fabric: string | null;
  color: string;
  price: number | null;
  images: string[];
  videos?: ProductVideo[];
  description: string | null;
  inStock: boolean;
  needsReview: boolean;
  sourceFiles: string[];
  reviewNote?: string;
}

export const products: Product[] = [
  {
    id: 'rb-01',
    slug: 'mashroo-booti',
    name: 'Mashroo Booti',
    category: 'Sarees',
    fabric: 'Mashroo Silk',
    color: 'Maroon',
    price: null,
    images: ['/optimized/images/mashroo-booti.webp'],
    description: null,
    inStock: true,
    needsReview: false,
    sourceFiles: ['Mashroo booti.jpg'],
    reviewNote: 'Photo shows maroon saree with orange, yellow, ochre & teal colour options.',
  },
  {
    id: 'rb-02',
    slug: 'mashroo-katan',
    name: 'Mashroo Katan',
    category: 'Sarees',
    fabric: 'Mashroo Katan',
    color: 'Sky Blue',
    price: null,
    images: ['/optimized/images/mashroo-katan.webp'],
    description: null,
    inStock: true,
    needsReview: false,
    sourceFiles: ['Mashroo katan.jpg', 'WhatsApp Image 2026-12-01 at 6.26.32 PM.jpeg'],
  },
  {
    id: 'rb-03',
    slug: 'mashroo-meena',
    name: 'Mashroo Meena',
    category: 'Sarees',
    fabric: 'Mashroo Silk',
    color: 'Black',
    price: null,
    images: ['/optimized/images/mashroo-meena.webp'],
    description: null,
    inStock: true,
    needsReview: false,
    sourceFiles: ['Mashroo meena.jpeg'],
  },
  {
    id: 'rb-04',
    slug: 'organza',
    name: 'Organza',
    category: 'Sarees',
    fabric: 'Organza',
    color: 'Royal Blue',
    price: null,
    images: ['/optimized/images/organza.webp'],
    description: null,
    inStock: true,
    needsReview: false,
    sourceFiles: ['organza.jpg', 'WhatsApp Image 2026-12-01 at 6.26.37 PM.jpeg'],
  },
  {
    id: 'rb-05',
    slug: 'pure-silk',
    name: 'Pure Silk',
    category: 'Sarees',
    fabric: 'Pure Silk',
    color: 'Orange',
    price: null,
    images: ['/optimized/images/pure-silk.webp'],
    videos: [
      {
        src: '/optimized/videos/pure-silk.mp4',
        poster: '/optimized/posters/pure-silk-video.webp',
      },
    ],
    description: null,
    inStock: true,
    needsReview: false,
    sourceFiles: ['pure silk.jpeg', 'WhatsApp Video 2026-12-01 at 6.19.29 PM.mp4'],
    reviewNote: 'Photo also shows red, pink, and green colour options.',
  },
  {
    id: 'rb-06',
    slug: 'semi-silk-banarasi-suit',
    name: 'Semi Silk Banarasi Suit',
    category: 'Suits',
    fabric: 'Semi Silk',
    color: 'Black',
    price: null,
    images: ['/optimized/images/semi-silk-banarasi-suit.webp'],
    videos: [
      {
        src: '/optimized/videos/semi-silk-banarasi-suit.mp4',
        poster: '/optimized/posters/semi-silk-banarasi-suit-video.webp',
      },
    ],
    description: null,
    inStock: true,
    needsReview: false,
    sourceFiles: ['Semi silk Banarasi suit.jpg', 'WhatsApp Video 2026-12-01 at 6.19.31 PM.mp4'],
    reviewNote: 'Photo includes maroon, green, and beige dupatta/fabric options.',
  },
  {
    id: 'rb-07',
    slug: 'tanchui',
    name: 'Tanchui',
    category: 'Sarees',
    fabric: 'Tanchoi',
    color: 'Pink',
    price: null,
    images: ['/optimized/images/tanchui.webp'],
    description: null,
    inStock: true,
    needsReview: false,
    sourceFiles: ['Tanchui.jpeg'],
    reviewNote: 'Photo shows pink saree with blue, rust, terracotta & peach colour options.',
  },
  {
    id: 'rb-08',
    slug: 'yellow-floral-silk-saree',
    name: 'Yellow Floral Silk Saree',
    category: 'Sarees',
    fabric: 'Silk',
    color: 'Yellow',
    price: null,
    images: [
      '/optimized/images/yellow-floral-silk-2.webp',
      '/optimized/images/yellow-floral-silk-1.webp',
    ],
    description: null,
    inStock: true,
    needsReview: true,
    sourceFiles: ['silk1.jpeg', 'silk2.jpeg', 'WhatsApp Image 2026-12-01 at 6.26.36 PM.jpeg'],
    reviewNote: 'Named generically as silk1/silk2 — confirm exact weave name & price with client.',
  },
  {
    id: 'rb-09',
    slug: 'magenta-floral-meenakari-saree',
    name: 'Magenta Floral Meenakari Saree',
    category: 'Sarees',
    fabric: null,
    color: 'Magenta',
    price: null,
    images: [
      '/optimized/images/magenta-floral-brocade-1.webp',
      '/optimized/images/magenta-floral-brocade-2.webp',
    ],
    videos: [
      {
        src: '/optimized/videos/magenta-floral-brocade.mp4',
        poster: '/optimized/posters/magenta-floral-brocade-video.webp',
      },
    ],
    description: null,
    inStock: true,
    needsReview: true,
    sourceFiles: [
      'WhatsApp Image 2026-12-01 at 6.24.25 PM.jpeg',
      'WhatsApp Image 2026-12-01 at 6.26.24 PM.jpeg',
      'WhatsApp Video 2026-12-01 at 6.24.19 PM.mp4',
    ],
    reviewNote: 'Unnamed WhatsApp assets — confirm product name, fabric, and price.',
  },
  {
    id: 'rb-10',
    slug: 'wine-gold-floral-meenakari-saree',
    name: 'Wine & Gold Floral Meenakari Saree',
    category: 'Sarees',
    fabric: null,
    color: 'Wine',
    price: null,
    images: [
      '/optimized/images/wine-gold-meenakari.webp',
      '/optimized/posters/wine-gold-meenakari-variants.webp',
    ],
    videos: [
      {
        src: '/optimized/videos/wine-gold-meenakari-variants.mp4',
        poster: '/optimized/posters/wine-gold-meenakari-variants.webp',
      },
      {
        src: '/optimized/videos/wine-gold-meenakari-detail.mp4',
        poster: '/optimized/posters/wine-gold-meenakari-detail.webp',
      },
    ],
    description: null,
    inStock: true,
    needsReview: true,
    sourceFiles: [
      'WhatsApp Image 2026-12-01 at 6.26.26 PM.jpeg',
      'WhatsApp Video 2026-12-01 at 6.19.28 PM.mp4',
      'WhatsApp Video 2026-12-01 at 6.26.34 PM.mp4',
    ],
    reviewNote: 'Unnamed WhatsApp assets — confirm product name, fabric, and price.',
  },
  {
    id: 'rb-11',
    slug: 'pink-teal-contrast-banarasi-saree',
    name: 'Pink & Teal Contrast Banarasi Saree',
    category: 'Sarees',
    fabric: null,
    color: 'Pink & Teal',
    price: null,
    images: ['/optimized/images/pink-teal-contrast.webp'],
    videos: [
      {
        src: '/optimized/videos/pink-teal-contrast.mp4',
        poster: '/optimized/posters/pink-teal-contrast-video.webp',
      },
    ],
    description: null,
    inStock: true,
    needsReview: true,
    sourceFiles: [
      'WhatsApp Image 2026-12-01 at 6.26.36 PM (1).jpeg',
      'WhatsApp Video 2026-12-01 at 6.26.35 PM.mp4',
    ],
    reviewNote: 'Unnamed WhatsApp assets — confirm product name, fabric, and price.',
  },
  {
    id: 'rb-12',
    slug: 'rust-orange-paisley-zari-saree',
    name: 'Rust Orange Paisley Zari Saree',
    category: 'Sarees',
    fabric: null,
    color: 'Rust Orange',
    price: null,
    images: ['/optimized/images/rust-orange-paisley.webp'],
    description: null,
    inStock: true,
    needsReview: true,
    sourceFiles: ['WhatsApp Image 2026-12-01 at 6.24.29 PM.jpeg'],
    reviewNote: 'Unnamed WhatsApp image — confirm product name, fabric, and price.',
  },
  {
    id: 'rb-13',
    slug: 'olive-green-zari-booti-saree',
    name: 'Olive Green Zari Booti Saree',
    category: 'Sarees',
    fabric: null,
    color: 'Olive Green',
    price: null,
    images: ['/optimized/images/olive-green-booti.webp'],
    description: null,
    inStock: true,
    needsReview: true,
    sourceFiles: ['WhatsApp Image 2026-12-01 at 6.26.31 PM.jpeg'],
    reviewNote: 'Unnamed WhatsApp image — confirm product name, fabric, and price.',
  },
  {
    id: 'rb-14',
    slug: 'brown-magenta-contrast-banarasi-saree',
    name: 'Brown & Magenta Contrast Banarasi Saree',
    category: 'Sarees',
    fabric: null,
    color: 'Brown',
    price: null,
    images: ['/optimized/images/brown-pink-border.webp'],
    description: null,
    inStock: true,
    needsReview: true,
    sourceFiles: ['WhatsApp Image 2026-12-01 at 6.26.35 PM.jpeg'],
    reviewNote: 'Unnamed WhatsApp image — confirm product name, fabric, and price.',
  },
  {
    id: 'rb-15',
    slug: 'purple-green-jaal-banarasi-saree',
    name: 'Purple & Green Jaal Banarasi Saree',
    category: 'Sarees',
    fabric: null,
    color: 'Purple & Green',
    price: null,
    images: ['/optimized/posters/purple-green-jaal.webp'],
    videos: [
      {
        src: '/optimized/videos/purple-green-jaal.mp4',
        poster: '/optimized/posters/purple-green-jaal.webp',
      },
    ],
    description: null,
    inStock: true,
    needsReview: true,
    sourceFiles: ['WhatsApp Video 2026-12-01 at 6.19.30 PM.mp4'],
    reviewNote: 'Video-only WhatsApp item (poster generated) — confirm name, fabric & price.',
  },
  {
    id: 'rb-16',
    slug: 'crimson-red-jaal-meenakari-saree',
    name: 'Crimson Red Jaal Meenakari Saree',
    category: 'Sarees',
    fabric: null,
    color: 'Red',
    price: null,
    images: ['/optimized/posters/crimson-red-jaal.webp'],
    videos: [
      {
        src: '/optimized/videos/crimson-red-jaal.mp4',
        poster: '/optimized/posters/crimson-red-jaal.webp',
      },
    ],
    description: null,
    inStock: true,
    needsReview: true,
    sourceFiles: ['WhatsApp Video 2026-12-01 at 6.24.20 PM.mp4'],
    reviewNote: 'Video-only WhatsApp item (poster generated) — confirm name, fabric & price.',
  },
  {
    id: 'rb-17',
    slug: 'peacock-blue-floral-booti-saree',
    name: 'Peacock Blue Floral Booti Saree',
    category: 'Sarees',
    fabric: null,
    color: 'Blue',
    price: null,
    images: ['/optimized/posters/peacock-blue-booti.webp'],
    videos: [
      {
        src: '/optimized/videos/peacock-blue-booti.mp4',
        poster: '/optimized/posters/peacock-blue-booti.webp',
      },
    ],
    description: null,
    inStock: true,
    needsReview: true,
    sourceFiles: ['WhatsApp Video 2026-12-01 at 6.26.33 PM.mp4'],
    reviewNote: 'Video-only WhatsApp item (poster generated) — confirm name, fabric & price.',
  },
  {
    id: 'rb-18',
    slug: 'black-polka-booti-silk-saree',
    name: 'Black Polka Booti Silk Saree',
    category: 'Sarees',
    fabric: null,
    color: 'Black',
    price: null,
    images: ['/optimized/posters/black-polka-booti.webp'],
    videos: [
      {
        src: '/optimized/videos/black-polka-booti.mp4',
        poster: '/optimized/posters/black-polka-booti.webp',
      },
    ],
    description: null,
    inStock: true,
    needsReview: true,
    sourceFiles: ['WhatsApp Video 2026-12-01 at 6.26.34 PM (1).mp4'],
    reviewNote: 'Video-only WhatsApp item (shows blue, orange & maroon variants) — confirm name, fabric & price.',
  },
];

export const getProductBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);

export const getRelatedProducts = (product: Product, count = 4) => {
  const sameCategory = products.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = products.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  return sameCategory.concat(others).slice(0, count);
};
