import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import { getCategories, getFabrics } from '@/data/collections';
import { getMediaMeta } from '@/data/media';

export default function ShopByCategory() {
  const categories = getCategories();
  const fabrics = getFabrics();

  if (categories.length === 0) return null;

  return (
    <section className="py-14 md:py-18 bg-[#FFF8EE]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          title="Shop by Category"
          subtitle="Browse our real Varanasi collection — categories update automatically from available stock"
        />

        <div
          className={`grid gap-5 max-w-4xl mx-auto ${
            categories.length === 1
              ? 'grid-cols-1 max-w-md'
              : categories.length === 2
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-2 md:grid-cols-3'
          }`}
        >
          {categories.map((cat) => {
            const meta = getMediaMeta(cat.image);
            return (
              <Link
                key={cat.slug}
                href={`/collections/${cat.slug}`}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  width={meta.width}
                  height={meta.height}
                  loading="lazy"
                  sizes="(max-width: 640px) 92vw, 420px"
                  placeholder={meta.blurDataURL ? 'blur' : 'empty'}
                  blurDataURL={meta.blurDataURL}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <h3 className="font-playfair text-2xl font-bold">{cat.name}</h3>
                    <p className="text-xs text-white/85 mt-0.5">
                      {cat.count} {cat.count === 1 ? 'item' : 'items'}
                    </p>
                  </div>
                  <span className="text-xs font-semibold bg-[#C9A24B] text-[#1C1C1E] px-3 py-1 rounded-full">
                    View →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Confirmed Fabrics derived dynamically */}
        {fabrics.length > 0 && (
          <div className="mt-10 text-center">
            <p className="text-xs font-semibold text-[#6B0F1A] uppercase tracking-wider mb-3">
              Browse Confirmed Fabrics
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {fabrics.map((fab) => (
                <Link
                  key={fab.slug}
                  href={`/collections/all?fabric=${fab.slug}`}
                  className="text-xs md:text-sm font-medium bg-white border border-[#C9A24B]/40 text-[#1C1C1E] hover:border-[#6B0F1A] hover:text-[#6B0F1A] px-4 py-2 rounded-full transition-colors"
                >
                  {fab.name} ({fab.count})
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
