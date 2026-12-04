import { useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS, UI_COPY, pickLang } from '../data/content';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { MediaFrame } from '../components/MediaFrame';
import { VideoShowcase } from '../components/VideoShowcase';
import {
  FloatingLattice3D,
  ImageCurtain,
  LineReveal,
  PurpleDivider,
  PurpleRuleReveal,
  Reveal,
  ScrollDepth3D,
  TiltCard3D,
} from '../components/MotionPrimitives';
import { Language } from '../types';

interface GalleryPageProps {
  lang: Language;
}

export function GalleryPage({ lang }: GalleryPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const copy = UI_COPY[lang];

  return (
    <div className="pt-24 lg:pt-28 bg-[#1E0A36] text-white">
      <section className="relative py-16 lg:py-24 border-b border-[#D4AF37]/25 overflow-hidden">
        <FloatingLattice3D />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal immediate>
              <p className="text-xs tracking-[0.24em] uppercase text-[#E5C76B] font-medium mb-4">
                {copy.galleryKicker}
              </p>
            </Reveal>
            <LineReveal immediate delay={0.05}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-tight [text-wrap:balance]">
                {copy.galleryPageTitle}
              </h1>
            </LineReveal>
            <PurpleRuleReveal immediate tone="lavender" delay={0.18} className="max-w-[200px] mt-6" />
            <Reveal immediate delay={0.14}>
              <p className="mt-6 text-base sm:text-lg text-[#E4DAF5] leading-relaxed">
                {copy.galleryPageSubtitle}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white text-[#220E3A] py-16 lg:py-24 min-h-[55vh]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <VideoShowcase lang={lang} immediate />

          {GALLERY_ITEMS.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {GALLERY_ITEMS.map((item, idx) => {
                const title = pickLang(lang, item.titleFr, item.titleEn, item.titleAr);
                const caption = pickLang(lang, item.captionFr, item.captionEn, item.captionAr);

                return (
                  <ScrollDepth3D key={item.id} depth="subtle" className="h-full">
                    <TiltCard3D maxTilt={4.5} glareTone="gold" className="h-full">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="group w-full h-full text-start flex flex-col bg-[#FAF7F2] border border-[#DFD2EE] hover:border-[#D4AF37] shadow-[0_10px_30px_rgba(30,10,54,0.06)] hover:shadow-[0_20px_48px_rgba(30,10,54,0.14)] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D28D9]"
                      >
                        <div className="relative w-full overflow-hidden">
                          <ImageCurtain immediate={idx < 3} delay={(idx % 3) * 0.05}>
                            <MediaFrame
                              assetKey={item.assetKey}
                              lang={lang}
                              theme="white"
                              aspectClass="aspect-[4/3] w-full"
                              className="border-none transition-transform duration-700 group-hover:scale-[1.05]"
                              priority={idx < 3}
                            />
                          </ImageCurtain>

                          <span
                            aria-hidden="true"
                            className="absolute top-3.5 right-3.5 rtl:right-auto rtl:left-3.5 w-9 h-9 bg-[#1E0A36]/85 border border-[#D4AF37]/50 text-[#F3DF9E] flex items-center justify-center opacity-95 group-hover:bg-[#D4AF37] group-hover:text-[#1E0A36] transition-colors"
                          >
                            <Expand className="w-4 h-4" />
                          </span>
                        </div>

                        <div className="p-5 sm:p-6 flex-1">
                          <h2 className="font-display text-xl sm:text-2xl text-[#220E3A] group-hover:text-[#5B21B6] transition-colors leading-snug">
                            {title}
                          </h2>
                          <p className="mt-2 text-sm text-[#4D3866] leading-relaxed">
                            {caption}
                          </p>
                        </div>
                      </button>
                    </TiltCard3D>
                  </ScrollDepth3D>
                );
              })}
            </div>
          ) : (
            <Reveal>
              <div className="p-10 sm:p-16 bg-[#FAF7F2] border border-[#DDD0F0] text-center max-w-3xl mx-auto">
                <PurpleDivider className="max-w-[180px] mx-auto mb-6" />
                <h2 className="font-display text-3xl sm:text-4xl text-[#220E3A]">
                  {copy.galleryEmptyTitle}
                </h2>
                <p className="mt-4 text-base text-[#4D3866] leading-relaxed max-w-xl mx-auto">
                  {copy.galleryEmptyText}
                </p>
              </div>
            </Reveal>
          )}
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
