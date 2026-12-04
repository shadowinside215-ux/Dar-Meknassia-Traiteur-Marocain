/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CorporatePage } from './pages/CorporatePage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { Language, PageId, ServiceSlug } from './types';

const PAGE_TITLES: Record<Language, string> = {
  fr: 'Traiteur Dar Meknassia — Traiteur Marocain à Salé Al Jadida',
  en: 'Dar Meknassia Catering — Moroccan Catering in Salé Al Jadida',
  ar: 'دار مكناسية للتموين — الطبخ المغربي الأصيل بسلا الجديدة',
};

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [focusedService, setFocusedService] = useState<ServiceSlug | undefined>(
    undefined
  );
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = PAGE_TITLES[lang];
  }, [lang]);

  const handleNavigate = useCallback(
    (page: PageId, serviceSlug?: ServiceSlug) => {
      setCurrentPage(page);
      setFocusedService(serviceSlug);
      window.scrollTo({
        top: 0,
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    },
    [shouldReduceMotion]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#1E0A36] text-white font-body overflow-x-hidden">
      <Navbar
        currentPage={currentPage}
        lang={lang}
        onNavigate={handleNavigate}
        onChangeLang={setLang}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPage}-${lang}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.992 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.995 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentPage === 'home' && (
              <HomePage lang={lang} onNavigate={handleNavigate} />
            )}
            {currentPage === 'about' && (
              <AboutPage lang={lang} onNavigate={handleNavigate} />
            )}
            {currentPage === 'services' && (
              <ServicesPage
                lang={lang}
                focusedSlug={focusedService}
                onNavigate={handleNavigate}
              />
            )}
            {currentPage === 'gallery' && <GalleryPage lang={lang} />}
            {currentPage === 'corporate' && <CorporatePage lang={lang} />}
            {currentPage === 'contact' && (
              <ContactPage lang={lang} onNavigate={handleNavigate} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />
      <WhatsAppFloatingButton lang={lang} />
    </div>
  );
}
