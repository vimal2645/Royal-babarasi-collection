import { ShieldCheck, MessageCircle, Video, MapPin } from 'lucide-react';

const badges = [
  {
    icon: ShieldCheck,
    title: 'Authentic Varanasi Weaves',
    desc: 'Curated Banarasi sarees and suits directly from Varanasi',
  },
  {
    icon: Video,
    title: 'Live Video Preview',
    desc: 'Request live video calls or close-up clips before placing an order',
  },
  {
    icon: MessageCircle,
    title: 'Order via WhatsApp',
    desc: 'Direct personal assistance for price, colours & dispatch details',
  },
  {
    icon: MapPin,
    title: 'Varanasi Heritage',
    desc: 'Handpicked traditional & contemporary Banarasi pieces',
  },
];

export default function TrustBadges() {
  return (
    <section className="py-14 md:py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div key={badge.title} className="flex flex-col items-center text-center gap-3">
                <div className="w-14 h-14 rounded-full bg-[#FFF8EE] flex items-center justify-center">
                  <Icon size={26} className="text-[#6B0F1A]" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#1C1C1E] mb-1">{badge.title}</p>
                  <p className="text-xs text-gray-600 leading-relaxed">{badge.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
