import { useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, Expand, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  getDefaultWhatsAppMessage,
} from '../config/businessInfo';
import {
  GALLERY_ITEMS,
  UI_COPY,
  WHY_CHOOSE_ITEMS,
  pickLang,
} from '../data/content';
import { CinematicHero } from '../components/CinematicHero';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { MediaFrame } from '../components/MediaFrame';
import { ServicesCarousel3D } from '../components/ServicesCarousel3D';
import {
  FloatingLattice3D,
  ImageCurtain,
  LineReveal,
  ParallaxMedia,
  PurpleDivider,
  PurpleRuleReveal,
  Reveal,
  ScrollDepth3D,
  TiltCard3D,
} from '../components/MotionPrimitives';
import { VideoShowcase } from '../components/VideoShowcase';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { Language, PageId, ServiceSlug } from '../types';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageId, serviceSlug?: ServiceSlug) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const copy = UI_COPY[lang];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const workItems = GALLERY_ITEMS;

  return (
    <div>
      {/* FULL-SCREEN CINEMATIC 3D HERO */}
      <CinematicHero lang={lang} onNavigate={onNavigate} />

      {/* A. CULINARY CRAFTSMANSHIP (Warm Ivory & Royal Purple with 3D Parallax Arch) */}
      <section className="relative bg-[#FAF7F2] text-[#220E3A] py-24 lg:py-32 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-xs tracking-[0.24em] uppercase text-[#6D28D9] font-semibold mb-4">
                  {copy.introKicker}
                </p>
              </Reveal>

              <LineReveal delay={0.05}>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#220E3A] leading-[1.12] [text-wrap:balance]">
                  {copy.introTitle}
                </h2>
              </LineReveal>

              <PurpleRuleReveal tone="purple" delay={0.18} className="max-w-[180px] mt-7" />

              <Reveal
                delay={0.14}
                className="mt-7 space-y-4 text-[#4B3664] text-base leading-relaxed max-w-xl"
              >
                <p>{copy.introText1}</p>
                <p>{copy.introText2}</p>
              </Reveal>

              <Reveal delay={0.22} className="mt-9">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="purple-link-sweep inline-flex items-center gap-3 pb-1 text-sm font-semibold text-[#5B21B6] hover:text-[#3B1373] transition-colors"
                >
                  <span>{copy.introCta}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
              </Reveal>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <ScrollDepth3D depth="deep" className="w-full max-w-[520px]">
                <TiltCard3D maxTilt={4.5} glareTone="gold" className="rounded-t-[220px]">
                  <div className="relative p-3 sm:p-4 border border-[#D4AF37]/55 rounded-t-[220px] bg-gradient-to-b from-[#280F47] to-[#1E0A36] shadow-[0_28px_70px_rgba(30,10,54,0.22)]">
                    <ImageCurtain className="rounded-t-[204px] overflow-hidden">
                      <ParallaxMedia offset={22} className="rounded-t-[204px]">
                        <MediaFrame
                          assetKey="maisonCake"
                          lang={lang}
                          theme="purple"
                          objectFit="cover"
                          aspectClass="aspect-[4/4.6] w-full rounded-t-[204px]"
                          className="border-none"
                        />
                      </ParallaxMedia>
                    </ImageCurtain>
                    <div className="pt-4 pb-2 px-4 text-center">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#E5C76B]">
                        {copy.heroFactLocationVal} · {copy.heroFactScopeVal}
                      </p>
                    </div>
                  </div>
                </TiltCard3D>
              </ScrollDepth3D>
            </div>
          </div>
        </div>
      </section>

      {/* B. NOS PRESTATIONS — SCROLL-DRIVEN 3D CIRCULAR CAROUSEL */}
      <ServicesCarousel3D lang={lang} onNavigate={onNavigate} />

      {/* C. NOS RÉALISATIONS / OUR WORK — AUTHENTIC CLIENT REELS & 19 REAL PHOTOGRAPHS */}
      <section className="bg-white text-[#220E3A] py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <Reveal>
                <p className="text-xs tracking-[0.24em] uppercase text-[#6D28D9] font-semibold mb-3">
                  {copy.galleryKicker}
                </p>
              </Reveal>
              <LineReveal delay={0.05}>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#220E3A]">
                  {copy.galleryTitle}
                </h2>
              </LineReveal>
            </div>
            <Reveal delay={0.1}>
              <p className="text-sm sm:text-base text-[#4D3866] max-w-md leading-relaxed">
                {copy.gallerySubtitle}
              </p>
            </Reveal>
          </div>

          {/* Authentic Client Reels Showcase: Notre savoir-faire en images */}
          <VideoShowcase lang={lang} />

          {workItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {workItems.map((item, idx) => (
                <ScrollDepth3D key={item.id} depth="subtle" className="h-full">
                  <TiltCard3D maxTilt={4.5} glareTone="gold" className="h-full">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="group relative w-full h-full flex flex-col text-start bg-[#FAF7F2] border border-[#DFD2EE] hover:border-[#D4AF37] shadow-[0_10px_30px_rgba(30,10,54,0.06)] hover:shadow-[0_20px_48px_rgba(30,10,54,0.14)] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D28D9]"
                    >
                      <div className="relative w-full overflow-hidden">
                        <ImageCurtain delay={(idx % 3) * 0.05}>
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
                          className="absolute top-3.5 right-3.5 rtl:right-auto rtl:left-3.5 w-9 h-9 bg-[#1E0A36]/85 border border-[#D4AF37]/50 text-[#F3DF9E] flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-[#1E0A36] transition-colors"
                        >
                          <Expand className="w-4 h-4" />
                        </span>
                      </div>
                      <div className="p-5 sm:p-6 flex-1">
                        <p className="font-display text-xl sm:text-2xl text-[#220E3A] group-hover:text-[#5B21B6] transition-colors leading-snug">
                          {pickLang(lang, item.titleFr, item.titleEn, item.titleAr)}
                        </p>
                        <p className="mt-2 text-sm text-[#4D3866] leading-relaxed">
                          {pickLang(lang, item.captionFr, item.captionEn, item.captionAr)}
                        </p>
                      </div>
                    </button>
                  </TiltCard3D>
                </ScrollDepth3D>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="p-10 sm:p-14 bg-[#FAF7F2] border border-[#DDD0F0] text-center max-w-3xl mx-auto">
                <PurpleDivider className="max-w-[180px] mx-auto mb-6" />
                <h3 className="font-display text-2xl sm:text-3xl text-[#220E3A]">
                  {copy.galleryEmptyTitle}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#4D3866] leading-relaxed max-w-xl mx-auto">
                  {copy.galleryEmptyText}
                </p>
              </div>
            </Reveal>
          )}

          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="btn-luxury-purple inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold tracking-wide"
            >
              <span>{copy.viewFullGallery}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* D. WHY CHOOSE DAR MEKNASSIA + CORPORATE 3D CALLOUT */}
      <section className="relative bg-[#1E0A36] text-white py-24 lg:py-32 border-t border-[#D4AF37]/25 overflow-hidden">
        <FloatingLattice3D />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <Reveal>
              <p className="text-xs tracking-[0.24em] uppercase text-[#E5C76B] font-medium mb-3">
                {copy.whyKicker}
              </p>
            </Reveal>
            <LineReveal delay={0.05}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-white [text-wrap:balance]">
                {copy.whyTitle}
              </h2>
            </LineReveal>
          </div>

          <ScrollDepth3D depth="subtle">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-t border-b border-[#D4AF37]/30 divide-y md:divide-y-0 md:divide-x lg:divide-x divide-[#D4AF37]/25 rtl:divide-x-reverse bg-[#280F47]/55 backdrop-blur-sm">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <Reveal
                  key={item.index}
                  delay={idx * 0.05}
                  className="group relative p-6 lg:p-7 flex flex-col justify-between hover:bg-[#34155A]/80 transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#F3DF9E] to-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rtl:origin-right"
                  />
                  <div>
                    <span className="font-display text-2xl text-[#E5C76B] tabular-nums">
                      {item.index}.
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl text-white mt-4 leading-snug">
                      {pickLang(lang, item.titleFr, item.titleEn, item.titleAr)}
                    </h3>
                    <p className="mt-3 text-sm text-[#E4DAF5]/85 leading-relaxed">
                      {pickLang(lang, item.textFr, item.textEn, item.textAr)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </ScrollDepth3D>

          <ScrollDepth3D depth="medium" className="mt-16">
            <TiltCard3D maxTilt={3} glareTone="gold">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-8 sm:p-10 lg:p-12 border border-[#D4AF37]/45 bg-[#2B104C]/95 shadow-[0_28px_70px_rgba(10,3,22,0.5)]">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2.5 text-xs tracking-[0.22em] uppercase text-[#E5C76B] mb-3">
                    <Building2 className="w-4 h-4" />
                    <span>{copy.corporateBannerKicker}</span>
                  </div>
                  <LineReveal>
                    <h3 className="font-display text-3xl sm:text-4xl text-white leading-tight [text-wrap:balance]">
                      {copy.corporateBannerTitle}
                    </h3>
                  </LineReveal>
                  <p className="mt-4 text-sm sm:text-base text-[#E4DAF5] leading-relaxed max-w-xl">
                    {copy.corporateBannerText}
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => onNavigate('corporate')}
                    className="btn-luxury-gold inline-flex items-center gap-3 px-7 py-4 text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap"
                  >
                    <span>{copy.corporateBannerCta}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </TiltCard3D>
          </ScrollDepth3D>
        </div>
      </section>

      {/* E. FINAL CALL TO ACTION (Warm Ivory & Champagne Gold) */}
      <section className="bg-[#FAF7F2] text-[#220E3A] py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <ScrollDepth3D depth="subtle">
            <div className="flex flex-col items-center">
              <PurpleDivider tone="purple" className="w-full max-w-xs mx-auto mb-9" />
              <LineReveal>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#220E3A] leading-tight [text-wrap:balance]">
                  {copy.finalCtaTitle}
                </h2>
              </LineReveal>
              <p className="mt-5 text-base sm:text-lg text-[#4D3866] leading-relaxed max-w-2xl mx-auto">
                {copy.finalCtaText}
              </p>
              <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto">
                <a
                  href={buildWhatsAppUrl(getDefaultWhatsAppMessage(lang))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#187A42] hover:bg-[#146436] text-white border border-[#D4AF37]/65 text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>
                    {pickLang(
                      lang,
                      'Commander sur WhatsApp',
                      'Order on WhatsApp',
                      'اطلبوا عبر واتساب'
                    )}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="btn-luxury-purple inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-semibold tracking-wide w-full sm:w-auto"
                >
                  <span>{copy.finalCtaButton}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${BUSINESS_INFO.phoneTel}`}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-[#5B21B6]/70 bg-white text-[#34135E] text-sm font-semibold tracking-wide hover:border-[#D4AF37] hover:bg-[#280F47] hover:text-white transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  <span dir="ltr" className="tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>
          </ScrollDepth3D>
        </div>
      </section>

      <GalleryLightbox
        items={workItems}
        activeIndex={lightboxIndex}
        lang={lang}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
