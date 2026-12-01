'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Search, X, Menu, Phone, ChevronDown } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { getWhatsAppInquiryLink } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/WhatsAppButton';

export interface NavCategoryItem {
  slug: string;
  name: string;
  count: number;
}

export interface SearchProductItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  fabric: string | null;
  color: string;
}

interface HeaderProps {
  categories: NavCategoryItem[];
  fabrics: NavCategoryItem[];
  totalCount: number;
  searchItems: SearchProductItem[];
}

export default function Header({
  categories,
  fabrics,
  totalCount,
  searchItems,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProducts =
    searchQuery.trim().length > 1
      ? searchItems
        .filter((p) => {
          const q = searchQuery.toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            (p.fabric?.toLowerCase().includes(q) ?? false) ||
            p.color.toLowerCase().includes(q)
          );
        })
        .slice(0, 6)
      : [];

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-[#FFF8EE] border-b border-[#C9A24B]/20 transition-shadow duration-200 ${scrolled ? 'shadow-md' : ''
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 text-[#6B0F1A]"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          <Link href="/" className="flex items-center gap-1.5 select-none">
            <span className="text-[#C9A24B] text-xl leading-none" aria-hidden>
              {siteConfig.logoMotif}
            </span>
            <span className="font-playfair text-xl font-bold text-[#6B0F1A] tracking-wide">
              {siteConfig.logoText}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMegaOpen((o) => !o)}
                className="flex items-center gap-1 text-sm font-medium text-[#1C1C1E] hover:text-[#6B0F1A] transition-colors py-5"
              >
                Collection
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {megaOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-2xl p-6 w-[440px] grid grid-cols-2 gap-6 border border-gray-100">
                  <div>
                    <p className="text-xs font-semibold text-[#6B0F1A] uppercase tracking-wider mb-3">
                      Categories
                    </p>
                    <ul className="space-y-2">
                      {categories.map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`/collections/${c.slug}`}
                            onClick={() => setMegaOpen(false)}
                            className="text-sm text-gray-700 hover:text-[#6B0F1A] flex items-center justify-between"
                          >
                            <span>{c.name}</span>
                            <span className="text-xs text-gray-500">({c.count})</span>
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link
                          href="/collections/all"
                          onClick={() => setMegaOpen(false)}
                          className="text-sm font-semibold text-[#6B0F1A] hover:underline"
                        >
                          Shop All ({totalCount})
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {fabrics.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-[#6B0F1A] uppercase tracking-wider mb-3">
                        Confirmed Fabrics
                      </p>
                      <ul className="space-y-2">
                        {fabrics.map((f) => (
                          <li key={f.slug}>
                            <Link
                              href={`/collections/all?fabric=${f.slug}`}
                              onClick={() => setMegaOpen(false)}
                              className="text-sm text-gray-700 hover:text-[#6B0F1A] flex items-center justify-between"
                            >
                              <span>{f.name}</span>
                              <span className="text-xs text-gray-500">({f.count})</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/collections/${cat.slug}`}
                className="text-sm font-medium text-[#1C1C1E] hover:text-[#6B0F1A] transition-colors py-5"
              >
                {cat.name}
              </Link>
            ))}

            <Link
              href="/about"
              className="text-sm font-medium text-[#1C1C1E] hover:text-[#6B0F1A] transition-colors py-5"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-[#1C1C1E] hover:text-[#6B0F1A] transition-colors py-5"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2 text-[#1C1C1E] hover:text-[#6B0F1A] transition-colors"
              aria-label="Search collection"
            >
              <Search size={20} />
            </button>

            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
              className="hidden md:flex items-center gap-1.5 text-sm font-medium text-[#6B0F1A] border border-[#6B0F1A] hover:bg-[#6B0F1A] hover:text-white transition-colors px-3 py-1.5 rounded-lg"
            >
              <Phone size={14} /> Call
            </a>

            <a
              href={getWhatsAppInquiryLink("Hello! I'd like to know more about Royal Banarsi sarees.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order on WhatsApp"
              className="flex items-center gap-1.5 bg-[#0F7A40] hover:bg-[#0c6334] text-white text-sm font-medium transition-colors px-3 py-1.5 rounded-lg"
            >
              <WhatsAppIcon size={15} />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {searchOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs"
            onClick={() => setSearchOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-2xl mx-4 sm:mx-auto mt-20 rounded-2xl shadow-2xl p-6"
            >
              <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
                <Search size={18} className="text-gray-500" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search sarees, suits, fabrics, colours…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 text-base outline-none bg-transparent text-[#1C1C1E]"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                >
                  <X size={18} className="text-gray-500 hover:text-gray-800" />
                </button>
              </div>
              {filteredProducts.length > 0 && (
                <ul className="mt-3 divide-y divide-gray-100">
                  {filteredProducts.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/products/${p.slug}`}
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className="flex items-center justify-between gap-3 py-2.5 hover:text-[#6B0F1A] transition-colors"
                      >
                        <span className="text-sm font-medium">{p.name}</span>
                        <span className="text-xs text-gray-500">
                          {p.category} · {p.color}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {searchQuery.trim().length > 1 && filteredProducts.length === 0 && (
                <p className="mt-4 text-sm text-gray-500 text-center">
                  No results for &ldquo;{searchQuery}&rdquo;
                </p>
              )}
            </div>
          </div>
        )}

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-80 max-w-[85vw] bg-[#FFF8EE] shadow-2xl flex flex-col h-full">
            <div className="flex items-center justify-between p-4 border-b border-[#C9A24B]/30">
              <span className="font-playfair text-lg font-bold text-[#6B0F1A]">
                {siteConfig.logoMotif} {siteConfig.logoText}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} className="text-[#6B0F1A]" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-4 space-y-1" aria-label="Mobile navigation">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 font-medium text-[#1C1C1E] border-b border-gray-100"
              >
                Home
              </Link>
              <Link
                href="/collections/all"
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 font-medium text-[#6B0F1A] border-b border-gray-100"
              >
                All Products ({totalCount})
              </Link>

              <p className="text-xs font-semibold text-[#6B0F1A] uppercase tracking-wider pt-3 pb-1">
                Categories
              </p>
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/collections/${c.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-sm text-gray-700 hover:text-[#6B0F1A]"
                >
                  {c.name} ({c.count})
                </Link>
              ))}

              {fabrics.length > 0 && (
                <>
                  <p className="text-xs font-semibold text-[#6B0F1A] uppercase tracking-wider pt-3 pb-1">
                    Confirmed Fabrics
                  </p>
                  {fabrics.map((f) => (
                    <Link
                      key={f.slug}
                      href={`/collections/all?fabric=${f.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-sm text-gray-700 hover:text-[#6B0F1A]"
                    >
                      {f.name} ({f.count})
                    </Link>
                  ))}
                </>
              )}

              <div className="pt-4 border-t border-gray-100 space-y-2">
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-sm text-gray-700"
                >
                  About Us
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-sm text-gray-700"
                >
                  Contact
                </Link>
              </div>
            </nav>
            <div className="p-4 border-t border-[#C9A24B]/30">
              <a
                href={getWhatsAppInquiryLink("Hello! I'd like to place an order.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#0F7A40] text-white font-semibold py-3 rounded-lg text-sm w-full"
              >
                <WhatsAppIcon size={16} />
                Order on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
