import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import HeroSlider from '@/components/home/HeroSlider';
import ShopByFabric from '@/components/home/ShopByFabric';
import ShopByOccasion from '@/components/home/ShopByOccasion';
import NewArrivals from '@/components/home/NewArrivals';
import ShopByPattern from '@/components/home/ShopByPattern';
import ShopTheLooks from '@/components/home/ShopTheLooks';
import Testimonials from '@/components/home/Testimonials';
import TrustBadges from '@/components/home/TrustBadges';

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.defaultDescription,
};

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <ShopByFabric />
      <ShopByOccasion />
      <NewArrivals />
      <ShopByPattern />
      <ShopTheLooks />
      <Testimonials />
      <TrustBadges />
    </>
  );
}
