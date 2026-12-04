import { useState } from 'react';
import { MEDIA_ASSETS } from '../config/mediaAssets';
import { BUSINESS_INFO } from '../config/businessInfo';
import { pickLang } from '../data/content';
import { Language } from '../types';

interface BrandMarkProps {
  lang: Language;
  variant?: 'header' | 'footer' | 'hero';
  onClick?: () => void;
}

export function BrandMark({
  lang,
  variant = 'header',
  onClick,
}: BrandMarkProps) {
  const [imgError, setImgError] = useState(false);

  const brandName = pickLang(
    lang,
    BUSINESS_INFO.brandNameShortFr,
    BUSINESS_INFO.brandNameShortEn,
    BUSINESS_INFO.brandNameAr
  );
  const subtitle = pickLang(
    lang,
    'Traiteur Marocain',
    'Moroccan Catering',
    'للتموين والضيافة'
  );

  if (variant === 'hero') {
    return (
      <div className="relative inline-flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden bg-black border-2 border-[#C4A7F5]/80 shadow-[0_0_50px_rgba(196,167,245,0.22)]">
        {!imgError && (
          <img
            src={MEDIA_ASSETS.logo.src}
            alt={brandName}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover scale-[1.03]"
          />
        )}
      </div>
    );
  }

  const circleSize =
    variant === 'footer'
      ? 'w-16 h-16 sm:w-20 sm:h-20'
      : 'w-11 h-11 sm:w-14 sm:h-14';

  const content = (
    <span className="inline-flex items-center gap-2.5 sm:gap-3.5 text-start">
      <span
        className={`relative rounded-full overflow-hidden bg-black border-2 border-[#C4A7F5]/80 shrink-0 flex items-center justify-center shadow-[0_0_24px_rgba(196,167,245,0.18)] ${circleSize}`}
      >
        {!imgError && (
          <img
            src={MEDIA_ASSETS.logo.src}
            alt={brandName}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover scale-[1.03]"
          />
        )}
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-display text-lg sm:text-2xl font-medium tracking-wide text-white">
          {brandName}
        </span>
        <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#D8C3FF] mt-0.5">
          {subtitle}
        </span>
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={brandName}
        className="group whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4A7F5]"
      >
        {content}
      </button>
    );
  }

  return <div className="shrink-0">{content}</div>;
}
