import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BUSINESS_INFO } from '../config/businessInfo';
import { NAV_ITEMS, UI_COPY, pickLang } from '../data/content';
import { Language, PageId } from '../types';
import { BrandMark } from './BrandMark';
import { SocialLinks } from './SocialLinks';

interface NavbarProps {
  currentPage: PageId;
  lang: Language;
  onNavigate: (page: PageId) => void;
  onChangeLang: (lang: Language) => void;
}

const LANG_OPTIONS: { id: Language; label: string; full: string }[] = [
  { id: 'fr', label: 'FR', full: 'Français' },
  { id: 'en', label: 'EN', full: 'English' },
  { id: 'ar', label: 'AR', full: 'العربية' },
];

export function Navbar({
  currentPage,
  lang,
  onNavigate,
  onChangeLang,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const copy = UI_COPY[lang];
  const isTransparentHeroBar = currentPage === 'home' && !scrolled && !mobileOpen;

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header
        data-hero-navbar
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          isTransparentHeroBar
            ? 'bg-gradient-to-b from-black/55 via-black/20 to-transparent border-b border-white/10'
            : 'bg-[#240D42]/94 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-[0_12px_40px_rgba(12,3,24,0.45)]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-20 lg:h-24 flex items-center justify-between gap-4">
          <BrandMark
            lang={lang}
            variant="header"
            onClick={() => handleLinkClick('home')}
          />

          <nav
            aria-label={pickLang(lang, 'Navigation principale', 'Main Navigation', 'التنقل')}
            className="hidden xl:flex items-center gap-6 2xl:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative py-2 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors drop-shadow-[0_1px_6px_rgba(20,6,38,0.6)] ${
                    active
                      ? 'text-[#F7E7B4]'
                      : 'text-white/95 hover:text-[#F7E7B4]'
                  }`}
                >
                  <span>{pickLang(lang, item.labelFr, item.labelEn, item.labelAr)}</span>
                  {active && (
                    <motion.span
                      layoutId={shouldReduceMotion ? undefined : 'nav-active-underline'}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#F7E7B4] to-[#D4AF37]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label={pickLang(lang, 'Langue', 'Language', 'اللغة')}
              className={`hidden sm:flex items-center border transition-colors ${
                isTransparentHeroBar
                  ? 'border-[#F7E7B4]/40 bg-black/42'
                  : 'border-[#D4AF37]/40 bg-[#32155A]/92'
              }`}
            >
              {LANG_OPTIONS.map((opt) => {
                const selected = lang === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeLang(opt.id)}
                    className={`px-2.5 py-1.5 text-[11px] font-semibold tracking-wider transition-colors ${
                      selected
                        ? 'bg-[#E5C76B] text-[#1D0934]'
                        : 'text-[#EFE8FA]/90 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="btn-luxury-gold hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0"
            >
              {copy.headerCta}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                mobileOpen
                  ? pickLang(lang, 'Fermer le menu', 'Close menu', 'إغلاق القائمة')
                  : pickLang(lang, 'Ouvrir le menu', 'Open menu', 'فتح القائمة')
              }
              className={`xl:hidden inline-flex items-center justify-center w-11 h-11 border transition-colors ${
                isTransparentHeroBar
                  ? 'border-[#F7E7B4]/50 bg-black/45 text-white hover:bg-[#E5C76B] hover:text-[#1D0934]'
                  : 'border-[#D4AF37]/55 bg-[#311356] text-white hover:bg-[#E5C76B] hover:text-[#1D0934]'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={pickLang(lang, 'Menu mobile', 'Mobile Menu', 'القائمة')}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden fixed inset-x-0 top-20 lg:top-24 bottom-0 z-[60] bg-[#1F0B38] border-t border-[#D4AF37]/30 overflow-y-auto moroccan-lattice-purple"
          >
            <div className="max-w-2xl mx-auto px-6 py-8 pb-24 flex flex-col gap-8">
              <nav className="flex flex-col divide-y divide-[#D4AF37]/20">
                {NAV_ITEMS.map((item, idx) => {
                  const active = currentPage === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={
                        shouldReduceMotion
                          ? false
                          : { opacity: 0, x: lang === 'ar' ? 12 : -12 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03, duration: 0.25 }}
                      onClick={() => handleLinkClick(item.id)}
                      className={`py-4 text-start font-display text-2xl transition-colors flex items-center justify-between ${
                        active
                          ? 'text-[#F3DF9E]'
                          : 'text-white hover:text-[#F3DF9E]'
                      }`}
                    >
                      <span>{pickLang(lang, item.labelFr, item.labelEn, item.labelAr)}</span>
                      <span className="text-xs font-mono text-[#E5C76B]/85 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </motion.button>
                  );
                })}
              </nav>

              <div className="pt-2 border-t border-[#D4AF37]/20 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E5C76B] font-semibold">
                  {pickLang(lang, 'Langue', 'Language', 'اللغة')}
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {LANG_OPTIONS.map((opt) => {
                    const selected = lang === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChangeLang(opt.id)}
                        className={`px-3 py-2.5 text-xs font-semibold border transition-colors ${
                          selected
                            ? 'bg-[#E5C76B] border-[#E5C76B] text-[#1D0934]'
                            : 'bg-[#2E1252] border-[#D4AF37]/40 text-white hover:border-[#E5C76B]'
                        }`}
                      >
                        {opt.label} · {opt.full}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 border-t border-[#D4AF37]/20 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E5C76B] font-semibold">
                  {copy.followUs}
                </p>

                <SocialLinks theme="purple" showLabels lang={lang} />

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('contact')}
                    className="btn-luxury-gold inline-flex items-center justify-center px-5 py-3 text-xs font-semibold tracking-wide flex-1 sm:flex-none"
                  >
                    {copy.headerCta}
                  </button>

                  <a
                    href={`tel:${BUSINESS_INFO.phoneTel}`}
                    dir="ltr"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#D4AF37]/50 bg-[#2E1252] text-white text-xs font-semibold tabular-nums hover:border-[#E5C76B] transition-colors flex-1 sm:flex-none"
                  >
                    <Phone className="w-4 h-4 text-[#E5C76B] shrink-0" />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
