import type { Metadata } from 'next';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { getWhatsAppInquiryLink } from '@/lib/whatsapp';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Royal Banarsi Collection. Order on WhatsApp or call us directly.',
};

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="font-playfair text-3xl md:text-4xl font-bold text-[#6B0F1A] mb-3">Get in Touch</h1>
        <p className="text-gray-600 max-w-md mx-auto text-sm">
          Have a question, want to see more options, or ready to place an order? We&apos;re just a message away.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Contact info */}
        <div className="space-y-6">
          <div className="bg-[#FFF8EE] rounded-2xl p-7 space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#6B0F1A]/10 flex items-center justify-center flex-shrink-0">
                <MessageCircle size={18} className="text-[#6B0F1A]" />
              </div>
              <div>
                <p className="font-semibold text-sm text-[#1C1C1E] mb-0.5">WhatsApp</p>
                <a
                  href={getWhatsAppInquiryLink('Hello! I\'d like to place an order.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#6B0F1A] hover:underline"
                >
                  +{siteConfig.whatsappNumber}
                </a>
                <p className="text-xs text-gray-500 mt-0.5">Usually replies within 1 hour</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#6B0F1A]/10 flex items-center justify-center flex-shrink-0">
                <Phone size={18} className="text-[#6B0F1A]" />
              </div>
              <div>
                <p className="font-semibold text-sm text-[#1C1C1E] mb-0.5">Phone</p>
                <a href={`tel:${siteConfig.phone.replace(/\s/g,'')}`} className="text-sm text-[#6B0F1A] hover:underline">
                  {siteConfig.phone}
                </a>
                <p className="text-xs text-gray-500 mt-0.5">Mon–Sat, 10am–7pm IST</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#6B0F1A]/10 flex items-center justify-center flex-shrink-0">
                <Mail size={18} className="text-[#6B0F1A]" />
              </div>
              <div>
                <p className="font-semibold text-sm text-[#1C1C1E] mb-0.5">Email</p>
                <a href={`mailto:${siteConfig.email}`} className="text-sm text-[#6B0F1A] hover:underline">
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#6B0F1A]/10 flex items-center justify-center flex-shrink-0">
                <MapPin size={18} className="text-[#6B0F1A]" />
              </div>
              <div>
                <p className="font-semibold text-sm text-[#1C1C1E] mb-0.5">Address</p>
                <p className="text-sm text-gray-600 leading-relaxed">{siteConfig.address}</p>
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="relative h-48 rounded-2xl overflow-hidden bg-gray-100 flex items-center justify-center">
            <div className="text-center text-gray-400">
              <MapPin size={32} className="mx-auto mb-2" />
              <p className="text-sm">Varanasi, Uttar Pradesh</p>
              <p className="text-xs mt-1">Map coming soon</p>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <a
            href={getWhatsAppInquiryLink('Hello! I\'d like to place an order for a Banarasi saree.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold py-4 rounded-xl transition-colors text-sm w-full"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Order on WhatsApp Now
          </a>
        </div>

        {/* Contact form (cosmetic, no backend yet) */}
        <div>
          <h2 className="font-playfair text-xl font-bold text-[#1C1C1E] mb-5">Send Us a Message</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
