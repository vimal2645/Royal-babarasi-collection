import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { products } from '@/data/products';
import { fabrics, occasions, patterns } from '@/data/collections';
import ProductCard from '@/components/ProductCard';
import CollectionFilters from '@/components/CollectionFilters';
import CollectionSort from '@/components/CollectionSort';

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    fabric?: string;
    occasion?: string;
    color?: string;
    price?: string;
    sort?: string;
    page?: string;
  }>;
}

const slugToLabel: Record<string, string> = {
  all: 'All Sarees',
  'new-arrivals': 'New Arrivals',
  'katan-silk': 'Katan Silk',
  georgette: 'Georgette',
  organza: 'Organza',
  'tissue-silk': 'Tissue Silk',
  tissue: 'Tissue Silk',
  tanchoi: 'Tanchoi',
  cutwork: 'Cutwork',
  shattir: 'Shattir',
  wedding: 'Wedding',
  party: 'Party',
  puja: 'Puja',
  festive: 'Festive',
  bridal: 'Bridal',
  jaal: 'Jaal',
  butta: 'Butta',
  brocade: 'Brocade',
  meenakari: 'Meenakari',
  'zari-border': 'Zari Border',
  floral: 'Floral',
  stripe: 'Stripe',
  check: 'Check',
  plain: 'Plain',
  handwork: 'Handwork',
  geometric: 'Geometric',
  paisleys: 'Paisleys',
  'temple-border': 'Temple Border',
  kadhua: 'Kadhua',
};

function getProductsBySlug(slug: string) {
  if (slug === 'all') return products;
  if (slug === 'new-arrivals') {
    const news = products.filter((p) => p.badge === 'New');
    return news.length > 0 ? news.concat(products.filter((p) => p.badge !== 'New')) : products;
  }
  if (slug === 'bridal') {
    return products.filter((p) => p.occasion.map((o) => o.toLowerCase()).includes('wedding'));
  }

  const normalizedSlug = slug === 'tissue' ? 'tissue-silk' : slug;
  const fabric = fabrics.find((f) => f.slug === normalizedSlug);
  if (fabric) {
    return products.filter(
      (p) =>
        p.fabric.toLowerCase().replace(/\s+/g, '-') === normalizedSlug ||
        p.fabric === fabric.name
    );
  }

  const occasion = occasions.find((o) => o.slug === slug);
  if (occasion) {
    return products.filter((p) =>
      p.occasion.map((o) => o.toLowerCase()).includes(slug)
    );
  }

  const pattern = patterns.find((pt) => pt.slug === slug);
  if (pattern) {
    const matched = products.filter(
      (p) => p.pattern.toLowerCase().replace(/\s+/g, '-') === slug
    );
    return matched.length > 0 ? matched : products;
  }

  return products;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const label = slugToLabel[slug] ?? slug.replace(/-/g, ' ');
  return {
    title: `${label} Sarees`,
    description: `Shop authentic Banarasi ${label} sarees handwoven in Varanasi. Order directly via WhatsApp.`,
  };
}

export default async function CollectionPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  const label = slugToLabel[slug] ?? slug.replace(/-/g, ' ');
  const baseProducts = getProductsBySlug(slug);
  const availableColors = Array.from(new Set(products.map((p) => p.color)));

  let filtered = baseProducts;
  if (sp.fabric) {
    filtered = filtered.filter(
      (p) => p.fabric.toLowerCase().replace(/\s+/g, '-') === sp.fabric
    );
  }
  if (sp.occasion) {
    filtered = filtered.filter((p) =>
      p.occasion.map((o) => o.toLowerCase()).includes(sp.occasion!)
    );
  }
  if (sp.color) {
    filtered = filtered.filter((p) => p.color.toLowerCase() === sp.color);
  }
  if (sp.price === 'under-12000') {
    filtered = filtered.filter((p) => p.price < 12000);
  } else if (sp.price === '12000-20000') {
    filtered = filtered.filter((p) => p.price >= 12000 && p.price <= 20000);
  } else if (sp.price === 'above-20000') {
    filtered = filtered.filter((p) => p.price > 20000);
  }

  if (sp.sort === 'price-asc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sp.sort === 'price-desc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  const perPage = 9;
  const page = Math.max(1, Number(sp.page ?? 1));
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  const buildPageHref = (pageNum: number) => {
    const qs = new URLSearchParams();
    if (sp.fabric) qs.set('fabric', sp.fabric);
    if (sp.occasion) qs.set('occasion', sp.occasion);
    if (sp.color) qs.set('color', sp.color);
    if (sp.price) qs.set('price', sp.price);
    if (sp.sort) qs.set('sort', sp.sort);
    qs.set('page', String(pageNum));
    return `/collections/${slug}?${qs.toString()}`;
  };

  return (
    <>
      {/* Banner */}
      <div className="relative h-48 md:h-64 overflow-hidden">
        <Image
          src={`https://picsum.photos/seed/col_${slug}/1400/400`}
          alt={`${label} Banarasi Sarees`}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-black/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-white/75 mb-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <span>Collections</span>
            <ChevronRight size={12} />
            <span className="text-white">{label}</span>
          </nav>
          <h1 className="font-playfair text-3xl md:text-4xl font-bold capitalize">{label} Sarees</h1>
          <p className="text-sm text-white/85 mt-2">{filtered.length} styles</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar filters */}
          <aside className="lg:w-60 flex-shrink-0">
            <CollectionFilters
              currentSlug={slug}
              availableColors={availableColors}
              searchParams={sp}
            />
          </aside>

          {/* Product grid */}
          <div className="flex-1">
            {/* Sort bar */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-600">{filtered.length} products</p>
              <CollectionSort currentSort={sp.sort ?? ''} />
            </div>

            {paged.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5">
                {paged.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-500 bg-white rounded-xl border border-gray-100">
                <p className="text-lg font-medium text-[#1C1C1E]">No sarees found</p>
                <p className="text-sm mt-1 mb-4">Try clearing or adjusting your filters</p>
                <Link
                  href={`/collections/${slug}`}
                  className="inline-block bg-[#6B0F1A] text-white text-xs font-semibold px-5 py-2.5 rounded-lg"
                >
                  Reset Filters
                </Link>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-10">
                {Array.from({ length: totalPages }).map((_, i) => {
                  const p = i + 1;
                  return (
                    <Link
                      key={p}
                      href={buildPageHref(p)}
                      className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
                        p === safePage
                          ? 'bg-[#6B0F1A] text-white'
                          : 'bg-white border border-gray-200 hover:border-[#6B0F1A] text-gray-700'
                      }`}
                    >
                      {p}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
