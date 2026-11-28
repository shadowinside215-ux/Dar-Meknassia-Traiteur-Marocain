import { ArrowLeft, ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  getDefaultWhatsAppMessage,
} from '../config/businessInfo';
import { UI_COPY, WHY_CHOOSE_ITEMS, pickLang } from '../data/content';
import {
  GoldDivider,
  GoldRuleReveal,
  LineReveal,
  Reveal,
} from '../components/MotionPrimitives';
import { Language, PageId } from '../types';

interface AboutPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ lang, onNavigate }: AboutPageProps) {
  const copy = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const whatsappUrl = buildWhatsAppUrl(getDefaultWhatsAppMessage(lang));
  const addressFull = pickLang(
    lang,
    BUSINESS_INFO.addressFr,
    BUSINESS_INFO.addressEn,
    BUSINESS_INFO.addressAr
  );

  return (
    <div className="pt-24 lg:pt-28 bg-[#080808] text-[#F5F2EB]">
      <section className="py-16 lg:py-24 border-b border-[#DCC477]/20 moroccan-lattice-dark">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal immediate>
              <p className="text-xs tracking-[0.22em] uppercase text-[#DCC477] font-medium mb-4">
                {copy.introKicker}
              </p>
            </Reveal>
            <LineReveal immediate delay={0.05}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F5F2EB] leading-tight [text-wrap:balance]">
                {copy.aboutPageTitle}
              </h1>
            </LineReveal>
            <GoldRuleReveal immediate delay={0.18} className="max-w-[180px] mt-6" />
            <Reveal immediate delay={0.15}>
              <p className="mt-6 text-base sm:text-lg text-[#F5F2EB]/75 leading-relaxed">
                {copy.aboutPageSubtitle}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Clean Editorial Narrative without placeholder boxes */}
      <section className="bg-[#F7F2E8] text-[#171410] py-20 lg:py-28">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal className="p-8 sm:p-12 bg-[#EFE8DA] border border-[#C7B795]/55">
            <LineReveal>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#171410] [text-wrap:balance]">
                {copy.aboutSection1Title}
              </h2>
            </LineReveal>
            <p className="mt-5 text-base sm:text-lg text-[#4B4337] leading-relaxed max-w-3xl">
              {copy.aboutSection1Text}
            </p>
            <div className="mt-7 flex items-start gap-3 text-sm text-[#5A5144] pt-6 border-t border-[#C7B795]/50">
              <MapPin className="w-4 h-4 text-[#8C702B] shrink-0 mt-0.5" />
              <span>{addressFull}</span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal delay={0.05} className="p-8 sm:p-10 bg-[#EFE8DA] border border-[#C7B795]/55">
              <span className="text-xs font-mono text-[#8C702B]">01</span>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#171410] mt-2 [text-wrap:balance]">
                {copy.aboutSection2Title}
              </h2>
              <p className="mt-4 text-base text-[#4B4337] leading-relaxed">
                {copy.aboutSection2Text}
              </p>
            </Reveal>

            <Reveal delay={0.12} className="p-8 sm:p-10 bg-[#EFE8DA] border border-[#C7B795]/55">
              <span className="text-xs font-mono text-[#8C702B]">02</span>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#171410] mt-2 [text-wrap:balance]">
                {copy.aboutSection3Title}
              </h3>
              <p className="mt-4 text-base text-[#4B4337] leading-relaxed">
                {copy.aboutSection3Text}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#080808] text-[#F5F2EB] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <Reveal>
              <p className="text-xs tracking-[0.2em] uppercase text-[#DCC477] mb-3">
                {copy.whyKicker}
              </p>
            </Reveal>
            <LineReveal>
              <h2 className="font-display text-3xl sm:text-4xl text-[#F5F2EB]">
                {copy.whyTitle}
              </h2>
            </LineReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WHY_CHOOSE_ITEMS.slice(0, 3).map((item, idx) => (
              <Reveal
                key={item.index}
                delay={idx * 0.08}
                className="p-7 bg-[#11100D] border border-[#DCC477]/20 hover:border-[#DCC477]/55 transition-colors"
              >
                <span className="font-display text-2xl text-[#DCC477] tabular-nums">
                  {item.index}.
                </span>
                <h3 className="font-display text-2xl text-[#F5F2EB] mt-3">
                  {pickLang(lang, item.titleFr, item.titleEn, item.titleAr)}
                </h3>
                <p className="mt-3 text-sm text-[#F5F2EB]/70 leading-relaxed">
                  {pickLang(lang, item.textFr, item.textEn, item.textAr)}
                </p>
              </Reveal>
            ))}
          </div>

          <GoldDivider className="my-14 max-w-md mx-auto" />

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#DCC477] text-[#080808] text-sm font-semibold hover:bg-[#F3E5B9] transition-colors"
            >
              <span>{copy.heroPrimaryCta}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-3.5 border border-[#DCC477]/50 text-[#DCC477] text-sm font-semibold hover:bg-[#DCC477]/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{copy.finalCtaWhatsapp}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
