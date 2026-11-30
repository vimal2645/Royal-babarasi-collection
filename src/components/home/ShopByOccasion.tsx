import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import { occasions } from '@/data/collections';

export default function ShopByOccasion() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading title="Shop by Occasion" subtitle="Dressed for every celebration, from sacred rituals to grand festivities" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {occasions.map((occasion) => (
            <Link
              key={occasion.slug}
              href={`/collections/${occasion.slug}`}
              className="group relative aspect-square rounded-2xl overflow-hidden"
            >
              <Image
                src={occasion.image}
                alt={occasion.name}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-0 right-0 text-center text-white">
                <p className="font-playfair text-lg md:text-xl font-bold">{occasion.name}</p>
                <p className="text-xs text-white/80 mt-1 hidden md:block">{occasion.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
