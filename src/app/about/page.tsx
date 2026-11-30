import type { Metadata } from 'next';
import Image from 'next/image';
import { getWhatsAppInquiryLink } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn the story behind Royal Banarsi Collection — authentic Banarasi sarees handwoven in Varanasi.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <Image src="https://picsum.photos/seed/about_hero/1400/400" alt="Varanasi weavers" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="font-playfair text-3xl md:text-5xl font-bold text-white text-center">Our Story</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 py-16 space-y-14">
        {/* Story */}
        <section className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-playfair text-2xl md:text-3xl font-bold text-[#6B0F1A] mb-4">Born in the Lanes of Banaras</h2>
            <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
              <p>
                Royal Banarsi Collection was born from a simple but powerful idea: to bring the finest handloom Banarasi sarees — the kind passed down through weaver families for centuries — directly to your doorstep, without compromise.
              </p>
              <p>
                We work exclusively with master weavers (the <em>bunkar</em> community) in the ancient city of Varanasi, in the narrow gullies where pit-looms have operated for over 500 years. Each weaver in our collective carries knowledge that cannot be found in any textbook — patterns memorised in childhood, techniques perfected over decades.
              </p>
              <p>
                We skip every middleman. When you order from us, the saree travels from the weaver&apos;s hands in Varanasi directly to yours. That is how we can offer genuine handloom quality at fair prices while ensuring the artisans receive what they deserve.
              </p>
            </div>
          </div>
          <div className="relative aspect-square rounded-2xl overflow-hidden">
            <Image src="https://picsum.photos/seed/about1/600/600" alt="Banarasi weaver at work" fill className="object-cover" />
          </div>
        </section>

        {/* Values */}
        <section className="bg-[#FFF8EE] rounded-2xl p-8 md:p-12">
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-[#6B0F1A] mb-8 text-center">What We Stand For</h2>
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            {[
              { title: 'Authenticity', desc: 'Every saree comes with our guarantee of genuine handloom origin. We visit the looms ourselves to verify quality.' },
              { title: 'Artisan Welfare', desc: 'We pay weavers fairly and promptly. A part of every sale goes into the Weaver Support Fund to help artisan families.' },
              { title: 'Sustainability', desc: 'Natural silk, natural dyes where possible, traditional techniques — no synthetic shortcuts in the name of profit.' },
            ].map((v) => (
              <div key={v.title}>
                <div className="w-10 h-0.5 bg-[#C9A24B] mx-auto mb-4" />
                <h3 className="font-playfair text-lg font-bold text-[#1C1C1E] mb-2">{v.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <h2 className="font-playfair text-2xl font-bold text-[#1C1C1E] mb-3">Have a question? We&apos;d love to hear from you.</h2>
          <p className="text-gray-600 text-sm mb-6 max-w-md mx-auto">
            Our team is available on WhatsApp to help you find the perfect saree, answer weave questions, or discuss custom orders.
          </p>
          <a
            href={getWhatsAppInquiryLink("Hello! I'd like to know more about Royal Banarsi Collection.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-8 py-3.5 rounded-full transition-colors text-sm"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chat with Us on WhatsApp
          </a>
        </section>
      </div>
    </>
  );
}
