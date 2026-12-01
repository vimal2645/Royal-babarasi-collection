import WhatsAppButton from '@/components/WhatsAppButton';

export default function WhatsAppStrip() {
  return (
    <section className="py-12 md:py-16 bg-[#6B0F1A] text-white">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
        <h2 className="font-playfair text-2xl md:text-3xl font-bold mb-3">
          Looking for something specific?
        </h2>
        <p className="text-sm md:text-base text-white/85 max-w-xl mx-auto mb-6">
          Tell us the colour, fabric, or occasion you have in mind. We&apos;ll share live photos, videos, and pricing directly on WhatsApp.
        </p>
        <WhatsAppButton
          variant="pill"
          label="Message Us on WhatsApp"
          message="Hello! I'm looking for a specific Banarasi saree / suit. Can you help me with options and pricing?"
        />
      </div>
    </section>
  );
}
