'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    city: 'Delhi',
    rating: 5,
    text: 'I ordered my bridal Katan Silk saree through WhatsApp and the entire experience was seamless. The saree arrived beautifully packed and the zari work is absolutely stunning. Everyone at the wedding complimented it!',
  },
  {
    id: 2,
    name: 'Ananya Krishnan',
    city: 'Chennai',
    rating: 5,
    text: 'The Georgette Butta saree I bought for Diwali was everything I dreamed of. The colours are vivid, the drape is perfect, and you can tell the weave is genuine handloom. Highly recommend Royal Banarsi to everyone.',
  },
  {
    id: 3,
    name: 'Ritu Agarwal',
    city: 'Jaipur',
    rating: 5,
    text: 'Superb quality and very reasonable pricing for authentic Banarasi weaves. The WhatsApp ordering process was quick — I described what I wanted, they sent pictures, I confirmed, and it was delivered within four days!',
  },
  {
    id: 4,
    name: 'Meena Pillai',
    city: 'Kochi',
    rating: 5,
    text: 'I gifted a Tissue Silk saree to my mother on her birthday and she was moved to tears. The saree has a beautiful golden shimmer and the pallu design is exquisite. Truly an heirloom-quality piece from Royal Banarsi.',
  },
  {
    id: 5,
    name: 'Sunita Verma',
    city: 'Lucknow',
    rating: 5,
    text: "As someone from Lucknow, I know my textiles! Royal Banarsi's Shattir saree is the real deal — heavy, richly woven, and the zari does not fade. Bought three sarees and each one is a masterpiece. Will be back for more!",
  },
  {
    id: 6,
    name: 'Deepika Nair',
    city: 'Bengaluru',
    rating: 5,
    text: 'What impressed me most is how the team on WhatsApp took time to explain each saree — the fabric, the weaving technique, the care instructions. That personal touch makes all the difference. The Organza saree is breathtakingly beautiful.',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [perPage, setPerPage] = useState(3);

  useEffect(() => {
    const updatePerPage = () => {
      setPerPage(window.innerWidth < 768 ? 1 : 3);
    };
    updatePerPage();
    window.addEventListener('resize', updatePerPage);
    return () => window.removeEventListener('resize', updatePerPage);
  }, []);

  const total = Math.ceil(testimonials.length / perPage);
  const safePage = current >= total ? 0 : current;
  const page = testimonials.slice(safePage * perPage, safePage * perPage + perPage);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [total]);

  return (
    <section className="py-16 md:py-20 bg-[#6B0F1A]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          title="What Our Customers Say"
          subtitle="Real stories from saree lovers across India"
          className="text-white [&_h2]:text-white [&_p]:text-white/75"
        />

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${safePage}-${perPage}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-5"
            >
              {page.map((t) => (
                <div key={t.id} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/15">
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} className="text-[#C9A24B] fill-[#C9A24B]" />
                    ))}
                  </div>
                  <p className="text-white/90 text-sm leading-relaxed mb-5 italic">&ldquo;{t.text}&rdquo;</p>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-white/60 text-xs">{t.city}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={() => setCurrent((c) => (c - 1 + total) % total)}
              aria-label="Previous testimonials"
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-2">
              {Array.from({ length: total }).map((_, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${i === safePage ? 'w-6 bg-[#C9A24B]' : 'w-2 bg-white/40'}`}
                  aria-label={`Go to testimonial page ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setCurrent((c) => (c + 1) % total)}
              aria-label="Next testimonials"
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
