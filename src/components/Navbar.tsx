import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  getDefaultWhatsAppMessage,
} from '../config/businessInfo';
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
    const onScroll = () => setScrolled(window.scrollY > 24);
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
  const whatsappHref = buildWhatsAppUrl(getDefaultWhatsAppMessage(lang));

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#080808]/95 backdrop-blur-md border-b border-[#DCC477]/25 shadow-lg shadow-black/30'
            : 'bg-[#080808]/90 backdrop-blur-sm border-b border-[#DCC477]/15'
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
                  className={`relative py-2 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[#DCC477]'
                      : 'text-[#F5F2EB]/85 hover:text-[#F3E5B9]'
                  }`}
                >
                  <span>{pickLang(lang, item.labelFr, item.labelEn, item.labelAr)}</span>
                  {active && (
                    <motion.span
                      layoutId={shouldReduceMotion ? undefined : 'nav-active-underline'}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-[#DCC477]"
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
              className="hidden sm:flex items-center border border-[#DCC477]/35 bg-[#11100D]"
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
                        ? 'bg-[#DCC477] text-[#080808]'
                        : 'text-[#F5F2EB]/80 hover:text-[#DCC477]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 bg-[#DCC477] text-[#080808] text-xs font-semibold tracking-wide hover:bg-[#F3E5B9] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{copy.whatsappBtn}</span>
            </a>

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
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 border border-[#DCC477]/50 bg-[#11100D] text-[#DCC477] hover:bg-[#DCC477] hover:text-[#080808] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Rendered outside <header> so backdrop-blur on <header> cannot clip fixed full-height drawer */}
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
            className="xl:hidden fixed inset-x-0 top-20 lg:top-24 bottom-0 z-[60] bg-[#080808] border-t border-[#DCC477]/25 overflow-y-auto moroccan-lattice-dark"
          >
            <div className="max-w-2xl mx-auto px-6 py-8 pb-24 flex flex-col gap-8">
              {/* All Website Sections */}
              <nav className="flex flex-col divide-y divide-[#DCC477]/15">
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
                          ? 'text-[#DCC477]'
                          : 'text-[#F5F2EB] hover:text-[#F3E5B9]'
                      }`}
                    >
                      <span>{pickLang(lang, item.labelFr, item.labelEn, item.labelAr)}</span>
                      <span className="text-xs font-mono text-[#DCC477]/75 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </motion.button>
                  );
                })}
              </nav>

              {/* Language Switcher */}
              <div className="pt-2 border-t border-[#DCC477]/20 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#DCC477]/85 font-semibold">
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
                            ? 'bg-[#DCC477] border-[#DCC477] text-[#080808]'
                            : 'bg-[#11100D] border-[#DCC477]/35 text-[#F5F2EB]/85 hover:border-[#DCC477]'
                        }`}
                      >
                        {opt.label} · {opt.full}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Instagram, Facebook & Direct Contact */}
              <div className="pt-2 border-t border-[#DCC477]/20 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#DCC477]/85 font-semibold">
                  {copy.followUs}
                </p>

                <SocialLinks theme="dark" showLabels />

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#DCC477] text-[#080808] text-xs font-semibold tracking-wide hover:bg-[#F3E5B9] transition-colors flex-1 sm:flex-none"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{copy.whatsappBtn}</span>
                  </a>

                  <a
                    href={`tel:${BUSINESS_INFO.phoneTel}`}
                    dir="ltr"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#DCC477]/45 bg-[#11100D] text-[#F5F2EB] text-xs font-semibold tabular-nums hover:border-[#DCC477] transition-colors flex-1 sm:flex-none"
                  >
                    <Phone className="w-4 h-4 text-[#DCC477] shrink-0" />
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
