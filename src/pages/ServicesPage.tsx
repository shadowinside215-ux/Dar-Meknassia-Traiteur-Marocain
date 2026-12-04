import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Building2, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  getServiceWhatsAppMessage,
} from '../config/businessInfo';
import { EVENT_SERVICES, UI_COPY, pickLang } from '../data/content';
import {
  FloatingLattice3D,
  LineReveal,
  PurpleRuleReveal,
  Reveal,
  ScrollDepth3D,
  TiltCard3D,
} from '../components/MotionPrimitives';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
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
    <div className="pt-24 lg:pt-28 bg-[#1E0A36] text-white">
      <section className="relative py-16 lg:py-24 border-b border-[#D4AF37]/25 overflow-hidden">
        <FloatingLattice3D />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal immediate>
              <p className="text-xs tracking-[0.24em] uppercase text-[#E5C76B] font-medium mb-4">
                {copy.servicesKicker}
              </p>
            </Reveal>
            <LineReveal immediate delay={0.05}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-tight [text-wrap:balance]">
                {copy.servicesPageTitle}
              </h1>
            </LineReveal>
            <PurpleRuleReveal immediate tone="lavender" delay={0.18} className="max-w-[200px] mt-6" />
            <Reveal immediate delay={0.14}>
              <p className="mt-6 text-base sm:text-lg text-[#E4DAF5] leading-relaxed">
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
                className="px-4 py-2 text-xs font-medium border border-[#D4AF37]/45 bg-[#2B104C]/90 text-white hover:border-[#F3DF9E] hover:bg-[#E5C76B] hover:text-[#1D0934] hover:-translate-y-0.5 transition-all whitespace-nowrap"
              >
                {pickLang(lang, service.titleFr, service.titleEn, service.titleAr)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FAF7F2] text-[#220E3A] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {EVENT_SERVICES.map((service, index) => (
            <ScrollDepth3D key={service.slug} depth="subtle" className="h-full">
              <TiltCard3D maxTilt={3.8} glareTone="gold" className="h-full">
                <article
                  id={`service-${service.slug}`}
                  className="group relative h-full bg-white border border-[#DFD2EE] hover:border-[#D4AF37] shadow-[0_18px_50px_rgba(30,10,54,0.07)] transition-colors p-8 sm:p-10 flex flex-col justify-between gap-8 overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#5B21B6] via-[#D4AF37] to-[#5B21B6] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rtl:origin-right"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="inline-block px-3 py-1 bg-[#280F47] border border-[#D4AF37]/55 text-xs font-mono text-[#F3DF9E] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="h-px flex-1 bg-gradient-to-r from-[#DFD2EE] to-transparent" />
                    </div>

                    <LineReveal>
                      <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#220E3A]">
                        {pickLang(lang, service.titleFr, service.titleEn, service.titleAr)}
                      </h2>
                    </LineReveal>
                    <PurpleRuleReveal tone="purple" className="max-w-[110px] mt-4" />
                    <p className="mt-5 text-base text-[#4D3866] leading-relaxed">
                      {pickLang(
                        lang,
                        service.descriptionFr,
                        service.descriptionEn,
                        service.descriptionAr
                      )}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl(
                        getServiceWhatsAppMessage(
                          lang,
                          pickLang(lang, service.titleFr, service.titleEn, service.titleAr)
                        )
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#187A42] hover:bg-[#146436] text-white border border-[#D4AF37]/60 text-xs sm:text-sm font-semibold tracking-wide transition-colors w-full sm:w-auto"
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
                      className="btn-luxury-purple inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-xs sm:text-sm font-semibold tracking-wide w-full sm:w-auto"
                    >
                      <span>{copy.heroSecondaryCta}</span>
                      <ArrowIcon className="w-4 h-4" />
                    </button>

                    <a
                      href={`tel:${BUSINESS_INFO.phoneTel}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#5B21B6]/40 bg-[#FAF7F2] text-[#220E3A] text-xs sm:text-sm font-semibold hover:border-[#D4AF37] hover:bg-[#280F47] hover:text-white transition-all w-full sm:w-auto"
                    >
                      <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span dir="ltr" className="tabular-nums">
                        {BUSINESS_INFO.phoneDisplay}
                      </span>
                    </a>
                  </div>
                </article>
              </TiltCard3D>
            </ScrollDepth3D>
          ))}
        </div>
      </section>

      <section className="relative bg-[#1E0A36] text-white py-16 lg:py-24 border-t border-[#D4AF37]/25 overflow-hidden">
        <FloatingLattice3D />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollDepth3D depth="medium">
            <TiltCard3D maxTilt={3} glareTone="gold">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-8 sm:p-12 border border-[#D4AF37]/45 bg-[#2B104C]/95">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2.5 text-xs tracking-[0.22em] uppercase text-[#E5C76B] mb-3">
                    <Building2 className="w-4 h-4" />
                    <span>{copy.corporateBannerKicker}</span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl text-white">
                    {copy.corporateBannerTitle}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#E4DAF5] leading-relaxed">
                    {copy.corporateBannerText}
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => onNavigate('corporate')}
                    className="btn-luxury-gold inline-flex items-center gap-3 px-7 py-3.5 text-sm font-semibold tracking-wide whitespace-nowrap"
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
    </div>
  );
}
