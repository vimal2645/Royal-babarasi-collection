import dynamic from 'next/dynamic';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

const Carousel = dynamic(() => import('@/components/Carousel'));

export default function NewArrivals() {
  if (products.length === 0) return null;

  const namedProducts = products.filter((p) => !p.needsReview);
  const additionalProducts = products.filter((p) => p.needsReview);

  return (
    <section className="py-14 md:py-18 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-14">
        {/* Featured Named Collection Carousel */}
        {namedProducts.length > 0 && (
          <div>
            <SectionHeading
              title="Signature Banarasi Weaves"
              subtitle="Named weaves from our Varanasi showcase — click any piece for photos, video & WhatsApp order"
              action={
                <Link
                  href="/collections/all"
                  className="text-sm font-semibold text-[#6B0F1A] border-b border-[#6B0F1A] hover:opacity-75 transition-opacity whitespace-nowrap"
                >
                  View All ({products.length}) →
                </Link>
              }
            />
            <Carousel gap={20} peek>
              {namedProducts.map((product) => (
                <div key={product.id} className="w-[215px] sm:w-[250px] lg:w-[285px]">
                  <ProductCard product={product} />
                </div>
              ))}
            </Carousel>
          </div>
        )}

        {/* Full / Additional Collection Grid */}
        {additionalProducts.length > 0 && (
          <div>
            <SectionHeading
              title="More From Our Looms"
              subtitle="Additional Banarasi sarees & video previews — message us on WhatsApp for pricing and details"
              align="left"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {additionalProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
