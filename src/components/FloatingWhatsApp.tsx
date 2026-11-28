import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, getDefaultWhatsAppMessage } from '../config/businessInfo';
import { pickLang } from '../data/content';
import { Language } from '../types';

interface FloatingWhatsAppProps {
  lang: Language;
}

export function FloatingWhatsApp({ lang }: FloatingWhatsAppProps) {
  const href = buildWhatsAppUrl(getDefaultWhatsAppMessage(lang));
  const label = pickLang(lang, 'WhatsApp', 'WhatsApp', 'واتساب');

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={pickLang(
        lang,
        'Contacter Traiteur Dar Meknassia sur WhatsApp',
        'Contact Dar Meknassia Catering on WhatsApp',
        'تواصل مع دار مكناسية عبر واتساب'
      )}
      className={`fixed bottom-4 sm:bottom-5 z-40 inline-flex items-center gap-2 sm:gap-2.5 h-10 sm:h-11 px-3.5 sm:px-5 bg-[#DCC477] text-[#080808] font-semibold text-xs tracking-wide shadow-lg shadow-black/45 border border-[#F3E5B9]/70 hover:bg-[#F3E5B9] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3E5B9] ${
        lang === 'ar' ? 'left-4 sm:left-5' : 'right-4 sm:right-5'
      }`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span className="whitespace-nowrap">{label}</span>
    </a>
  );
}
