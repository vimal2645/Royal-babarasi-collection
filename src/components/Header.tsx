'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Menu, Phone, ChevronDown } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { products } from '@/data/products';
import { getWhatsAppInquiryLink } from '@/lib/whatsapp';

const navLinks = [
  {
    label: 'Sarees',
    mega: true,
    sections: [
      {
        heading: 'By Fabric',
        links: [
          { label: 'Katan Silk', href: '/collections/katan-silk' },
          { label: 'Georgette', href: '/collections/georgette' },
          { label: 'Organza', href: '/collections/organza' },
          { label: 'Tissue Silk', href: '/collections/tissue-silk' },
          { label: 'Tanchoi', href: '/collections/tanchoi' },
          { label: 'Cutwork', href: '/collections/cutwork' },
          { label: 'Shattir', href: '/collections/shattir' },
          { label: 'Shop All', href: '/collections/all' },
        ],
      },
      {
        heading: 'By Occasion',
        links: [
          { label: 'Wedding', href: '/collections/wedding' },
          { label: 'Party', href: '/collections/party' },
          { label: 'Puja', href: '/collections/puja' },
          { label: 'Festive', href: '/collections/festive' },
        ],
      },
    ],
  },
  { label: 'Bridal', href: '/collections/wedding' },
  { label: 'New Arrivals', href: '/collections/new-arrivals' },
  { label: 'Gift Cards', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProducts = searchQuery.length > 1
    ? products.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.fabric.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-[#FFF8EE] transition-shadow duration-300 ${scrolled ? 'shadow-md' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 text-[#6B0F1A]"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-1.5 select-none">
            <span className="text-[#C9A24B] text-xl leading-none">✦</span>
            <span className="font-playfair text-xl font-bold text-[#6B0F1A] tracking-wide">
              Royal Banarsi
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.mega && setOpenMega(link.label)}
                onMouseLeave={() => setOpenMega(null)}
              >
                {link.mega ? (
                  <button className="flex items-center gap-1 text-sm font-medium text-[#1C1C1E] hover:text-[#6B0F1A] transition-colors py-5">
                    {link.label}
                    <ChevronDown size={14} className={`transition-transform ${openMega === link.label ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <Link
                    href={link.href!}
                    className="text-sm font-medium text-[#1C1C1E] hover:text-[#6B0F1A] transition-colors py-5 block"
                  >
                    {link.label}
                  </Link>
                )}

                {/* Mega menu */}
                {link.mega && (
                  <AnimatePresence>
                    {openMega === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-2xl p-6 w-[480px] grid grid-cols-2 gap-6 border border-gray-100"
                      >
                        {link.sections?.map((section) => (
                          <div key={section.heading}>
                            <p className="text-xs font-semibold text-[#C9A24B] uppercase tracking-wider mb-3">
                              {section.heading}
                            </p>
                            <ul className="space-y-2">
                              {section.links.map((l) => (
                                <li key={l.label}>
                                  <Link
                                    href={l.href}
                                    onClick={() => setOpenMega(null)}
                                    className="text-sm text-gray-700 hover:text-[#6B0F1A] hover:font-medium transition-colors"
                                  >
                                    {l.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-[#1C1C1E] hover:text-[#6B0F1A] transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
              className="hidden md:flex items-center gap-1.5 text-sm font-medium text-[#6B0F1A] border border-[#6B0F1A] hover:bg-[#6B0F1A] hover:text-white transition-colors px-3 py-1.5 rounded-lg"
            >
              <Phone size={14} /> Call Us
            </a>

            <a
              href={getWhatsAppInquiryLink("Hello! I'd like to know more about your sarees.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-medium transition-colors px-3 py-1.5 rounded-lg"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Search overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
              onClick={() => setSearchOpen(false)}
            >
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white max-w-2xl mx-auto mt-20 rounded-2xl shadow-2xl p-6"
              >
                <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
                  <Search size={18} className="text-gray-400" />
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search sarees, fabrics, patterns…"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 text-base outline-none bg-transparent"
                  />
                  <button onClick={() => setSearchOpen(false)}>
                    <X size={18} className="text-gray-400 hover:text-gray-700" />
                  </button>
                </div>
                {filteredProducts.length > 0 && (
                  <ul className="mt-3 divide-y divide-gray-100">
                    {filteredProducts.map((p) => (
                      <li key={p.id}>
                        <Link
                          href={`/products/${p.slug}`}
                          onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                          className="flex items-center gap-3 py-2.5 hover:text-[#6B0F1A] transition-colors"
                        >
                          <span className="text-sm font-medium">{p.name}</span>
                          <span className="text-xs text-gray-400 ml-auto">{p.fabric}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {searchQuery.length > 1 && filteredProducts.length === 0 && (
                  <p className="mt-4 text-sm text-gray-500 text-center">No results for &ldquo;{searchQuery}&rdquo;</p>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/50"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.28 }}
              className="fixed inset-y-0 left-0 z-50 w-80 bg-[#FFF8EE] shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-[#C9A24B]/30">
                <span className="font-playfair text-lg font-bold text-[#6B0F1A]">✦ Royal Banarsi</span>
                <button onClick={() => setMobileOpen(false)}>
                  <X size={20} className="text-[#6B0F1A]" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                <Link href="/" onClick={() => setMobileOpen(false)} className="block py-2.5 font-medium text-[#1C1C1E] border-b border-gray-100">Home</Link>
                <p className="text-xs font-semibold text-[#C9A24B] uppercase tracking-wider pt-3 pb-1">Shop by Fabric</p>
                {['Katan Silk','Georgette','Organza','Tissue Silk','Tanchoi','Cutwork','Shattir'].map((f) => (
                  <Link key={f} href={`/collections/${f.toLowerCase().replace(' ', '-')}`} onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-gray-700 hover:text-[#6B0F1A] transition-colors">
                    {f}
                  </Link>
                ))}
                <p className="text-xs font-semibold text-[#C9A24B] uppercase tracking-wider pt-3 pb-1">Shop by Occasion</p>
                {['Wedding','Party','Puja','Festive'].map((o) => (
                  <Link key={o} href={`/collections/${o.toLowerCase()}`} onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-gray-700 hover:text-[#6B0F1A] transition-colors">
                    {o}
                  </Link>
                ))}
                <div className="pt-4 border-t border-gray-100 space-y-2">
                  <Link href="/about" onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-gray-700">About Us</Link>
                  <Link href="/contact" onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-gray-700">Contact</Link>
                </div>
              </nav>
              <div className="p-4 border-t border-[#C9A24B]/30">
                <a
                  href={getWhatsAppInquiryLink("Hello! I'd like to place an order.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3 rounded-lg text-sm w-full"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Order on WhatsApp
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
