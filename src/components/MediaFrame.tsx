import { useState } from 'react';
import { MEDIA_ASSETS } from '../config/mediaAssets';
import { pickLang } from '../data/content';
import { Language } from '../types';

interface MediaFrameProps {
  assetKey: string;
  lang: Language;
  theme?: 'dark' | 'ivory';
  aspectClass?: string;
  objectFit?: 'cover' | 'contain';
  className?: string;
  priority?: boolean;
}

export function MediaFrame({
  assetKey,
  lang,
  theme = 'dark',
  aspectClass = 'aspect-[4/3]',
  objectFit = 'cover',
  className = '',
  priority = false,
}: MediaFrameProps) {
  const asset = MEDIA_ASSETS[assetKey];
  const [failed, setFailed] = useState(false);

  if (!asset) return null;

  const label = pickLang(lang, asset.labelFr, asset.labelEn, asset.labelAr);

  const containerColors =
    theme === 'ivory'
      ? 'bg-[#EFE8DA] border border-[#C7B795]/55 text-[#171410]'
      : 'bg-[#11100D] border border-[#DCC477]/25 text-[#F5F2EB]';

  return (
    <div className={`relative overflow-hidden ${aspectClass} ${containerColors} ${className}`}>
      {!failed ? (
        <img
          src={asset.src}
          alt={label}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full ${
            objectFit === 'contain' ? 'object-contain' : 'object-cover'
          }`}
        />
      ) : (
        <div
          className={`w-full h-full flex items-center justify-center p-6 text-center ${
            theme === 'ivory' ? 'bg-[#EFE8DA] text-[#171410]' : 'bg-[#11100D] text-[#F5F2EB]'
          }`}
        >
          <p className="font-display text-lg leading-snug max-w-[26ch]">{label}</p>
        </div>
      )}
    </div>
  );
}
