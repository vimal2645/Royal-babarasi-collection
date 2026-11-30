import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

type PolicySlug = 'shipping' | 'returns' | 'privacy' | 'terms';

const policies: Record<PolicySlug, { title: string; content: string }> = {
  shipping: {
    title: 'Shipping Policy',
    content: `
**Delivery Timeline**
All orders are dispatched within 1–2 business days from our warehouse in Varanasi, Uttar Pradesh.

For orders within India, please allow 3–6 business days for delivery after dispatch, depending on your location. Remote areas may take 7–10 business days.

**Free Shipping**
We offer complimentary shipping on all orders above ₹999. For orders below this threshold, a flat shipping fee of ₹99 applies.

**International Shipping**
We ship to select international destinations. Please contact us on WhatsApp before placing an international order to discuss shipping costs and timelines specific to your country.

**Tracking**
Once your order is dispatched, you will receive a tracking number via WhatsApp or email. You can use this number on the courier's website to track your shipment in real time.

**Packaging**
Every saree is packed in our signature protective wrap, inside a sturdy box, to ensure it arrives in perfect condition. Gift wrapping is available on request.

**Delays**
Royal Banarsi Collection is not responsible for delivery delays caused by courier partners, natural events, public holidays, or other factors beyond our control. We will, however, assist you in tracking and resolving any delivery issues.
    `.trim(),
  },
  returns: {
    title: 'Return & Refund Policy',
    content: `
**Return Window**
We accept returns within 7 days of the delivery date. After 7 days, unfortunately we cannot offer a refund or exchange.

**Eligibility**
To be eligible for a return, your saree must be unused, unworn, and in the same condition you received it — with all original tags and packaging intact.

**Non-Returnable Items**
Custom orders, made-to-order sarees, and items purchased during clearance sales are non-returnable.

**How to Return**
1. Send us a WhatsApp message with your order details and clear photographs of the item.
2. Our team will verify the condition and approve the return within 24 hours.
3. Pack the saree securely and ship it to our Varanasi address (we will provide it on approval).
4. Once we receive and inspect the item, your refund or exchange will be processed.

**Refunds**
Approved refunds are credited to the original payment method within 5–7 business days of receiving the returned item. Shipping charges are non-refundable.

**Damaged or Defective Items**
If you receive a damaged or defective item, please contact us within 48 hours of delivery with photographs. We will arrange a replacement or full refund at no extra cost.
    `.trim(),
  },
  privacy: {
    title: 'Privacy Policy',
    content: `
**Information We Collect**
When you place an order or enquire via WhatsApp, we collect your name, phone number, email address, and delivery address. We use this information solely to fulfil your order and communicate with you about it.

**How We Use Your Information**
Your information is used to process orders, arrange delivery, send order updates, and respond to your queries. We do not sell or share your personal information with third parties for marketing purposes.

**WhatsApp Communication**
When you message us on WhatsApp, that conversation is subject to WhatsApp's own privacy policy in addition to ours. We store conversation records for order fulfilment and customer service purposes only.

**Cookies**
Our website uses standard cookies to remember your preferences and improve your browsing experience. You may disable cookies in your browser settings; this will not affect your ability to browse the site.

**Data Security**
We take reasonable measures to protect your personal information from unauthorised access, disclosure or misuse. However, no internet transmission is 100% secure.

**Your Rights**
You may request access to, correction of, or deletion of your personal data at any time by contacting us at care@royalbanarsi.in.

**Changes to This Policy**
We may update this privacy policy from time to time. The latest version will always be available on this page.
    `.trim(),
  },
  terms: {
    title: 'Terms of Service',
    content: `
**Acceptance of Terms**
By accessing and using the Royal Banarsi Collection website or placing an order through WhatsApp, you agree to be bound by these Terms of Service.

**Products and Pricing**
All prices are listed in Indian Rupees (₹) and include applicable taxes. We reserve the right to change prices without prior notice. Product images are representative; minor colour variations may occur due to lighting and screen settings.

**Ordering**
Orders are placed through WhatsApp. An order is confirmed only after you receive a written confirmation from our team. We reserve the right to refuse or cancel any order at our discretion.

**Handloom Disclaimer**
Banarasi sarees are handloom products. Minor variations in weave, colour, and dimensions are characteristic of handmade goods and are not considered defects.

**Intellectual Property**
All content on this website — including text, images, logo, and design — is the property of Royal Banarsi Collection and may not be reproduced without written permission.

**Limitation of Liability**
Royal Banarsi Collection shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or website.

**Governing Law**
These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Varanasi, Uttar Pradesh.

**Contact**
For questions about these Terms, please email us at care@royalbanarsi.in.
    `.trim(),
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

  const renderContent = (content: string) =>
    content.split('\n\n').map((para, i) => {
      if (para.startsWith('**') && para.endsWith('**')) {
        return <h3 key={i} className="font-semibold text-[#1C1C1E] text-base mt-6 mb-2">{para.slice(2, -2)}</h3>;
      }
      if (para.startsWith('**')) {
        const bold = para.match(/\*\*(.+?)\*\*/)?.[1] ?? '';
        const rest = para.replace(/\*\*(.+?)\*\*/, '');
        return <p key={i} className="text-sm text-gray-700 leading-relaxed mb-1"><strong>{bold}</strong>{rest}</p>;
      }
      if (para.match(/^\d+\./m)) {
        return (
          <ol key={i} className="list-decimal pl-5 space-y-1 text-sm text-gray-700 mb-3">
            {para.split('\n').map((line, j) => <li key={j}>{line.replace(/^\d+\.\s*/, '')}</li>)}
          </ol>
        );
      }
      return <p key={i} className="text-sm text-gray-700 leading-relaxed mb-3">{para}</p>;
    });

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 py-14">
      <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
        <Link href="/" className="hover:text-[#6B0F1A]">Home</Link>
        <ChevronRight size={12} />
        <span className="text-gray-800">{policy.title}</span>
      </nav>
      <h1 className="font-playfair text-3xl md:text-4xl font-bold text-[#6B0F1A] mb-8">{policy.title}</h1>
      <div>{renderContent(policy.content)}</div>
    </div>
  );
}
