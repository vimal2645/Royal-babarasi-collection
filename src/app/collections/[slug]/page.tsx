import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { products } from '@/data/products';
import { getCategories, getColors, getFabrics, toSlug } from '@/data/collections';
import ProductCard from '@/components/ProductCard';
import CollectionFilters from '@/components/CollectionFilters';
import CollectionSort from '@/components/CollectionSort';

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    fabric?: string;
    color?: string;
    price?: string;
    sort?: string;
    page?: string;
  }>;
}

function resolveCollection(slug: string) {
  const categories = getCategories();
  const fabrics = getFabrics();

  if (slug === 'all') {
    return { title: 'All Products', items: products };
  }

  const category = categories.find((c) => c.slug === slug);
  if (category) {
    return {
      title: category.name,
      items: products.filter((p) => toSlug(p.category) === slug),
    };
  }

  const fabric = fabrics.find((f) => f.slug === slug);
  if (fabric) {
    return {
      title: fabric.name,
      items: products.filter((p) => p.fabric && toSlug(p.fabric) === slug),
    };
  }

  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const resolved = resolveCollection(slug);
  if (!resolved) return { title: 'Collection Not Found' };
  return {
    title: resolved.title,
    description: `Browse ${resolved.title} from Royal Banarsi Collection. Order directly on WhatsApp.`,
  };
}

export default async function CollectionPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  const resolved = resolveCollection(slug);
  if (!resolved) notFound();

  const categories = getCategories();
  const fabrics = getFabrics();
  const colors = getColors();
  const hasPrices = products.some((p) => p.price !== null);

  let filtered = resolved.items;
  if (sp.fabric) {
    filtered = filtered.filter((p) => p.fabric && toSlug(p.fabric) === sp.fabric);
  }
  if (sp.color) {
    filtered = filtered.filter((p) => toSlug(p.color) === sp.color);
  }
  if (hasPrices && sp.price) {
    if (sp.price === 'under-12000') {
      filtered = filtered.filter((p) => p.price !== null && p.price < 12000);
    } else if (sp.price === '12000-20000') {
      filtered = filtered.filter(
        (p) => p.price !== null && p.price >= 12000 && p.price <= 20000
      );
    } else if (sp.price === 'above-20000') {
      filtered = filtered.filter((p) => p.price !== null && p.price > 20000);
    }
  }

  if (sp.sort === 'name-asc') {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  } else if (sp.sort === 'price-asc') {
    filtered = [...filtered].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  } else if (sp.sort === 'price-desc') {
    filtered = [...filtered].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
  }

  const perPage = 12;
  const page = Math.max(1, Number(sp.page ?? 1));
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  const buildPageHref = (pageNum: number) => {
    const qs = new URLSearchParams();
    if (sp.fabric) qs.set('fabric', sp.fabric);
    if (sp.color) qs.set('color', sp.color);
    if (sp.price) qs.set('price', sp.price);
    if (sp.sort) qs.set('sort', sp.sort);
    qs.set('page', String(pageNum));
    return `/collections/${slug}?${qs.toString()}`;
  };

  return (
    <>
      {/* Clean gradient collection banner */}
      <div className="bg-gradient-to-r from-[#4b0911] via-[#6B0F1A] to-[#4b0911] text-white py-12 md:py-16 border-b-2 border-[#C9A24B]/40">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1 text-xs text-white/75 mb-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <span>Collections</span>
            <ChevronRight size={12} />
            <span className="text-white">{resolved.title}</span>
          </nav>
          <h1 className="font-playfair text-3xl md:text-4xl font-bold">{resolved.title}</h1>
          <p className="text-sm text-white/85 mt-2">
            {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-60 flex-shrink-0">
            <CollectionFilters
              currentSlug={slug}
              categories={categories}
              fabrics={fabrics}
              colors={colors}
              hasPrices={hasPrices}
              searchParams={sp}
            />
          </aside>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-600">
                Showing {paged.length} of {filtered.length}
              </p>
              <CollectionSort currentSort={sp.sort ?? ''} hasPrices={hasPrices} />
            </div>

            {paged.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5">
                {paged.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-500 bg-white rounded-xl border border-gray-100">
                <p className="text-lg font-medium text-[#1C1C1E]">No matching items found</p>
                <p className="text-sm mt-1 mb-4">Try clearing or adjusting your filters</p>
                <Link
                  href={`/collections/${slug}`}
                  className="inline-block bg-[#6B0F1A] text-white text-xs font-semibold px-5 py-2.5 rounded-lg"
                >
                  Reset Filters
                </Link>
              </div>
            )}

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
