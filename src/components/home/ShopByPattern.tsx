import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import { patterns } from '@/data/collections';

export default function ShopByPattern() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading title="Shop by Pattern" subtitle="Every motif carries a tradition — find your weave" />
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 md:grid md:grid-cols-7 md:overflow-visible">
          {patterns.map((pattern) => (
            <Link
              key={pattern.slug}
              href={`/collections/${pattern.slug}`}
              className="group flex-shrink-0 flex flex-col items-center gap-2 text-center w-20 md:w-auto"
            >
              <div className="w-16 h-16 md:w-full md:aspect-square rounded-xl overflow-hidden border-2 border-transparent group-hover:border-[#C9A24B] transition-colors">
                <Image
                  src={pattern.image}
                  alt={pattern.name}
                  width={120}
                  height={120}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="text-[11px] md:text-xs font-medium text-gray-700 group-hover:text-[#6B0F1A] group-hover:font-semibold transition-colors leading-tight">
                {pattern.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
