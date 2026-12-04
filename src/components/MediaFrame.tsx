import { useEffect, useState } from 'react';
import { MEDIA_ASSETS } from '../config/mediaAssets';
import { MEDIA_PLACEHOLDERS } from '../config/mediaPlaceholders';
import { pickLang } from '../data/content';
import { Language } from '../types';
import { isImageDecoded, markImageDecoded } from '../utils/mediaPreloader';

interface MediaFrameProps {
  assetKey: string;
  lang: Language;
  theme?: 'purple' | 'white';
  aspectClass?: string;
  objectFit?: 'cover' | 'contain';
  className?: string;
  priority?: boolean;
}

export function MediaFrame({
  assetKey,
  lang,
  theme = 'purple',
  aspectClass = 'aspect-[4/3]',
  objectFit,
  className = '',
  priority = false,
}: MediaFrameProps) {
  const asset = MEDIA_ASSETS[assetKey];
  const placeholderSrc = MEDIA_PLACEHOLDERS[assetKey];

  const [loaded, setLoaded] = useState<boolean>(() =>
    asset ? isImageDecoded(asset.src) : false
  );
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!asset) return;
    setLoaded(isImageDecoded(asset.src));
    setRetryCount(0);
  }, [asset]);

  const label = asset
    ? pickLang(lang, asset.labelFr, asset.labelEn, asset.labelAr)
    : '';

  const resolvedFit = objectFit ?? asset?.fit ?? 'cover';
  const fitClass = resolvedFit === 'contain' ? 'object-contain' : 'object-cover';

  const bgSurface =
    theme === 'white'
      ? 'bg-[#F2ECFA] border border-[#DDD0F0]'
      : 'bg-[#34155A] border border-[#C4A7F5]/30';

  if (!asset) {
    return <div className={`relative overflow-hidden ${aspectClass} ${bgSurface} ${className}`} />;
  }

  const effectiveSrc =
    retryCount > 0 ? `${asset.src}?r=${retryCount}` : asset.src;

  const handleLoad = () => {
    markImageDecoded(asset.src);
    setLoaded(true);
  };

  const handleError = () => {
    // Retry automatically on transient weak-Wi-Fi dropouts
    if (retryCount < 2) {
      window.setTimeout(() => {
        setRetryCount((prev) => prev + 1);
      }, 900 * (retryCount + 1));
    }
  };

  return (
    <div className={`relative overflow-hidden ${aspectClass} ${bgSurface} ${className}`}>
      {/* Instant 0ms inline LQIP placeholder — ensures pictures are always visually present immediately */}
      {placeholderSrc && !loaded && (
        <img
          src={placeholderSrc}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 w-full h-full ${fitClass} scale-110 blur-md`}
        />
      )}

      <img
        src={effectiveSrc}
        alt={label}
        loading="eager"
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onLoad={handleLoad}
        onError={handleError}
        className={`relative w-full h-full ${fitClass} transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
