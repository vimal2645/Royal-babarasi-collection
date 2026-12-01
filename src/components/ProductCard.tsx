import Link from 'next/link';
import Image from 'next/image';
import { Film } from 'lucide-react';
import type { Product } from '@/data/products';
import { getMediaMeta } from '@/data/media';
import { formatPrice } from '@/lib/whatsapp';
import ProductCardActions from './ProductCardActions';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const primarySrc = product.images[0];
  const secondarySrc = product.images[1];
  const primaryMeta = getMediaMeta(primarySrc);
  const secondaryMeta = secondarySrc ? getMediaMeta(secondarySrc) : null;
  const hasVideo = Boolean(product.videos && product.videos.length > 0);

  return (
    <article className="group relative bg-white rounded-lg overflow-hidden flex flex-col shadow-xs hover:shadow-lg transition-transform duration-200 hover:-translate-y-1">
      {hasVideo && (
        <span className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 bg-black/75 text-white text-[10px] font-medium px-2 py-0.5 rounded">
          <Film size={10} /> Video
        </span>
      )}

      {!product.inStock && (
        <span className="absolute top-3 left-3 z-10 bg-gray-800 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
          Sold Out
        </span>
      )}

      {/* Server-rendered image — zero client hydration */}
      <Link
        href={`/products/${product.slug}`}
        className="block relative aspect-[3/4] overflow-hidden bg-[#FFF8EE]"
      >
        <Image
          src={primarySrc}
          alt={product.name}
          width={primaryMeta.width}
          height={primaryMeta.height}
          loading="lazy"
          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 280px"
          placeholder={primaryMeta.blurDataURL ? 'blur' : 'empty'}
          blurDataURL={primaryMeta.blurDataURL}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            secondarySrc ? 'group-hover:opacity-0' : 'group-hover:scale-105 transition-transform'
          }`}
        />

        {secondarySrc && secondaryMeta && (
          <Image
            src={secondarySrc}
            alt={`${product.name} alternate view`}
            width={secondaryMeta.width}
            height={secondaryMeta.height}
            loading="lazy"
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 280px"
            placeholder={secondaryMeta.blurDataURL ? 'blur' : 'empty'}
            blurDataURL={secondaryMeta.blurDataURL}
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        )}
      </Link>

      {/* Info + single unified action bar */}
      <div className="p-3 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] text-gray-600 mb-0.5">
            {[product.fabric ?? product.category, product.color].join(' · ')}
          </p>
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-[13px] font-semibold text-gray-900 leading-snug line-clamp-2 hover:text-[#6B0F1A] transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="text-[13px] font-bold text-[#6B0F1A] mt-1.5">
            {formatPrice(product.price)}
          </p>
        </div>

        <ProductCardActions product={product} />
      </div>
    </article>
  );
}
