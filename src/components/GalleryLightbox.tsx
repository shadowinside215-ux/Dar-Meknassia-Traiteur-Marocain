import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MEDIA_ASSETS } from '../config/mediaAssets';
import { pickLang } from '../data/content';
import { GalleryItem, Language } from '../types';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  lang: Language;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  lang,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const [mediaError, setMediaError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const item = activeIndex !== null ? items[activeIndex] : null;
  const asset = item ? MEDIA_ASSETS[item.assetKey] : null;

  useEffect(() => {
    setMediaError(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  const title = item ? pickLang(lang, item.titleFr, item.titleEn, item.titleAr) : '';
  const caption = item
    ? pickLang(lang, item.captionFr, item.captionEn, item.captionAr)
    : '';

  const handlePrev = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % items.length);
  };

  return (
    <AnimatePresence>
      {activeIndex !== null && item && asset && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] bg-[#080808]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          onClick={onClose}
        >
          <div
            className="flex items-center justify-between max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs tracking-wider text-[#DCC477] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={pickLang(lang, 'Fermer', 'Close', 'إغلاق')}
              className="inline-flex items-center justify-center w-10 h-10 border border-[#DCC477]/45 text-[#F5F2EB] hover:bg-[#DCC477] hover:text-[#080808] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center max-w-5xl w-full mx-auto my-3 sm:my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label={pickLang(lang, 'Précédent', 'Previous', 'السابق')}
                className="hidden sm:inline-flex items-center justify-center w-11 h-11 border border-[#DCC477]/40 text-[#F5F2EB] hover:border-[#DCC477] hover:text-[#DCC477] transition-colors shrink-0 mx-4"
              >
                {lang === 'ar' ? (
                  <ChevronRight className="w-5 h-5" />
                ) : (
                  <ChevronLeft className="w-5 h-5" />
                )}
              </button>
            )}

            <div className="relative w-full max-h-[65vh] sm:max-h-[74vh] aspect-[4/3] sm:aspect-[16/10] bg-[#11100D] border border-[#DCC477]/30 flex items-center justify-center overflow-hidden">
              {!mediaError ? (
                <img
                  src={asset.src}
                  alt={title}
                  referrerPolicy="no-referrer"
                  onError={() => setMediaError(true)}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="p-8 text-center">
                  <p className="font-display text-2xl text-[#F5F2EB] mb-2">{title}</p>
                  <p className="text-sm text-[#F5F2EB]/70 max-w-md mx-auto">{caption}</p>
                </div>
              )}
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label={pickLang(lang, 'Suivant', 'Next', 'التالي')}
                className="hidden sm:inline-flex items-center justify-center w-11 h-11 border border-[#DCC477]/40 text-[#F5F2EB] hover:border-[#DCC477] hover:text-[#DCC477] transition-colors shrink-0 mx-4"
              >
                {lang === 'ar' ? (
                  <ChevronLeft className="w-5 h-5" />
                ) : (
                  <ChevronRight className="w-5 h-5" />
                )}
              </button>
            )}
          </div>

          <div
            className="max-w-3xl w-full mx-auto text-center space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1">
              <h3 className="font-display text-lg sm:text-2xl text-[#F5F2EB]">{title}</h3>
              {caption && (
                <p className="text-xs sm:text-sm text-[#F5F2EB]/75 leading-relaxed">
                  {caption}
                </p>
              )}
            </div>

            {items.length > 1 && (
              <div className="flex sm:hidden items-center justify-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={pickLang(lang, 'Précédent', 'Previous', 'السابق')}
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#DCC477]/45 bg-[#11100D] text-[#DCC477] active:bg-[#DCC477] active:text-[#080808]"
                >
                  {lang === 'ar' ? (
                    <ChevronRight className="w-5 h-5" />
                  ) : (
                    <ChevronLeft className="w-5 h-5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={pickLang(lang, 'Suivant', 'Next', 'التالي')}
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#DCC477]/45 bg-[#11100D] text-[#DCC477] active:bg-[#DCC477] active:text-[#080808]"
                >
                  {lang === 'ar' ? (
                    <ChevronLeft className="w-5 h-5" />
                  ) : (
                    <ChevronRight className="w-5 h-5" />
                  )}
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
