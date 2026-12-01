import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { heroSlides } from '@/data/collections';
import { getMediaMeta } from '@/data/media';
import HeroSlider from '@/components/home/HeroSlider';
import ShopByCategory from '@/components/home/ShopByCategory';
import NewArrivals from '@/components/home/NewArrivals';
import WhatsAppStrip from '@/components/home/WhatsAppStrip';
import TrustBadges from '@/components/home/TrustBadges';

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.defaultDescription,
};

export default function HomePage() {
  const slidesWithDimensions = heroSlides.map((slide) => {
    const meta = getMediaMeta(slide.image);
    return {
      ...slide,
      width: meta.width,
      height: meta.height,
    };
  });

  return (
    <>
      <HeroSlider slides={slidesWithDimensions} />
      <ShopByCategory />
      <NewArrivals />
      <WhatsAppStrip />
      <TrustBadges />
    </>
  );
}
