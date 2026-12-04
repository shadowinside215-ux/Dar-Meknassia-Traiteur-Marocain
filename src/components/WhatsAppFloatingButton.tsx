import { buildWhatsAppUrl, getDefaultWhatsAppMessage } from '../config/businessInfo';
import { pickLang } from '../data/content';
import { Language } from '../types';
import { WhatsAppIcon } from './WhatsAppIcon';

interface WhatsAppFloatingButtonProps {
  lang: Language;
}

export function WhatsAppFloatingButton({ lang }: WhatsAppFloatingButtonProps) {
  const label = pickLang(
    lang,
    'Commander sur WhatsApp',
    'Order on WhatsApp',
    'اطلبوا عبر واتساب'
  );
  const shortLabel = pickLang(lang, 'WhatsApp', 'WhatsApp', 'واتساب');
  const href = buildWhatsAppUrl(getDefaultWhatsAppMessage(lang));

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-4 sm:right-6 rtl:right-auto rtl:left-4 sm:rtl:left-6 z-40 inline-flex items-center justify-center gap-2.5 h-12 w-12 sm:w-auto sm:px-4 bg-[#187A42] hover:bg-[#146436] text-white border border-[#D4AF37]/80 shadow-[0_12px_32px_rgba(14,5,28,0.38)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0 text-white" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
        {shortLabel}
      </span>
    </a>
  );
}
