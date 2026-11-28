import { useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, Expand, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  buildWhatsAppUrl,
  getDefaultWhatsAppMessage,
} from '../config/businessInfo';
import {
  EVENT_SERVICES,
  GALLERY_ITEMS,
  UI_COPY,
  WHY_CHOOSE_ITEMS,
  pickLang,
} from '../data/content';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { MediaFrame } from '../components/MediaFrame';
import {
  GoldDivider,
  GoldRuleReveal,
  ImageCurtain,
  LineReveal,
  ParallaxMedia,
  Reveal,
} from '../components/MotionPrimitives';
import { Language, PageId, ServiceSlug } from '../types';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageId, serviceSlug?: ServiceSlug) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const copy = UI_COPY[lang];
  const shouldReduceMotion = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const whatsappUrl = buildWhatsAppUrl(getDefaultWhatsAppMessage(lang));

  const flagshipWedding = EVENT_SERVICES[0];
  const remainingServices = EVENT_SERVICES.slice(1);
  const previewGallery = GALLERY_ITEMS.slice(0, 6);

  return (
    <div>
      {/* HERO SECTION — FIRST UPLOADED PHOTO FULLY SHOWN */}
      <section className="relative min-h-[82vh] flex flex-col justify-center pt-24 sm:pt-32 lg:pt-36 pb-14 lg:pb-24 bg-[#080808] moroccan-lattice-dark overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_35%,rgba(220,196,119,0.12),transparent_52%)]"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 w-full my-auto py-8 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <Reveal immediate>
                <p className="text-xs sm:text-sm tracking-[0.24em] uppercase text-[#DCC477] font-medium mb-4">
                  {copy.heroKicker}
                </p>
              </Reveal>

              <LineReveal immediate delay={0.06}>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-medium text-[#F5F2EB] leading-[1.08] tracking-tight [text-wrap:balance]">
                  {copy.heroTitle}
                </h1>
              </LineReveal>

              <GoldRuleReveal immediate delay={0.18} className="max-w-xs mt-6" />

              <Reveal immediate delay={0.22}>
                <p className="mt-6 text-base sm:text-lg text-[#F5F2EB]/85 leading-relaxed max-w-xl">
                  {copy.heroSubtitle}
                </p>
              </Reveal>

              <Reveal immediate delay={0.3} className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#DCC477] text-[#080808] text-sm font-semibold tracking-wide hover:bg-[#F3E5B9] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap w-full sm:w-auto"
                >
                  <span>{copy.heroPrimaryCta}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 border border-[#DCC477]/65 bg-[#11100D]/80 text-[#F5F2EB] text-sm font-medium tracking-wide hover:border-[#DCC477] hover:text-[#DCC477] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap w-full sm:w-auto"
                >
                  <span>{copy.heroSecondaryCta}</span>
                </button>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="relative p-2.5 sm:p-3.5 border border-[#DCC477]/40 bg-[#11100D] shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 -left-2 w-5 h-5 border-t border-l border-[#DCC477]/80"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 -right-2 w-5 h-5 border-b border-r border-[#DCC477]/80"
                />

                <ImageCurtain immediate delay={0.14}>
                  <MediaFrame
                    assetKey="heroMain"
                    lang={lang}
                    aspectClass="aspect-[3/2] w-full"
                    objectFit="contain"
                    className="border-none bg-[#080808]"
                    priority
                  />
                </ImageCurtain>
              </motion.div>
            </div>
          </div>
        </div>

      </section>

      {/* A. CULINARY CRAFTSMANSHIP — SECOND UPLOADED PHOTO */}
      <section className="bg-[#F7F2E8] text-[#171410] py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-xs tracking-[0.22em] uppercase text-[#8C702B] font-semibold mb-4">
                  {copy.introKicker}
                </p>
              </Reveal>

              <LineReveal delay={0.05}>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#171410] leading-[1.12] [text-wrap:balance]">
                  {copy.introTitle}
                </h2>
              </LineReveal>

              <GoldRuleReveal delay={0.18} className="max-w-[160px] mt-7" />

              <Reveal delay={0.15} className="mt-7 space-y-4 text-[#4B4337] text-base leading-relaxed max-w-xl">
                <p>{copy.introText1}</p>
                <p>{copy.introText2}</p>
              </Reveal>

              <Reveal delay={0.22} className="mt-9">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="gold-link-sweep inline-flex items-center gap-3 pb-1 text-sm font-semibold text-[#171410] hover:text-[#8C702B] transition-colors"
                >
                  <span>{copy.introCta}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
              </Reveal>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-[500px] p-3 border border-[#8C702B]/35 rounded-t-[210px] bg-[#EFE8DA]">
                <ImageCurtain className="rounded-t-[198px] overflow-hidden">
                  <ParallaxMedia offset={16} className="rounded-t-[198px]">
                    <MediaFrame
                      assetKey="aboutAtelier"
                      lang={lang}
                      theme="ivory"
                      aspectClass="aspect-[4/4.8] w-full rounded-t-[198px]"
                      priority
                    />
                  </ParallaxMedia>
                </ImageCurtain>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. OUR SERVICES — TYPOGRAPHIC ARCHITECTURAL GRID (NO IMAGES) */}
      <section className="bg-[#080808] text-[#F5F2EB] py-24 lg:py-32 border-t border-[#DCC477]/20 moroccan-lattice-dark">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <Reveal>
                <p className="text-xs tracking-[0.22em] uppercase text-[#DCC477] font-medium mb-3">
                  {copy.servicesKicker}
                </p>
              </Reveal>
              <LineReveal delay={0.05}>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F5F2EB] [text-wrap:balance]">
                  {copy.servicesTitle}
                </h2>
              </LineReveal>
            </div>
            <Reveal delay={0.1}>
              <p className="text-sm sm:text-base text-[#F5F2EB]/70 max-w-md leading-relaxed">
                {copy.servicesSubtitle}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
            <Reveal>
              <article className="group relative h-full p-8 sm:p-10 bg-[#11100D]/90 border border-[#DCC477]/25 hover:border-[#DCC477]/80 transition-all duration-300 flex flex-col justify-between gap-8">
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-[#DCC477] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rtl:origin-right"
                />
                <div>
                  <span className="text-xs font-mono text-[#DCC477]/80 tabular-nums">01</span>
                  <h3 className="font-display text-3xl sm:text-4xl text-[#F5F2EB] mt-2 group-hover:text-[#F3E5B9] transition-colors">
                    {pickLang(
                      lang,
                      flagshipWedding.titleFr,
                      flagshipWedding.titleEn,
                      flagshipWedding.titleAr
                    )}
                  </h3>
                  <p className="text-sm sm:text-base text-[#F5F2EB]/75 mt-4 leading-relaxed max-w-lg">
                    {pickLang(
                      lang,
                      flagshipWedding.descriptionFr,
                      flagshipWedding.descriptionEn,
                      flagshipWedding.descriptionAr
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('services', flagshipWedding.slug)}
                  className="gold-link-sweep inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase text-[#DCC477] self-start"
                >
                  <span>{copy.discoverService}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </button>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="group relative h-full p-8 sm:p-10 bg-[#15120B]/95 border border-[#DCC477]/45 hover:border-[#DCC477] transition-all duration-300 flex flex-col justify-between gap-8">
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-[#DCC477] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rtl:origin-right"
                />
                <div>
                  <span className="text-xs font-mono text-[#DCC477] tabular-nums">08</span>
                  <h3 className="font-display text-3xl sm:text-4xl text-[#F3E5B9] mt-2">
                    {copy.corporateCardTitle}
                  </h3>
                  <p className="text-sm sm:text-base text-[#F5F2EB]/80 mt-4 leading-relaxed max-w-lg">
                    {copy.corporateCardShort}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('corporate')}
                  className="gold-link-sweep inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase text-[#DCC477] self-start"
                >
                  <span>{copy.discoverService}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </button>
              </article>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {remainingServices.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.05}>
                <article className="group h-full p-7 bg-[#11100D]/80 border border-[#DCC477]/20 hover:border-[#DCC477]/70 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-6">
                  <div>
                    <span className="text-[11px] font-mono text-[#DCC477]/80 tabular-nums">
                      {String(idx + 2).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-2xl text-[#F5F2EB] mt-2 group-hover:text-[#F3E5B9] transition-colors">
                      {pickLang(lang, service.titleFr, service.titleEn, service.titleAr)}
                    </h3>
                    <p className="text-sm text-[#F5F2EB]/70 mt-2.5 leading-relaxed">
                      {pickLang(lang, service.shortFr, service.shortEn, service.shortAr)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', service.slug)}
                    className="gold-link-sweep inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#DCC477] self-start"
                  >
                    <span>{copy.discoverService}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* C. GALLERY PREVIEW — REAL PHOTOGRAPHY SHOWCASE (Warm Ivory) */}
      <section className="bg-[#F7F2E8] text-[#171410] py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <Reveal>
                <p className="text-xs tracking-[0.22em] uppercase text-[#8C702B] font-semibold mb-3">
                  {copy.galleryKicker}
                </p>
              </Reveal>
              <LineReveal delay={0.05}>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#171410]">
                  {copy.galleryTitle}
                </h2>
              </LineReveal>
            </div>
            <Reveal delay={0.1}>
              <p className="text-sm sm:text-base text-[#4B4337] max-w-md leading-relaxed">
                {copy.gallerySubtitle}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {previewGallery.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative w-full h-full flex flex-col text-start bg-[#EFE8DA] border border-[#C7B795]/50 hover:border-[#8C702B] transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C702B]"
                >
                  <div className="relative w-full overflow-hidden">
                    <ImageCurtain delay={idx * 0.05}>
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
                      className="absolute top-3.5 right-3.5 rtl:right-auto rtl:left-3.5 w-9 h-9 bg-[#080808]/80 text-[#DCC477] flex items-center justify-center group-hover:bg-[#DCC477] group-hover:text-[#080808] transition-colors"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <p className="font-display text-xl sm:text-2xl text-[#171410] group-hover:text-[#8C702B] transition-colors">
                      {pickLang(lang, item.titleFr, item.titleEn, item.titleAr)}
                    </p>
                    <p className="mt-1.5 text-sm text-[#4B4337] leading-relaxed">
                      {pickLang(lang, item.captionFr, item.captionEn, item.captionAr)}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-3 px-8 py-4 border border-[#171410] text-[#171410] text-sm font-semibold tracking-wide hover:bg-[#171410] hover:text-[#F5F2EB] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>{copy.viewFullGallery}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* D. WHY CHOOSE DAR MEKNASSIA + CORPORATE CALLOUT (Deep Obsidian, NO IMAGES) */}
      <section className="bg-[#080808] text-[#F5F2EB] py-24 lg:py-32 border-t border-[#DCC477]/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <Reveal>
              <p className="text-xs tracking-[0.22em] uppercase text-[#DCC477] font-medium mb-3">
                {copy.whyKicker}
              </p>
            </Reveal>
            <LineReveal delay={0.05}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F5F2EB] [text-wrap:balance]">
                {copy.whyTitle}
              </h2>
            </LineReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-t border-b border-[#DCC477]/20 divide-y md:divide-y-0 md:divide-x lg:divide-x divide-[#DCC477]/20 rtl:divide-x-reverse">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <Reveal
                key={item.index}
                delay={idx * 0.06}
                className="group relative p-6 lg:p-7 flex flex-col justify-between hover:bg-[#11100D]/80 transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-[#DCC477] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rtl:origin-right"
                />
                <div>
                  <span className="font-display text-2xl text-[#DCC477] tabular-nums">
                    {item.index}.
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl text-[#F5F2EB] mt-4 leading-snug">
                    {pickLang(lang, item.titleFr, item.titleEn, item.titleAr)}
                  </h3>
                  <p className="mt-3 text-sm text-[#F5F2EB]/70 leading-relaxed">
                    {pickLang(lang, item.textFr, item.textEn, item.textAr)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} className="mt-16">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-8 sm:p-12 border border-[#DCC477]/35 bg-[#11100D] moroccan-lattice-dark">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2.5 text-xs tracking-[0.2em] uppercase text-[#DCC477] mb-3">
                  <Building2 className="w-4 h-4" />
                  <span>{copy.corporateBannerKicker}</span>
                </div>
                <LineReveal>
                  <h3 className="font-display text-3xl sm:text-4xl text-[#F5F2EB] leading-tight [text-wrap:balance]">
                    {copy.corporateBannerTitle}
                  </h3>
                </LineReveal>
                <p className="mt-4 text-sm sm:text-base text-[#F5F2EB]/75 leading-relaxed">
                  {copy.corporateBannerText}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('corporate')}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#DCC477] text-[#080808] text-xs sm:text-sm font-semibold tracking-wide hover:bg-[#F3E5B9] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 self-start lg:self-center"
              >
                <span>{copy.corporateBannerCta}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* E. FINAL CALL TO ACTION */}
      <section className="bg-[#F7F2E8] text-[#171410] py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Reveal className="flex flex-col items-center">
            <GoldDivider className="w-full max-w-xs mx-auto mb-9" />
            <LineReveal>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#171410] leading-tight [text-wrap:balance]">
                {copy.finalCtaTitle}
              </h2>
            </LineReveal>
            <p className="mt-5 text-base sm:text-lg text-[#4B4337] leading-relaxed max-w-2xl mx-auto">
              {copy.finalCtaText}
            </p>
            <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#171410] text-[#F5F2EB] text-sm font-semibold tracking-wide hover:bg-[#8C702B] transition-all duration-200 hover:-translate-y-0.5 w-full sm:w-auto"
              >
                <span>{copy.finalCtaButton}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-[#171410] text-[#171410] text-sm font-semibold tracking-wide hover:bg-[#171410] hover:text-[#F5F2EB] transition-colors w-full sm:w-auto"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{copy.finalCtaWhatsapp}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <GalleryLightbox
        items={previewGallery}
        activeIndex={lightboxIndex}
        lang={lang}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
