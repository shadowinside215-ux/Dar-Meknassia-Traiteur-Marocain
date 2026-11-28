import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Building2, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/businessInfo';
import { EVENT_SERVICES, UI_COPY, pickLang } from '../data/content';
import {
  GoldRuleReveal,
  LineReveal,
  Reveal,
} from '../components/MotionPrimitives';
import { Language, PageId, ServiceSlug } from '../types';

interface ServicesPageProps {
  lang: Language;
  focusedSlug?: ServiceSlug;
  onNavigate: (page: PageId) => void;
}

export function ServicesPage({ lang, focusedSlug, onNavigate }: ServicesPageProps) {
  const copy = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    if (!focusedSlug) return;
    const timer = setTimeout(() => {
      const el = document.getElementById(`service-${focusedSlug}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [focusedSlug]);

  return (
    <div className="pt-24 lg:pt-28 bg-[#080808] text-[#F5F2EB]">
      <section className="py-16 lg:py-24 border-b border-[#DCC477]/20 moroccan-lattice-dark">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal immediate>
              <p className="text-xs tracking-[0.22em] uppercase text-[#DCC477] font-medium mb-4">
                {copy.servicesKicker}
              </p>
            </Reveal>
            <LineReveal immediate delay={0.05}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F5F2EB] leading-tight [text-wrap:balance]">
                {copy.servicesPageTitle}
              </h1>
            </LineReveal>
            <GoldRuleReveal immediate delay={0.18} className="max-w-[180px] mt-6" />
            <Reveal immediate delay={0.14}>
              <p className="mt-6 text-base sm:text-lg text-[#F5F2EB]/75 leading-relaxed">
                {copy.servicesPageSubtitle}
              </p>
            </Reveal>
          </div>

          <div className="mt-10 flex flex-wrap gap-2.5">
            {EVENT_SERVICES.map((service) => (
              <button
                key={service.slug}
                type="button"
                onClick={() => {
                  const el = document.getElementById(`service-${service.slug}`);
                  el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className="px-4 py-2 text-xs font-medium border border-[#DCC477]/30 bg-[#11100D] text-[#F5F2EB]/85 hover:border-[#DCC477] hover:text-[#DCC477] hover:-translate-y-0.5 transition-all whitespace-nowrap"
              >
                {pickLang(lang, service.titleFr, service.titleEn, service.titleAr)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Service Sections without image placeholder boxes */}
      <section className="bg-[#F7F2E8] text-[#171410] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 lg:space-y-10">
          {EVENT_SERVICES.map((service, index) => {
            const whatsappMsg = pickLang(
              lang,
              service.whatsappMsgFr,
              service.whatsappMsgEn,
              service.whatsappMsgAr
            );
            const whatsappHref = buildWhatsAppUrl(whatsappMsg);

            return (
              <Reveal key={service.slug} delay={index * 0.03}>
                <article
                  id={`service-${service.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center bg-[#EFE8DA] border border-[#C7B795]/50 hover:border-[#8C702B] transition-colors p-7 sm:p-10"
                >
                  <div className="lg:col-span-2 flex lg:flex-col items-baseline gap-3">
                    <span className="font-display text-4xl sm:text-5xl text-[#8C702B] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="lg:col-span-6">
                    <LineReveal>
                      <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#171410]">
                        {pickLang(lang, service.titleFr, service.titleEn, service.titleAr)}
                      </h2>
                    </LineReveal>
                    <p className="mt-3 text-base text-[#4B4337] leading-relaxed">
                      {pickLang(
                        lang,
                        service.descriptionFr,
                        service.descriptionEn,
                        service.descriptionAr
                      )}
                    </p>
                  </div>

                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#171410] text-[#F5F2EB] text-xs sm:text-sm font-semibold tracking-wide hover:bg-[#8C702B] transition-colors w-full sm:w-auto"
                    >
                      <MessageCircle className="w-4 h-4 text-[#DCC477] shrink-0" />
                      <span>{copy.inquireWhatsapp}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#171410]/30 text-[#171410] text-xs sm:text-sm font-semibold hover:border-[#171410] transition-colors w-full sm:w-auto"
                    >
                      <span>{copy.heroSecondaryCta}</span>
                      <ArrowIcon className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-[#080808] text-[#F5F2EB] py-16 lg:py-24 border-t border-[#DCC477]/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 p-8 sm:p-12 border border-[#DCC477]/35 bg-[#11100D]">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs tracking-[0.2em] uppercase text-[#DCC477] mb-3">
                <Building2 className="w-4 h-4" />
                <span>{copy.corporateBannerKicker}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#F5F2EB]">
                {copy.corporateBannerTitle}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#F5F2EB]/75 leading-relaxed">
                {copy.corporateBannerText}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('corporate')}
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#DCC477] text-[#080808] text-sm font-semibold tracking-wide hover:bg-[#F3E5B9] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{copy.corporateBannerCta}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
