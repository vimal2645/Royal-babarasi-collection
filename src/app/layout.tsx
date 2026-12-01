import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/config/site';
import { products } from '@/data/products';
import { getCategories, getFabrics } from '@/data/collections';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnnouncementBar from '@/components/AnnouncementBar';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.defaultDescription,
  keywords: [
    'Banarasi saree', 'Banarasi suit', 'Mashroo silk', 'Pure silk saree',
    'Organza saree', 'Tanchoi saree', 'Varanasi saree',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.defaultDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categories = getCategories().map(({ slug, name, count }) => ({ slug, name, count }));
  const fabrics = getFabrics().map(({ slug, name, count }) => ({ slug, name, count }));
  const searchItems = products.map(({ id, slug, name, category, fabric, color }) => ({
    id,
    slug,
    name,
    category,
    fabric,
    color,
  }));

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-inter min-h-screen flex flex-col">
        <AnnouncementBar />
        <Header
          categories={categories}
          fabrics={fabrics}
          totalCount={products.length}
          searchItems={searchItems}
        />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
