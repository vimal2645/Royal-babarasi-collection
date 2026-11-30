import Image from 'next/image';
import Link from 'next/link';
import { Play } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { looks } from '@/data/collections';

export default function ShopTheLooks() {
  return (
    <section className="py-16 md:py-20 bg-[#FFF8EE]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading title="Shop the Looks" subtitle="Style inspiration — click to find the saree" />
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 md:grid md:grid-cols-5 md:overflow-visible">
          {looks.map((look) => (
            <Link
              key={look.id}
              href={`/products/${look.product}`}
              className="group relative flex-shrink-0 w-56 md:w-auto rounded-2xl overflow-hidden aspect-[3/4]"
            >
              <Image
                src={look.image}
                alt={look.title}
                fill
                sizes="(max-width: 768px) 224px, 20vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              {/* Play icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/40 transition-colors">
                  <Play size={18} className="text-white ml-0.5" fill="white" />
                </div>
              </div>

              {/* Title */}
              <div className="absolute bottom-4 left-0 right-0 text-center text-white px-3">
                <p className="font-playfair text-base font-bold leading-tight">{look.title}</p>
                <p className="text-xs text-white/80 mt-1 group-hover:text-white transition-colors">View Product →</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
