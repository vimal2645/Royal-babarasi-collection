import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

interface Props {
  params: Promise<{ slug: string }>;
}

type PolicySlug = 'shipping' | 'returns' | 'privacy' | 'terms';

const policies: Record<PolicySlug, { title: string; sections: { heading: string; body: string }[] }> = {
  shipping: {
    title: 'Shipping Policy',
    sections: [
      {
        heading: 'Dispatch & Delivery',
        body: 'All orders are confirmed directly over WhatsApp. Dispatch timelines and courier charges are shared with you based on your delivery city and selected item before you confirm payment.',
      },
      {
        heading: 'Order Tracking',
        body: 'Once dispatched from Varanasi, tracking details are sent directly to your WhatsApp number.',
      },
    ],
  },
  returns: {
    title: 'Return & Exchange Policy',
    sections: [
      {
        heading: 'Assistance via WhatsApp',
        body: `If you have any issue with a delivered item, please message us on WhatsApp (${siteConfig.phone}) within 48 hours of delivery with unboxing photos or video so our team can assist you promptly.`,
      },
      {
        heading: 'Eligibility',
        body: 'Items must be unused, unwashed, and in original condition with tags intact.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Information We Use',
        body: 'We do not require account logins or store payment details on this website. Any order details you share via WhatsApp or our contact form are used solely to respond to your enquiry and fulfil your order.',
      },
      {
        heading: 'Contact',
        body: `For privacy questions, email ${siteConfig.email} or message us on WhatsApp.`,
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    sections: [
      {
        heading: 'Orders & Availability',
        body: 'All items shown are subject to availability. Final pricing, colour availability, and delivery terms are confirmed in writing on WhatsApp before order confirmation.',
      },
      {
        heading: 'Product Photography',
        body: 'Minor colour variations may occur due to lighting and screen calibration. Live video previews are available on request via WhatsApp.',
      },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const policy = policies[slug as PolicySlug];
  if (!policy) return { title: 'Policy Not Found' };
  return { title: policy.title };
}

export default async function PolicyPage({ params }: Props) {
  const { slug } = await params;
  const policy = policies[slug as PolicySlug];
  if (!policy) notFound();

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 py-14">
      <nav className="flex items-center gap-1.5 text-xs text-gray-600 mb-6">
        <Link href="/" className="hover:text-[#6B0F1A]">Home</Link>
        <ChevronRight size={12} />
        <span className="text-gray-900">{policy.title}</span>
      </nav>
      <h1 className="font-playfair text-3xl md:text-4xl font-bold text-[#6B0F1A] mb-8">
        {policy.title}
      </h1>
      <div className="space-y-6">
        {policy.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-semibold text-[#1C1C1E] text-base mb-1.5">{s.heading}</h2>
            <p className="text-sm text-gray-700 leading-relaxed">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
