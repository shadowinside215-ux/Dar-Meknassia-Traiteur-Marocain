import { Facebook, Instagram } from 'lucide-react';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  getDefaultWhatsAppMessage,
} from '../config/businessInfo';
import { Language } from '../types';
import { WhatsAppIcon } from './WhatsAppIcon';

interface SocialLinksProps {
  theme?: 'purple' | 'white';
  showLabels?: boolean;
  lang?: Language;
}

export function SocialLinks({
  theme = 'purple',
  showLabels = false,
  lang = 'fr',
}: SocialLinksProps) {
  const buttonStyle =
    theme === 'white'
      ? 'border-[#DDD0F0] text-[#4D3866] hover:border-[#6D28D9] hover:text-[#24103B] bg-white'
      : 'border-[#C4A7F5]/40 text-[#E9DDFC] hover:border-white hover:bg-white hover:text-[#280F47] bg-[#34155A]/80';

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={buildWhatsAppUrl(getDefaultWhatsAppMessage(lang))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp — Traiteur Dar Meknassia"
        className={`inline-flex items-center justify-center gap-2 border transition-colors ${buttonStyle} ${
          showLabels ? 'px-3.5 py-2 text-xs font-medium' : 'w-10 h-10'
        }`}
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
        {showLabels && <span>WhatsApp</span>}
      </a>

      <a
        href={BUSINESS_INFO.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram — Traiteur Dar Meknassia"
        className={`inline-flex items-center justify-center gap-2 border transition-colors ${buttonStyle} ${
          showLabels ? 'px-3.5 py-2 text-xs font-medium' : 'w-10 h-10'
        }`}
      >
        <Instagram className="w-4 h-4 shrink-0" />
        {showLabels && <span>Instagram</span>}
      </a>

      <a
        href={BUSINESS_INFO.facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook — Traiteur Dar Meknassia"
        className={`inline-flex items-center justify-center gap-2 border transition-colors ${buttonStyle} ${
          showLabels ? 'px-3.5 py-2 text-xs font-medium' : 'w-10 h-10'
        }`}
      >
        <Facebook className="w-4 h-4 shrink-0" />
        {showLabels && <span>Facebook</span>}
      </a>
    </div>
  );
}

