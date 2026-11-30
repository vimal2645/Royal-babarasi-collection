import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import ProductCard from '@/components/ProductCard';
import Carousel from '@/components/Carousel';
import { products } from '@/data/products';

export default function NewArrivals() {
  const newArrivals = products
    .filter((p) => p.badge === 'New')
    .concat(products.filter((p) => p.badge !== 'New'))
    .slice(0, 8);

  return (
    <section className="py-16 md:py-20 bg-[#FFF8EE]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          title="New Arrivals"
          subtitle="Fresh from the looms of Varanasi — just added to our collection"
          action={
            <Link
              href="/collections/new-arrivals"
              className="text-sm font-semibold text-[#6B0F1A] border-b border-[#6B0F1A] hover:opacity-70 transition-opacity whitespace-nowrap"
            >
              View All →
            </Link>
          }
        />
        <Carousel gap={20} peek>
          {newArrivals.map((product) => (
            <div key={product.id} className="w-[220px] sm:w-[250px] lg:w-[285px]">
              <ProductCard product={product} />
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
