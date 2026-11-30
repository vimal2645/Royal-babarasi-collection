import { ShieldCheck, Truck, MessageCircle, RotateCcw } from 'lucide-react';

const badges = [
  {
    icon: ShieldCheck,
    title: 'Authentic Banarasi Weave',
    desc: 'Every saree is handloom-certified and directly sourced from Varanasi weavers',
  },
  {
    icon: Truck,
    title: 'Direct from Varanasi',
    desc: 'Skip the middleman — fresh from master weavers to your doorstep',
  },
  {
    icon: MessageCircle,
    title: 'Order via WhatsApp',
    desc: 'Simple, personal, instant — just message us and we handle everything',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    desc: 'Not satisfied? We offer hassle-free returns within 7 days of delivery',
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
                  <p className="text-xs text-gray-500 leading-relaxed">{badge.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
