import type { Metadata } from 'next';
import Image from 'next/image';
import { getMediaMeta } from '@/data/media';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Royal Banarsi Collection — curated Banarasi sarees and suits from Varanasi.',
};

export default function AboutPage() {
  const heroImg = '/optimized/images/wine-gold-meenakari.webp';
  const sideImg = '/optimized/images/pure-silk.webp';
  const heroMeta = getMediaMeta(heroImg);
  const sideMeta = getMediaMeta(sideImg);

  return (
    <>
      <div className="relative h-56 md:h-72 overflow-hidden bg-[#2b070c]">
        <Image
          src={heroImg}
          alt="Royal Banarsi Collection showcase"
          width={heroMeta.width}
          height={heroMeta.height}
          priority
          sizes="100vw"
          placeholder={heroMeta.blurDataURL ? 'blur' : 'empty'}
          blurDataURL={heroMeta.blurDataURL}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55 flex items-center justify-center px-4">
          <h1 className="font-playfair text-3xl md:text-5xl font-bold text-white text-center">
            About Royal Banarsi
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 py-14 space-y-12">
        <section className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-playfair text-2xl md:text-3xl font-bold text-[#6B0F1A] mb-4">
              From Varanasi Directly to You
            </h2>
            <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
              <p>
                Royal Banarsi Collection curates traditional and contemporary Banarasi sarees and suits — including Mashroo, Organza, Pure Silk, and Tanchoi weaves.
              </p>
              <p>
                Rather than a generic automated checkout, every enquiry goes directly to our Varanasi team on WhatsApp so you can confirm live availability, view colour variants, and request a video preview before ordering.
              </p>
            </div>
          </div>
          <div className="relative aspect-[3/4] max-w-sm mx-auto rounded-2xl overflow-hidden shadow-md">
            <Image
              src={sideImg}
              alt="Pure Silk Banarasi Saree"
              width={sideMeta.width}
              height={sideMeta.height}
              loading="lazy"
              sizes="(max-width: 768px) 90vw, 384px"
              placeholder={sideMeta.blurDataURL ? 'blur' : 'empty'}
              blurDataURL={sideMeta.blurDataURL}
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        <section className="text-center bg-[#FFF8EE] rounded-2xl p-8 md:p-10 border border-[#C9A24B]/30">
          <h2 className="font-playfair text-2xl font-bold text-[#1C1C1E] mb-3">
            Have a question? We&apos;d love to help.
          </h2>
          <p className="text-gray-600 text-sm mb-6 max-w-md mx-auto">
            Message us on WhatsApp for pricing, colour choices, and live previews of any piece in our catalogue.
          </p>
          <WhatsAppButton
            variant="pill"
            label="Chat with Us on WhatsApp"
            message="Hello! I'd like to know more about Royal Banarsi Collection."
          />
        </section>
      </div>
    </>
  );
}
