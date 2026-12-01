'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SlidersHorizontal, X } from 'lucide-react';
import type { DerivedCollection } from '@/data/collections';

interface SearchFilters {
  category?: string;
  fabric?: string;
  color?: string;
  price?: string;
  sort?: string;
  page?: string;
}

interface Props {
  currentSlug: string;
  categories: DerivedCollection[];
  fabrics: DerivedCollection[];
  colors: { slug: string; name: string; count: number }[];
  hasPrices: boolean;
  searchParams: SearchFilters;
}

const priceRanges = [
  { slug: 'under-12000', label: 'Under ₹12,000' },
  { slug: '12000-20000', label: '₹12,000 – ₹20,000' },
  { slug: 'above-20000', label: 'Above ₹20,000' },
];

function FilterContent({
  currentSlug,
  categories,
  fabrics,
  colors,
  hasPrices,
  searchParams,
  onSelect,
}: Props & { onSelect?: () => void }) {
  const buildUrl = (key: string, value: string) => {
    const sp = new URLSearchParams();
    if (key !== 'fabric' && searchParams.fabric) sp.set('fabric', searchParams.fabric);
    if (key !== 'color' && searchParams.color) sp.set('color', searchParams.color);
    if (key !== 'price' && searchParams.price) sp.set('price', searchParams.price);
    if (searchParams.sort) sp.set('sort', searchParams.sort);
    if (value) sp.set(key, value);
    const qs = sp.toString();
    return qs ? `/collections/${currentSlug}?${qs}` : `/collections/${currentSlug}`;
  };

  const hasFilters = Boolean(
    searchParams.fabric || searchParams.color || searchParams.price
  );

  return (
    <div className="space-y-6">
      {hasFilters && (
        <Link
          href={`/collections/${currentSlug}`}
          onClick={onSelect}
          className="inline-block text-xs font-semibold text-[#6B0F1A] underline"
        >
          Clear all filters
        </Link>
      )}

      {/* Categories derived from data */}
      {categories.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold text-[#6B0F1A] uppercase tracking-wider mb-3">
            Category
          </h3>
          <ul className="space-y-1.5">
            <li>
              <Link
                href="/collections/all"
                onClick={onSelect}
                className={`text-sm block py-1 hover:text-[#6B0F1A] transition-colors ${
                  currentSlug === 'all' ? 'text-[#6B0F1A] font-semibold' : 'text-gray-700'
                }`}
              >
                All Products
              </Link>
            </li>
            {categories.map((c) => {
              const active = currentSlug === c.slug;
              return (
                <li key={c.slug}>
                  <Link
                    href={`/collections/${c.slug}`}
                    onClick={onSelect}
                    className={`text-sm flex items-center justify-between py-1 hover:text-[#6B0F1A] transition-colors ${
                      active ? 'text-[#6B0F1A] font-semibold' : 'text-gray-700'
                    }`}
                  >
                    <span>{c.name}</span>
                    <span className="text-xs text-gray-500">({c.count})</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Fabrics derived dynamically from non-null product fabrics */}
      {fabrics.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold text-[#6B0F1A] uppercase tracking-wider mb-3">
            Fabric
          </h3>
          <ul className="space-y-1.5">
            {fabrics.map((f) => {
              const active = searchParams.fabric === f.slug;
              return (
                <li key={f.slug}>
                  <Link
                    href={buildUrl('fabric', active ? '' : f.slug)}
                    onClick={onSelect}
                    className={`text-sm flex items-center justify-between py-1 hover:text-[#6B0F1A] transition-colors ${
                      active ? 'text-[#6B0F1A] font-semibold' : 'text-gray-700'
                    }`}
                  >
                    <span>{active ? `✓ ${f.name}` : f.name}</span>
                    <span className="text-xs text-gray-500">({f.count})</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Colors derived dynamically from products */}
      {colors.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold text-[#6B0F1A] uppercase tracking-wider mb-3">
            Colour
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {colors.map((color) => {
              const active = searchParams.color === color.slug;
              return (
                <Link
                  key={color.slug}
                  href={buildUrl('color', active ? '' : color.slug)}
                  onClick={onSelect}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                    active
                      ? 'bg-[#6B0F1A] text-white border-[#6B0F1A]'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-[#6B0F1A]'
                  }`}
                >
                  {color.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Price filter only shown when at least one product has a numeric price */}
      {hasPrices && (
        <div>
          <h3 className="text-xs font-semibold text-[#6B0F1A] uppercase tracking-wider mb-3">
            Price
          </h3>
          <ul className="space-y-1.5">
            {priceRanges.map((range) => {
              const active = searchParams.price === range.slug;
              return (
                <li key={range.slug}>
                  <Link
                    href={buildUrl('price', active ? '' : range.slug)}
                    onClick={onSelect}
                    className={`text-sm block py-1 hover:text-[#6B0F1A] transition-colors ${
                      active ? 'text-[#6B0F1A] font-semibold' : 'text-gray-700'
                    }`}
                  >
                    {active ? `✓ ${range.label}` : range.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function CollectionFilters(props: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasFilters = Boolean(
    props.searchParams.fabric || props.searchParams.color || props.searchParams.price
  );

  return (
    <>
      <div className="lg:hidden mb-2">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="inline-flex items-center gap-2 border border-gray-300 bg-white px-4 py-2 rounded-lg text-sm font-medium text-[#1C1C1E]"
        >
          <SlidersHorizontal size={15} />
          Filters
          {hasFilters && <span className="w-2 h-2 rounded-full bg-[#6B0F1A]" />}
        </button>
      </div>

      <div className="hidden lg:block bg-white rounded-xl p-5 border border-gray-100 shadow-xs">
        <FilterContent {...props} />
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-[#FFF8EE] h-full overflow-y-auto p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-[#C9A24B]/30">
              <span className="font-playfair text-lg font-bold text-[#6B0F1A]">Filters</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close filters"
              >
                <X size={20} className="text-[#6B0F1A]" />
              </button>
            </div>
            <FilterContent {...props} onSelect={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
