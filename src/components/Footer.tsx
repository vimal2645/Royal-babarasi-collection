import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { getCategories, getFabrics } from '@/data/collections';
import NewsletterForm from '@/components/NewsletterForm';

export default function Footer() {
  const categories = getCategories();
  const fabrics = getFabrics().slice(0, 5);

  return (
    <footer className="bg-[#1C1C1E] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[#C9A24B] text-2xl">{siteConfig.logoMotif}</span>
            <span className="font-playfair text-xl font-bold text-white">
              {siteConfig.logoText}
            </span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mb-5 max-w-xs">
            Curated Banarasi sarees and suits from Varanasi. Message us on WhatsApp for pricing, colour variants, and live previews.
          </p>
          <div className="flex gap-3">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2 rounded-full bg-white/10 hover:bg-[#C9A24B] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="p-2 rounded-full bg-white/10 hover:bg-[#C9A24B] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="p-2 rounded-full bg-white/10 hover:bg-[#C9A24B] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3v6Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Dynamic Collections */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
            Collections
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/collections/all" className="hover:text-[#C9A24B] transition-colors">
                All Products
              </Link>
            </li>
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/collections/${cat.slug}`}
                  className="hover:text-[#C9A24B] transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
            {fabrics.map((fab) => (
              <li key={fab.slug}>
                <Link
                  href={`/collections/all?fabric=${fab.slug}`}
                  className="hover:text-[#C9A24B] transition-colors"
                >
                  {fab.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
            Company
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-[#C9A24B] transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-[#C9A24B] transition-colors">Contact</Link></li>
            <li><Link href="/policies/shipping" className="hover:text-[#C9A24B] transition-colors">Shipping Policy</Link></li>
            <li><Link href="/policies/returns" className="hover:text-[#C9A24B] transition-colors">Return Policy</Link></li>
            <li><Link href="/policies/privacy" className="hover:text-[#C9A24B] transition-colors">Privacy Policy</Link></li>
            <li><Link href="/policies/terms" className="hover:text-[#C9A24B] transition-colors">Terms of Service</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
            Support
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone size={14} className="mt-0.5 text-[#C9A24B] flex-shrink-0" />
              <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="hover:text-[#C9A24B] transition-colors">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={14} className="mt-0.5 text-[#C9A24B] flex-shrink-0" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-[#C9A24B] transition-colors break-all">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={14} className="mt-0.5 text-[#C9A24B] flex-shrink-0" />
              <span className="text-gray-400 leading-snug">{siteConfig.address}</span>
            </li>
          </ul>

          <div className="mt-6">
            <p className="text-white text-sm font-medium mb-2">Updates &amp; New Weaves</p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/policies/privacy" className="hover:text-gray-200 transition-colors">Privacy</Link>
            <Link href="/policies/shipping" className="hover:text-gray-200 transition-colors">Shipping</Link>
            <Link href="/policies/returns" className="hover:text-gray-200 transition-colors">Returns</Link>
            <Link href="/policies/terms" className="hover:text-gray-200 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
