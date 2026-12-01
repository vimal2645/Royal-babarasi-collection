'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';

export default function CollectionSort({
  currentSort = '',
  hasPrices = false,
}: {
  currentSort?: string;
  hasPrices?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set('sort', value);
    } else {
      params.delete('sort');
    }
    params.delete('page');
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  return (
    <select
      aria-label="Sort products"
      value={currentSort}
      onChange={(e) => handleChange(e.target.value)}
      className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:border-[#6B0F1A]"
    >
      <option value="">Sort: Featured</option>
      <option value="name-asc">Name: A to Z</option>
      {hasPrices && <option value="price-asc">Price: Low to High</option>}
      {hasPrices && <option value="price-desc">Price: High to Low</option>}
    </select>
  );
}
