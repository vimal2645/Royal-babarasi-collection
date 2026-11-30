// ============================================================
//  src/data/products.ts
//  Add / edit products here. images[0] = default, images[1] = hover swap.
//  Use picsum.photos URLs or swap for real CDN URLs later.
// ============================================================

export interface Product {
  id: string;
  slug: string;
  name: string;
  fabric: string;
  pattern: string;
  occasion: string[];
  color: string;
  price: number;
  originalPrice?: number;
  images: [string, string]; // [primary, hover]
  description: string;
  inStock: boolean;
  badge?: string; // e.g. "New", "Bestseller"
}

const IMG = (seed: number, w = 600, h = 800) =>
  `https://picsum.photos/seed/rb${seed}/${w}/${h}`;

export const products: Product[] = [
  {
    id: 'p001',
    slug: 'katan-silk-red-jaal',
    name: 'Crimson Katan Silk Jaal Saree',
    fabric: 'Katan Silk',
    pattern: 'Jaal',
    occasion: ['Wedding', 'Festive'],
    color: 'Red',
    price: 18500,
    originalPrice: 22000,
    images: [IMG(1), IMG(2)],
    description:
      'A regal Katan Silk saree adorned with an intricate all-over Jaal weave in pure zari. Perfect for weddings and grand occasions. Each piece is hand-woven by master artisans in Varanasi using traditional pit-loom techniques passed down through generations.',
    inStock: true,
    badge: 'Bestseller',
  },
  {
    id: 'p002',
    slug: 'georgette-gold-butta',
    name: 'Golden Hour Georgette Butta Saree',
    fabric: 'Georgette',
    pattern: 'Butta',
    occasion: ['Party', 'Festive'],
    color: 'Gold',
    price: 12800,
    images: [IMG(3), IMG(4)],
    description:
      'Lightweight Banarasi Georgette with scattered gold Butta motifs. The fine zari thread work catches light beautifully, making it ideal for evening events and festive gatherings.',
    inStock: true,
    badge: 'New',
  },
  {
    id: 'p003',
    slug: 'organza-ivory-floral',
    name: 'Ivory Organza Floral Zari Saree',
    fabric: 'Organza',
    pattern: 'Floral',
    occasion: ['Wedding', 'Party'],
    color: 'Ivory',
    price: 15200,
    images: [IMG(5), IMG(6)],
    description:
      'Sheer Banarasi Organza with delicate floral zari embroidery on the body and a rich brocade border. The ethereal translucency of Organza gives this saree an unmistakable bridal elegance.',
    inStock: true,
  },
  {
    id: 'p004',
    slug: 'tissue-silk-meenakari-blue',
    name: 'Royal Blue Tissue Meenakari Saree',
    fabric: 'Tissue Silk',
    pattern: 'Meenakari',
    occasion: ['Wedding', 'Puja'],
    color: 'Blue',
    price: 21000,
    originalPrice: 25000,
    images: [IMG(7), IMG(8)],
    description:
      'Luxurious Tissue Silk saree with vibrant Meenakari coloured zari motifs. The natural shimmer of Tissue Silk enhances the vivid hues of enamelled thread work, creating a mesmerizing effect.',
    inStock: true,
    badge: 'Bestseller',
  },
  {
    id: 'p005',
    slug: 'tanchoi-green-stripe',
    name: 'Forest Green Tanchoi Stripe Saree',
    fabric: 'Tanchoi',
    pattern: 'Stripe',
    occasion: ['Festive', 'Party'],
    color: 'Green',
    price: 9800,
    images: [IMG(9), IMG(10)],
    description:
      'Classic Tanchoi weave in a rich forest green with subtle gold stripe patterns. Known for its dense weave and lustrous surface, Tanchoi is a hallmark of Varanasi silk craftsmanship.',
    inStock: true,
  },
  {
    id: 'p006',
    slug: 'cutwork-cream-zari-border',
    name: 'Cream Cutwork Zari Border Saree',
    fabric: 'Cutwork',
    pattern: 'Zari Border',
    occasion: ['Puja', 'Festive'],
    color: 'Cream',
    price: 11500,
    images: [IMG(11), IMG(12)],
    description:
      'Elegantly crafted Cutwork Banarasi saree in soft cream with a wide, ornate gold zari border. The cutwork technique creates open lace-like patterns that are both intricate and breathtaking.',
    inStock: true,
    badge: 'New',
  },
  {
    id: 'p007',
    slug: 'shattir-maroon-brocade',
    name: 'Deep Maroon Shattir Brocade Saree',
    fabric: 'Shattir',
    pattern: 'Brocade',
    occasion: ['Wedding', 'Festive'],
    color: 'Maroon',
    price: 24500,
    images: [IMG(13), IMG(14)],
    description:
      'An opulent Shattir weave in deep maroon with heavy brocade patterns interlaced with gold and silver zari. This heirloom-quality saree is a celebration of Varanasi\'s finest weaving tradition.',
    inStock: true,
    badge: 'Bestseller',
  },
  {
    id: 'p008',
    slug: 'katan-silk-pink-handwork',
    name: 'Blush Pink Katan Silk Handwork Saree',
    fabric: 'Katan Silk',
    pattern: 'Handwork',
    occasion: ['Wedding', 'Party'],
    color: 'Pink',
    price: 19800,
    images: [IMG(15), IMG(16)],
    description:
      'Soft blush pink Katan Silk saree with hand-embroidered zari motifs scattered across the body. The saree combines traditional handloom weaving with skilled hand embroidery for an extraordinary finish.',
    inStock: true,
  },
  {
    id: 'p009',
    slug: 'georgette-purple-jaal',
    name: 'Plum Georgette All-Over Jaal Saree',
    fabric: 'Georgette',
    pattern: 'Jaal',
    occasion: ['Party', 'Festive'],
    color: 'Purple',
    price: 13900,
    images: [IMG(17), IMG(18)],
    description:
      'Rich plum Georgette saree with an all-over Jaal pattern in silver and gold zari. The drape of Georgette combined with the density of the Jaal weave creates a luxurious, fluid look.',
    inStock: true,
    badge: 'New',
  },
  {
    id: 'p010',
    slug: 'organza-saffron-check',
    name: 'Saffron Organza Check Weave Saree',
    fabric: 'Organza',
    pattern: 'Check',
    occasion: ['Puja', 'Festive'],
    color: 'Saffron',
    price: 10200,
    images: [IMG(19), IMG(20)],
    description:
      'Vibrant saffron Organza with a classic check weave accented in gold zari. This lightweight yet structured saree is ideal for daytime religious ceremonies and festive puja occasions.',
    inStock: true,
  },
  {
    id: 'p011',
    slug: 'tissue-silk-black-plain',
    name: 'Midnight Black Tissue Silk Plain Saree',
    fabric: 'Tissue Silk',
    pattern: 'Plain',
    occasion: ['Party', 'Wedding'],
    color: 'Black',
    price: 16700,
    originalPrice: 19000,
    images: [IMG(21), IMG(22)],
    description:
      'Understated elegance in midnight black Tissue Silk with a plain body and contrast gold zari border. The natural metallic sheen of Tissue Silk makes even this minimal design extraordinarily glamorous.',
    inStock: true,
  },
  {
    id: 'p012',
    slug: 'katan-silk-turquoise-floral',
    name: 'Turquoise Katan Silk Floral Saree',
    fabric: 'Katan Silk',
    pattern: 'Floral',
    occasion: ['Wedding', 'Festive'],
    color: 'Turquoise',
    price: 17300,
    images: [IMG(23), IMG(24)],
    description:
      'Striking turquoise Katan Silk with large floral zari motifs on the body and a contrasting pallu. The vivid colour and bold floral pattern make this saree a statement piece for special occasions.',
    inStock: true,
    badge: 'New',
  },
  {
    id: 'p013',
    slug: 'tanchoi-coral-meenakari',
    name: 'Coral Tanchoi Meenakari Saree',
    fabric: 'Tanchoi',
    pattern: 'Meenakari',
    occasion: ['Wedding', 'Party'],
    color: 'Coral',
    price: 14600,
    images: [IMG(25), IMG(26)],
    description:
      'Warm coral Tanchoi saree with Meenakari coloured zari detailing throughout. The vibrant enamel-like colours of Meenakari work stand out beautifully against the warm coral base.',
    inStock: false,
  },
  {
    id: 'p014',
    slug: 'cutwork-navy-butta',
    name: 'Navy Blue Cutwork Butta Saree',
    fabric: 'Cutwork',
    pattern: 'Butta',
    occasion: ['Puja', 'Festive'],
    color: 'Navy',
    price: 12100,
    images: [IMG(27), IMG(28)],
    description:
      'Deep navy Cutwork Banarasi saree with scattered gold Butta motifs. The open cutwork lattice on the border adds a delicate lacework texture to this otherwise bold and commanding colour.',
    inStock: true,
  },
  {
    id: 'p015',
    slug: 'shattir-mustard-stripe',
    name: 'Mustard Shattir Stripe Bridal Saree',
    fabric: 'Shattir',
    pattern: 'Stripe',
    occasion: ['Wedding'],
    color: 'Mustard',
    price: 28000,
    originalPrice: 32000,
    images: [IMG(29), IMG(30)],
    description:
      'Bridal-grade mustard Shattir saree with bold vertical stripe pattern woven in pure gold zari. The heavy weave, rich colour and generous pallu make this a perfect choice for the wedding ceremony.',
    inStock: true,
    badge: 'Bestseller',
  },
  {
    id: 'p016',
    slug: 'georgette-olive-handwork',
    name: 'Olive Georgette Handwork Saree',
    fabric: 'Georgette',
    pattern: 'Handwork',
    occasion: ['Party', 'Festive'],
    color: 'Olive',
    price: 11900,
    images: [IMG(31), IMG(32)],
    description:
      'Earthy olive Georgette saree with intricate hand-embroidered zari accents along the border and pallu. A sophisticated everyday saree that combines comfort with refined Banarasi artistry.',
    inStock: true,
  },
];

export const getProductBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);

export const getRelatedProducts = (product: Product, count = 4) =>
  products
    .filter((p) => p.id !== product.id && p.fabric === product.fabric)
    .slice(0, count)
    .concat(
      products
        .filter(
          (p) =>
            p.id !== product.id &&
            p.fabric !== product.fabric &&
            p.occasion.some((o) => product.occasion.includes(o))
        )
        .slice(0, Math.max(0, count - products.filter((p) => p.id !== product.id && p.fabric === product.fabric).length))
    );
