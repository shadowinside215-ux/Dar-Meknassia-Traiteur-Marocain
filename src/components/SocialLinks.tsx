import { Facebook, Instagram } from 'lucide-react';
import { BUSINESS_INFO } from '../config/businessInfo';

interface SocialLinksProps {
  theme?: 'dark' | 'ivory';
  showLabels?: boolean;
}

export function SocialLinks({ theme = 'dark', showLabels = false }: SocialLinksProps) {
  const buttonStyle =
    theme === 'ivory'
      ? 'border-[#C7B795] text-[#4B4337] hover:border-[#8C702B] hover:text-[#171410] bg-[#F7F2E8]'
      : 'border-[#DCC477]/35 text-[#F3E5B9] hover:border-[#DCC477] hover:bg-[#DCC477] hover:text-[#080808] bg-[#11100D]/80';

  return (
    <div className="flex flex-wrap items-center gap-3">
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
