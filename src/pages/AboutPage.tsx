import { ArrowLeft, ArrowRight, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../config/businessInfo';
import { UI_COPY, WHY_CHOOSE_ITEMS, pickLang } from '../data/content';
import {
  FloatingLattice3D,
  LineReveal,
  PurpleDivider,
  PurpleRuleReveal,
  Reveal,
  ScrollDepth3D,
  TiltCard3D,
} from '../components/MotionPrimitives';
import { Language, PageId } from '../types';

interface AboutPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ lang, onNavigate }: AboutPageProps) {
  const copy = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const addressFull = pickLang(
    lang,
    BUSINESS_INFO.addressFr,
    BUSINESS_INFO.addressEn,
    BUSINESS_INFO.addressAr
  );

  return (
    <div className="pt-24 lg:pt-28 bg-[#1E0A36] text-white">
      <section className="relative py-16 lg:py-24 border-b border-[#D4AF37]/25 overflow-hidden">
        <FloatingLattice3D />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal immediate>
              <p className="text-xs tracking-[0.24em] uppercase text-[#E5C76B] font-medium mb-4">
                {copy.introKicker}
              </p>
            </Reveal>
            <LineReveal immediate delay={0.05}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-tight [text-wrap:balance]">
                {copy.aboutPageTitle}
              </h1>
            </LineReveal>
            <PurpleRuleReveal immediate tone="lavender" delay={0.18} className="max-w-[200px] mt-6" />
            <Reveal immediate delay={0.15}>
              <p className="mt-6 text-base sm:text-lg text-[#E4DAF5] leading-relaxed">
                {copy.aboutPageSubtitle}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF7F2] text-[#220E3A] py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <ScrollDepth3D depth="medium">
            <div className="p-8 sm:p-12 bg-white border border-[#DFD2EE] shadow-[0_18px_50px_rgba(30,10,54,0.07)]">
              <div className="max-w-3xl">
                <LineReveal>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#220E3A] [text-wrap:balance]">
                    {copy.aboutSection1Title}
                  </h2>
                </LineReveal>
                <PurpleRuleReveal tone="purple" className="max-w-[130px] mt-5" />
                <p className="mt-5 text-base sm:text-lg text-[#4D3866] leading-relaxed">
                  {copy.aboutSection1Text}
                </p>
                <div className="mt-7 flex items-start gap-3 text-sm text-[#4D3866] pt-6 border-t border-[#E6DCF2]">
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{addressFull}</span>
                </div>
              </div>
            </div>
          </ScrollDepth3D>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollDepth3D depth="subtle" className="h-full">
              <TiltCard3D maxTilt={4} glareTone="gold" className="h-full">
                <div className="h-full p-8 sm:p-10 bg-white border border-[#DFD2EE] hover:border-[#D4AF37] shadow-[0_12px_32px_rgba(30,10,54,0.06)] transition-colors">
                  <span className="text-xs font-mono text-[#D4AF37] font-semibold tabular-nums">
                    01
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#220E3A] mt-2 [text-wrap:balance]">
                    {copy.aboutSection2Title}
                  </h2>
                  <p className="mt-4 text-base text-[#4D3866] leading-relaxed">
                    {copy.aboutSection2Text}
                  </p>
                </div>
              </TiltCard3D>
            </ScrollDepth3D>

            <ScrollDepth3D depth="subtle" className="h-full">
              <TiltCard3D maxTilt={4} glareTone="gold" className="h-full">
                <div className="h-full p-8 sm:p-10 bg-white border border-[#DFD2EE] hover:border-[#D4AF37] shadow-[0_12px_32px_rgba(30,10,54,0.06)] transition-colors">
                  <span className="text-xs font-mono text-[#D4AF37] font-semibold tabular-nums">
                    02
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#220E3A] mt-2 [text-wrap:balance]">
                    {copy.aboutSection3Title}
                  </h3>
                  <p className="mt-4 text-base text-[#4D3866] leading-relaxed">
                    {copy.aboutSection3Text}
                  </p>
                </div>
              </TiltCard3D>
            </ScrollDepth3D>
          </div>
        </div>
      </section>

      <section className="relative bg-[#1E0A36] text-white py-20 lg:py-24 overflow-hidden">
        <FloatingLattice3D />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <Reveal>
              <p className="text-xs tracking-[0.22em] uppercase text-[#E5C76B] mb-3">
                {copy.whyKicker}
              </p>
            </Reveal>
            <LineReveal>
              <h2 className="font-display text-3xl sm:text-4xl text-white">
                {copy.whyTitle}
              </h2>
            </LineReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WHY_CHOOSE_ITEMS.slice(0, 3).map((item) => (
              <ScrollDepth3D key={item.index} depth="subtle" className="h-full">
                <TiltCard3D maxTilt={4.5} glareTone="gold" className="h-full">
                  <div className="h-full p-7 bg-[#2B104C]/90 border border-[#D4AF37]/30 hover:border-[#E5C76B] transition-colors">
                    <span className="font-display text-2xl text-[#E5C76B] tabular-nums">
                      {item.index}.
                    </span>
                    <h3 className="font-display text-2xl text-white mt-3">
                      {pickLang(lang, item.titleFr, item.titleEn, item.titleAr)}
                    </h3>
                    <p className="mt-3 text-sm text-[#E4DAF5]/85 leading-relaxed">
                      {pickLang(lang, item.textFr, item.textEn, item.textAr)}
                    </p>
                  </div>
                </TiltCard3D>
              </ScrollDepth3D>
            ))}
          </div>

          <PurpleDivider className="my-14 max-w-md mx-auto" />

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="btn-luxury-gold inline-flex items-center justify-center gap-3 px-7 py-3.5 text-sm font-semibold"
            >
              <span>{copy.heroPrimaryCta}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
            <a
              href={`tel:${BUSINESS_INFO.phoneTel}`}
              className="btn-luxury-glass inline-flex items-center justify-center gap-3 px-7 py-3.5 text-sm font-semibold"
            >
              <Phone className="w-4 h-4 text-[#E5C76B]" />
              <span dir="ltr" className="tabular-nums">
                {BUSINESS_INFO.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
