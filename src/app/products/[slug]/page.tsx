import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getProductBySlug, getRelatedProducts, products } from '@/data/products';
import { formatINR } from '@/lib/whatsapp';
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
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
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
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-500 mb-6 flex-wrap">
        <Link href="/" className="hover:text-[#6B0F1A]">Home</Link>
        <ChevronRight size={12} />
        <Link href={`/collections/${product.fabric.toLowerCase().replace(' ', '-')}`} className="hover:text-[#6B0F1A]">{product.fabric}</Link>
        <ChevronRight size={12} />
        <span className="text-gray-800 font-medium line-clamp-1 max-w-xs">{product.name}</span>
      </nav>

      {/* Main layout */}
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16">
        {/* Gallery */}
        <ProductGallery product={product} />

        {/* Info */}
        <div>
          {product.badge && (
            <span className="inline-block bg-[#6B0F1A] text-white text-xs font-semibold px-2 py-0.5 rounded mb-3">
              {product.badge}
            </span>
          )}
          <h1 className="font-playfair text-2xl md:text-3xl font-bold text-[#1C1C1E] leading-snug mb-2">
            {product.name}
          </h1>
          <p className="text-sm text-gray-500 mb-4">{product.fabric} · {product.color} · {product.pattern}</p>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-5">
            <span className="text-2xl font-bold text-[#6B0F1A]">{formatINR(product.price)}</span>
            {product.originalPrice && (
              <span className="text-base text-gray-400 line-through">{formatINR(product.originalPrice)}</span>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="text-xs bg-[#FFF8EE] border border-[#C9A24B]/30 text-[#6B0F1A] px-3 py-1 rounded-full">{product.fabric}</span>
            <span className="text-xs bg-[#FFF8EE] border border-[#C9A24B]/30 text-[#6B0F1A] px-3 py-1 rounded-full">{product.pattern}</span>
            {product.occasion.map((o) => (
              <span key={o} className="text-xs bg-[#FFF8EE] border border-[#C9A24B]/30 text-[#6B0F1A] px-3 py-1 rounded-full">{o}</span>
            ))}
          </div>

          <p className="text-sm text-gray-600 leading-relaxed mb-8">{product.description}</p>

          <ProductActions product={product} />

          {/* Trust strip */}
          <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-2 gap-3 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <span className="text-[#C9A24B] text-base">✦</span> Handloom certified
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#C9A24B] text-base">✦</span> Free shipping above ₹999
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#C9A24B] text-base">✦</span> 7-day easy return
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#C9A24B] text-base">✦</span> Direct from Varanasi weavers
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <ProductTabs product={product} />

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-playfair text-2xl font-bold text-[#1C1C1E] mb-6">You May Also Like</h2>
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
