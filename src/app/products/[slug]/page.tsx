import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getProductBySlug, getRelatedProducts, products } from '@/data/products';
import { toSlug } from '@/data/collections';
import { formatPrice } from '@/lib/whatsapp';
import ProductGallery from '@/components/ProductGallery';
import ProductActions from '@/components/ProductActions';
import ProductTabs from '@/components/ProductTabs';
import ProductCard from '@/components/ProductCard';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found' };
  const details = [product.category, product.fabric, product.color].filter(Boolean).join(' · ');
  return {
    title: product.name,
    description: `${product.name} (${details}) — Order via WhatsApp from Royal Banarsi Collection.`,
    openGraph: {
      title: product.name,
      description: `${product.name} (${details})`,
      images: [{ url: product.images[0] }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const related = getRelatedProducts(product, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-600 mb-6 flex-wrap">
        <Link href="/" className="hover:text-[#6B0F1A]">Home</Link>
        <ChevronRight size={12} />
        <Link href={`/collections/${toSlug(product.category)}`} className="hover:text-[#6B0F1A]">
          {product.category}
        </Link>
        <ChevronRight size={12} />
        <span className="text-gray-900 font-medium line-clamp-1 max-w-xs">{product.name}</span>
      </nav>

      {/* Main layout */}
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16">
        <ProductGallery product={product} />

        <div>
          <p className="text-xs font-semibold text-[#6B0F1A] uppercase tracking-wider mb-1">
            {product.category}
          </p>
          <h1 className="font-playfair text-2xl md:text-3xl font-bold text-[#1C1C1E] leading-snug mb-2">
            {product.name}
          </h1>
          <p className="text-sm text-gray-600 mb-4">
            {[product.fabric, product.color].filter(Boolean).join(' · ')}
          </p>

          <p className="text-2xl font-bold text-[#6B0F1A] mb-5">
            {formatPrice(product.price)}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            <span className="text-xs bg-[#FFF8EE] border border-[#C9A24B]/40 text-[#6B0F1A] px-3 py-1 rounded-full">
              {product.category}
            </span>
            {product.fabric && (
              <span className="text-xs bg-[#FFF8EE] border border-[#C9A24B]/40 text-[#6B0F1A] px-3 py-1 rounded-full">
                {product.fabric}
              </span>
            )}
            <span className="text-xs bg-[#FFF8EE] border border-[#C9A24B]/40 text-[#6B0F1A] px-3 py-1 rounded-full">
              {product.color}
            </span>
          </div>

          {product.description ? (
            <p className="text-sm text-gray-700 leading-relaxed mb-8">{product.description}</p>
          ) : (
            <p className="text-sm text-gray-700 leading-relaxed mb-8">
              Message us directly on WhatsApp to confirm price, available colour options, and request a live photo or video preview.
            </p>
          )}

          <ProductActions product={product} />

          <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-2 gap-3 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <span className="text-[#C9A24B] text-base">✦</span> Direct WhatsApp ordering
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#C9A24B] text-base">✦</span> Live video preview available
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#C9A24B] text-base">✦</span> Varanasi Banarasi collection
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#C9A24B] text-base">✦</span> Personal assistance on call
            </div>
          </div>
        </div>
      </div>

      <ProductTabs product={product} />

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-playfair text-2xl font-bold text-[#1C1C1E] mb-6">
            More from Royal Banarsi
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
