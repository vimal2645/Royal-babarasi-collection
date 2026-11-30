'use client';

import { useState } from 'react';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#FFF8EE] border border-[#C9A24B]/40 rounded-2xl p-8 text-center space-y-4">
        <p className="font-playfair text-xl font-bold text-[#6B0F1A]">Thank You for Reaching Out</p>
        <p className="text-sm text-gray-600">
          We have received your enquiry and our team in Varanasi will respond shortly. For faster assistance, message us directly on WhatsApp.
        </p>
        <WhatsAppButton label="Chat on WhatsApp" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="text-xs font-medium text-gray-600 mb-1 block">
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            placeholder="Priya Sharma"
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#6B0F1A] transition-colors"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="text-xs font-medium text-gray-600 mb-1 block">
            Phone / WhatsApp
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            placeholder="+91 98765 43210"
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#6B0F1A] transition-colors"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-email" className="text-xs font-medium text-gray-600 mb-1 block">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          placeholder="priya@example.com"
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#6B0F1A] transition-colors"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="text-xs font-medium text-gray-600 mb-1 block">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          placeholder="I'm looking for a bridal Katan Silk saree in deep red with gold zari…"
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#6B0F1A] transition-colors resize-none"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-[#6B0F1A] hover:bg-[#5a0c16] text-white font-semibold py-3.5 rounded-xl text-sm transition-colors cursor-pointer"
      >
        Send Message
      </button>
    </form>
  );
}
