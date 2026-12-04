import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { pickLang } from '../data/content';
import { GalleryItem, Language } from '../types';
import { MediaFrame } from './MediaFrame';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  lang: Language;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  lang,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  const activeItem = isOpen && activeIndex !== null ? items[activeIndex] : null;
  const goPrev = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };
  const goNext = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % items.length);
  };

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={pickLang(lang, activeItem.titleFr, activeItem.titleEn, activeItem.titleAr)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] bg-[#1A0830]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={pickLang(lang, 'Fermer', 'Close', 'إغلاق')}
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 w-11 h-11 border border-[#C4A7F5]/55 bg-[#280F47] text-white hover:bg-white hover:text-[#280F47] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label={pickLang(lang, 'Précédent', 'Previous', 'السابق')}
                className="hidden sm:flex fixed left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 border border-[#C4A7F5]/45 bg-[#280F47]/90 text-white hover:bg-white hover:text-[#280F47] items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label={pickLang(lang, 'Suivant', 'Next', 'التالي')}
                className="hidden sm:flex fixed right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 border border-[#C4A7F5]/45 bg-[#280F47]/90 text-white hover:bg-white hover:text-[#280F47] items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-4xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <MediaFrame
              assetKey={activeItem.assetKey}
              lang={lang}
              theme="purple"
              aspectClass="aspect-[4/3] sm:aspect-[16/10] max-h-[68vh] mx-auto"
              objectFit="contain"
              priority
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1 text-white">
              <div>
                <h3 className="font-display text-2xl text-white">
                  {pickLang(lang, activeItem.titleFr, activeItem.titleEn, activeItem.titleAr)}
                </h3>
                <p className="text-sm text-[#E4DAF5] mt-1 leading-relaxed">
                  {pickLang(lang, activeItem.captionFr, activeItem.captionEn, activeItem.captionAr)}
                </p>
              </div>
              <span className="text-xs font-mono text-[#C4A7F5] tabular-nums shrink-0">
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
            </div>

            {items.length > 1 && (
              <div className="sm:hidden flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={goPrev}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 border border-[#C4A7F5]/50 bg-[#280F47] text-white text-xs font-semibold"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{pickLang(lang, 'Précédent', 'Previous', 'السابق')}</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 border border-[#C4A7F5]/50 bg-[#280F47] text-white text-xs font-semibold"
                >
                  <span>{pickLang(lang, 'Suivant', 'Next', 'التالي')}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
