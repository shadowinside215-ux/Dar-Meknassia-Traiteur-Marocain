import { MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../config/businessInfo';
import { NAV_ITEMS, UI_COPY, pickLang } from '../data/content';
import { Language, PageId } from '../types';
import { BrandMark } from './BrandMark';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const copy = UI_COPY[lang];
  const year = new Date().getFullYear();

  const brandFull = pickLang(
    lang,
    BUSINESS_INFO.brandNameFr,
    BUSINESS_INFO.brandNameEn,
    BUSINESS_INFO.brandNameAr
  );
  const addressFull = pickLang(
    lang,
    BUSINESS_INFO.addressFr,
    BUSINESS_INFO.addressEn,
    BUSINESS_INFO.addressAr
  );

  return (
    <footer className="bg-[#080808] border-t border-[#DCC477]/25 text-[#F5F2EB] moroccan-lattice-dark">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          <div className="md:col-span-5 space-y-5">
            <BrandMark
              lang={lang}
              variant="footer"
              onClick={() => onNavigate('home')}
            />
            <p className="font-display text-xl text-[#F3E5B9]">
              {copy.footerTagline}
            </p>
            <div className="pt-1">
              <SocialLinks theme="dark" showLabels />
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#DCC477] font-semibold">
              {copy.footerNavTitle}
            </h3>
            <nav className="flex flex-col gap-2.5 text-sm text-[#F5F2EB]/80">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-start hover:text-[#DCC477] transition-colors self-start"
                >
                  {pickLang(lang, item.labelFr, item.labelEn, item.labelAr)}
                </button>
              ))}
            </nav>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#DCC477] font-semibold">
              {copy.footerContactTitle}
            </h3>
            <div className="space-y-3 text-sm text-[#F5F2EB]/80">
              <a
                href={`tel:${BUSINESS_INFO.phoneTel}`}
                className="inline-flex items-center gap-2.5 hover:text-[#DCC477] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#DCC477] shrink-0" />
                <span dir="ltr" className="tabular-nums font-medium">
                  {BUSINESS_INFO.phoneDisplay}
                </span>
              </a>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-[#DCC477] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#DCC477] shrink-0 mt-0.5" />
                <span>
                  {addressFull}
                  <span dir="ltr" className="block text-xs text-[#DCC477]/80 mt-1">
                    {BUSINESS_INFO.plusCode}
                  </span>
                </span>
              </a>

              <div className="pt-2 border-t border-[#DCC477]/15">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#DCC477]/80">
                  {copy.heroFactScopeLabel}
                </span>
                <span className="text-[#F5F2EB]/85 font-medium mt-0.5 block">
                  {copy.heroFactScopeVal}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#DCC477]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F2EB]/60 pb-16 sm:pb-12">
          <p>
            © {year} {brandFull}. {copy.footerRights}
          </p>
          <a
            href={`tel:${BUSINESS_INFO.phoneTel}`}
            dir="ltr"
            className="text-[#F3E5B9] hover:text-[#DCC477] transition-colors tabular-nums"
          >
            {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </footer>
  );
}
