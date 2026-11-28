import { useState } from 'react';
import { Expand } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { GALLERY_ITEMS, UI_COPY, pickLang } from '../data/content';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { MediaFrame } from '../components/MediaFrame';
import {
  GoldRuleReveal,
  ImageCurtain,
  LineReveal,
  Reveal,
} from '../components/MotionPrimitives';
import { Language } from '../types';

interface GalleryPageProps {
  lang: Language;
}

export function GalleryPage({ lang }: GalleryPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const copy = UI_COPY[lang];

  return (
    <div className="pt-24 lg:pt-28 bg-[#080808] text-[#F5F2EB]">
      <section className="py-16 lg:py-24 border-b border-[#DCC477]/20 moroccan-lattice-dark">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal immediate>
              <p className="text-xs tracking-[0.22em] uppercase text-[#DCC477] font-medium mb-4">
                {copy.galleryKicker}
              </p>
            </Reveal>
            <LineReveal immediate delay={0.05}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F5F2EB] leading-tight [text-wrap:balance]">
                {copy.galleryPageTitle}
              </h1>
            </LineReveal>
            <GoldRuleReveal immediate delay={0.18} className="max-w-[180px] mt-6" />
            <Reveal immediate delay={0.14}>
              <p className="mt-6 text-base sm:text-lg text-[#F5F2EB]/75 leading-relaxed">
                {copy.galleryPageSubtitle}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F2E8] text-[#171410] py-16 lg:py-24 min-h-[55vh]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {GALLERY_ITEMS.map((item, idx) => {
              const title = pickLang(lang, item.titleFr, item.titleEn, item.titleAr);
              const caption = pickLang(lang, item.captionFr, item.captionEn, item.captionAr);

              return (
                <motion.div
                  key={item.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.04, 0.35),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group w-full h-full text-start flex flex-col bg-[#EFE8DA] border border-[#C7B795]/50 hover:border-[#8C702B] transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C702B]"
                  >
                    <div className="relative w-full overflow-hidden">
                      <ImageCurtain immediate={idx < 3}>
                        <MediaFrame
                          assetKey={item.assetKey}
                          lang={lang}
                          theme="ivory"
                          aspectClass="aspect-[4/3] w-full"
                          className="border-none transition-transform duration-700 group-hover:scale-[1.04]"
                          priority={idx < 3}
                        />
                      </ImageCurtain>

                      <span
                        aria-hidden="true"
                        className="absolute top-3.5 right-3.5 rtl:right-auto rtl:left-3.5 w-9 h-9 bg-[#080808]/85 text-[#DCC477] flex items-center justify-center opacity-90 group-hover:bg-[#DCC477] group-hover:text-[#080808] transition-colors"
                      >
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="p-5 sm:p-6 flex-1">
                      <h2 className="font-display text-xl sm:text-2xl text-[#171410] group-hover:text-[#8C702B] transition-colors">
                        {title}
                      </h2>
                      <p className="mt-1.5 text-sm text-[#4B4337] leading-relaxed">
                        {caption}
                      </p>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        lang={lang}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
