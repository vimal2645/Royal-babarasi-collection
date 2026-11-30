// ============================================================
//  src/data/collections.ts
//  Defines fabrics, occasions and patterns used throughout the site.
// ============================================================

export interface FabricCollection {
  slug: string;
  name: string;
  description: string;
  image: string; // picsum seed
  productCount?: number;
}

export interface OccasionCollection {
  slug: string;
  name: string;
  description: string;
  image: string;
}

export interface Pattern {
  slug: string;
  name: string;
  image: string;
}

const IMG = (seed: number, w = 400, h = 500) =>
  `https://picsum.photos/seed/rb_col${seed}/${w}/${h}`;

export const fabrics: FabricCollection[] = [
  {
    slug: 'katan-silk',
    name: 'Katan Silk',
    description: 'The purest form of Banarasi silk — tightly woven, heavy and lustrous.',
    image: IMG(1),
  },
  {
    slug: 'georgette',
    name: 'Georgette',
    description: 'Lightweight and fluid, perfect for all-day wear with Banarasi zari.',
    image: IMG(2),
  },
  {
    slug: 'organza',
    name: 'Organza',
    description: 'Sheer and crisp with a natural shimmer, ideal for bridal trousseau.',
    image: IMG(3),
  },
  {
    slug: 'tissue-silk',
    name: 'Tissue Silk',
    description: 'Metallic-weft silk that catches every ray of light with a golden glow.',
    image: IMG(4),
  },
  {
    slug: 'tanchoi',
    name: 'Tanchoi',
    description: 'Dense, satin-like surface with coloured silk weft floats — a Varanasi classic.',
    image: IMG(5),
  },
  {
    slug: 'cutwork',
    name: 'Cutwork',
    description: 'Open lace-like patterns created by cutting weft threads — intricate and rare.',
    image: IMG(6),
  },
  {
    slug: 'shattir',
    name: 'Shattir',
    description: 'The heaviest Banarasi weave — opulent brocade with pure gold and silver zari.',
    image: IMG(7),
  },
];

export const occasions: OccasionCollection[] = [
  {
    slug: 'wedding',
    name: 'Wedding',
    description: 'Bridal and ceremonial sarees for the most special day.',
    image: IMG(10, 500, 500),
  },
  {
    slug: 'party',
    name: 'Party',
    description: 'Glamorous sarees that command every room you enter.',
    image: IMG(11, 500, 500),
  },
  {
    slug: 'puja',
    name: 'Puja',
    description: 'Devotional elegance — traditional weaves for auspicious occasions.',
    image: IMG(12, 500, 500),
  },
  {
    slug: 'festive',
    name: 'Festive',
    description: 'Vibrant and celebratory — for Diwali, Dussehra and every joyful moment.',
    image: IMG(13, 500, 500),
  },
];

export const patterns: Pattern[] = [
  { slug: 'jaal', name: 'Jaal', image: IMG(20, 200, 200) },
  { slug: 'butta', name: 'Butta', image: IMG(21, 200, 200) },
  { slug: 'brocade', name: 'Brocade', image: IMG(22, 200, 200) },
  { slug: 'meenakari', name: 'Meenakari', image: IMG(23, 200, 200) },
  { slug: 'zari-border', name: 'Zari Border', image: IMG(24, 200, 200) },
  { slug: 'floral', name: 'Floral', image: IMG(25, 200, 200) },
  { slug: 'stripe', name: 'Stripe', image: IMG(26, 200, 200) },
  { slug: 'check', name: 'Check', image: IMG(27, 200, 200) },
  { slug: 'plain', name: 'Plain', image: IMG(28, 200, 200) },
  { slug: 'handwork', name: 'Handwork', image: IMG(29, 200, 200) },
  { slug: 'geometric', name: 'Geometric', image: IMG(30, 200, 200) },
  { slug: 'paisleys', name: 'Paisleys', image: IMG(31, 200, 200) },
  { slug: 'temple-border', name: 'Temple Border', image: IMG(32, 200, 200) },
  { slug: 'kadhua', name: 'Kadhua', image: IMG(33, 200, 200) },
];

// Shop the Looks editorial cards
export const looks = [
  { id: 'l1', title: 'The Bridal Dawn', product: 'katan-silk-red-jaal', image: IMG(40, 300, 420) },
  { id: 'l2', title: 'Evening Royale', product: 'tissue-silk-meenakari-blue', image: IMG(41, 300, 420) },
  { id: 'l3', title: 'Garden Party', product: 'georgette-gold-butta', image: IMG(42, 300, 420) },
  { id: 'l4', title: 'Puja Mornings', product: 'cutwork-cream-zari-border', image: IMG(43, 300, 420) },
  { id: 'l5', title: 'The Heritage Look', product: 'shattir-maroon-brocade', image: IMG(44, 300, 420) },
];
