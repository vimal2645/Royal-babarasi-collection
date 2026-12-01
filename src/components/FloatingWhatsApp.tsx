import { getWhatsAppInquiryLink } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/WhatsAppButton';

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppInquiryLink("Hello! I'd like to enquire about Royal Banarsi sarees.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 w-14 h-14 bg-[#0F7A40] hover:bg-[#0c6334] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform duration-200"
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
