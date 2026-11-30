import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import { fabrics } from '@/data/collections';

export default function ShopByFabric() {
  return (
    <section className="py-16 md:py-20 bg-[#FFF8EE]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading title="Shop by Fabric" subtitle="Each weave tells a different story from the looms of Varanasi" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {fabrics.map((fabric) => (
            <Link
              key={fabric.slug}
              href={`/collections/${fabric.slug}`}
              className="group flex flex-col items-center gap-2 text-center"
            >
              <div className="relative w-full aspect-square rounded-xl overflow-hidden">
                <Image
                  src={fabric.image}
                  alt={fabric.name}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 14vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-400"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
              </div>
              <span className="text-xs md:text-sm font-semibold text-[#1C1C1E] group-hover:text-[#6B0F1A] transition-colors">
                {fabric.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
