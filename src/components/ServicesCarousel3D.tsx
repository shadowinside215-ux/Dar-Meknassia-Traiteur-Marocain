import {
  KeyboardEvent,
  MouseEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { pickLang } from '../data/content';
import { Language, PageId, ServiceSlug } from '../types';
import { probeWebGLCapabilities } from './hero/heroDepthMap';
import {
  buildCarouselServices,
  CAROUSEL_SECTION_COPY,
  CarouselServiceItem,
} from './services/serviceCarouselData';
import { CarouselMotionRef, ServicesCarouselScene } from './services/ServicesCarouselScene';

gsap.registerPlugin(ScrollTrigger);

interface ServicesCarousel3DProps {
  lang: Language;
  onNavigate: (page: PageId, serviceSlug?: ServiceSlug) => void;
}

export function ServicesCarousel3D({ lang, onNavigate }: ServicesCarousel3DProps) {
  const items = useMemo(() => buildCarouselServices(), []);
  const sectionCopy = CAROUSEL_SECTION_COPY[lang];
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const sectionRef = useRef<HTMLElement>(null);
  const stageContainerRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileOrTouch, setIsMobileOrTouch] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [useFallback, setUseFallback] = useState(false);

  // Shared mutable motion state read at 60 FPS inside Three.js useFrame without React re-renders
  const motionRef = useRef<CarouselMotionRef>({
    targetIndex: 0,
    currentIndex: 0,
    pointerX: 0,
    pointerY: 0,
  });

  // Tracks desktop scroll-driven index vs manual (swipe / arrow / dot) offset cleanly without fighting
  const scrollIndexRef = useRef(0);
  const manualOffsetRef = useRef(0);
  // Timestamp guard preventing accidental card click right after swiping/dragging
  const suppressClickUntilRef = useRef(0);

  const syncTargetIndex = useCallback(() => {
    motionRef.current.targetIndex = scrollIndexRef.current + manualOffsetRef.current;
  }, []);

  // Detect mobile/tablet/touch environment, reduced motion preference, and WebGL support
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const cap = probeWebGLCapabilities();

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseMq = window.matchMedia('(hover: none), (pointer: coarse)');
    const compactMq = window.matchMedia('(max-width: 1023px)');

    const syncFlags = () => {
      const reduced = motionMq.matches;
      setReducedMotion(reduced);
      setIsMobileOrTouch(coarseMq.matches || compactMq.matches);
      setUseFallback(!cap.supported || reduced);
    };

    syncFlags();
    motionMq.addEventListener?.('change', syncFlags);
    coarseMq.addEventListener?.('change', syncFlags);
    compactMq.addEventListener?.('change', syncFlags);

    return () => {
      motionMq.removeEventListener?.('change', syncFlags);
      coarseMq.removeEventListener?.('change', syncFlags);
      compactMq.removeEventListener?.('change', syncFlags);
    };
  }, []);

  // Automatically pause WebGL rendering whenever the carousel is outside the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.01, rootMargin: '140px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // GSAP ScrollTrigger scroll-driven circular rotation:
  // - Desktop (>=1024px non-touch): smooth pinned showcase with reasonable travel & gentle snap
  // - Mobile & Touch: ZERO pinning / ZERO scroll blocking so vertical page scrolling stays 100% natural
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion || useFallback) return;

    const count = items.length;
    const ctx = gsap.context(() => {
      if (!isMobileOrTouch) {
        ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 1.9)}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.65,
          snap: {
            snapTo: 1 / (count - 1),
            duration: { min: 0.2, max: 0.5 },
            delay: 0.14,
            ease: 'power2.out',
          },
          onUpdate: (self) => {
            scrollIndexRef.current = self.progress * (count - 1);
            syncTargetIndex();
          },
        });
      } else {
        // On mobile, preserve whatever manual swipe position the visitor chose without jumping on vertical scroll
        scrollIndexRef.current = 0;
        syncTargetIndex();
      }
    }, section);

    return () => {
      ctx.revert();
    };
  }, [items.length, isMobileOrTouch, reducedMotion, useFallback, syncTargetIndex]);

  const stepBy = useCallback(
    (delta: number) => {
      if (useFallback) {
        setActiveIndex((prev) => (prev + delta + items.length) % items.length);
        return;
      }
      const desiredTotal = Math.round(motionRef.current.targetIndex) + delta;
      manualOffsetRef.current = desiredTotal - scrollIndexRef.current;
      syncTargetIndex();
    },
    [items.length, syncTargetIndex, useFallback]
  );

  const jumpToIndex = useCallback(
    (targetIdx: number) => {
      if (useFallback) {
        setActiveIndex(targetIdx);
        return;
      }
      const n = items.length;
      const currentTotal = motionRef.current.targetIndex;
      const currentMod = ((Math.round(currentTotal) % n) + n) % n;
      let diff = targetIdx - currentMod;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;
      manualOffsetRef.current = Math.round(currentTotal) + diff - scrollIndexRef.current;
      syncTargetIndex();
    },
    [items.length, syncTargetIndex, useFallback]
  );

  const openService = useCallback(
    (item: CarouselServiceItem) => {
      onNavigate(item.targetPage, item.serviceSlug);
    },
    [onNavigate]
  );

  const handle3DCardClick = useCallback(
    (clickedIdx: number, item: CarouselServiceItem) => {
      // Never trigger accidental navigation while or right after swiping/dragging
      if (performance.now() < suppressClickUntilRef.current) return;

      const n = items.length;
      const currentCentered = ((Math.round(motionRef.current.currentIndex) % n) + n) % n;
      if (clickedIdx === currentCentered) {
        openService(item);
      } else {
        jumpToIndex(clickedIdx);
      }
    },
    [items.length, jumpToIndex, openService]
  );

  // Native touch swipe + desktop horizontal mouse drag with axis-intent locking, momentum & crisp snapping
  useEffect(() => {
    const stageEl = stageContainerRef.current;
    if (!stageEl) return;

    const dirSign = isRtl ? 1 : -1;

    let touchActive = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastTime = 0;
    let startManual = 0;
    let velocityPxPerSec = 0;
    let lockedAxis: 'none' | 'x' | 'y' = 'none';
    let movedHorizontally = false;

    const getSensitivity = () => {
      const w = stageEl.clientWidth || 375;
      return Math.max(135, Math.min(245, w * 0.44));
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      touchActive = true;
      startX = t.clientX;
      startY = t.clientY;
      lastX = t.clientX;
      lastTime = performance.now();
      startManual = manualOffsetRef.current;
      velocityPxPerSec = 0;
      lockedAxis = 'none';
      movedHorizontally = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touchActive || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;

      if (lockedAxis === 'none') {
        if (Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)) {
          // Immediately yield to natural native vertical page scrolling
          lockedAxis = 'y';
          touchActive = false;
          return;
        }
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.15) {
          lockedAxis = 'x';
        } else {
          return;
        }
      }

      if (lockedAxis === 'x') {
        // Prevent horizontal bounce only once horizontal swipe intent is confirmed
        if (e.cancelable) e.preventDefault();
        movedHorizontally = true;

        const now = performance.now();
        const dt = Math.max(8, now - lastTime);
        const instantVel = ((t.clientX - lastX) / dt) * 1000;
        velocityPxPerSec = velocityPxPerSec * 0.55 + instantVel * 0.45;
        lastX = t.clientX;
        lastTime = now;

        if (!useFallback) {
          const sens = getSensitivity();
          manualOffsetRef.current = startManual + (dx / sens) * dirSign;
          syncTargetIndex();
        }
      }
    };

    const onTouchEnd = () => {
      if (!touchActive) return;
      touchActive = false;

      if (lockedAxis === 'x' && movedHorizontally) {
        suppressClickUntilRef.current = performance.now() + 280;
        const sens = getSensitivity();

        if (useFallback) {
          const totalDx = lastX - startX;
          if (Math.abs(totalDx) > 32) {
            stepBy(totalDx * dirSign > 0 ? 1 : -1);
          }
        } else {
          // Smooth flick momentum + clean snap to nearest card
          const momentumCards = Math.max(
            -2.1,
            Math.min(2.1, (velocityPxPerSec * 0.16 * dirSign) / sens)
          );
          const projected = scrollIndexRef.current + manualOffsetRef.current + momentumCards;
          const snapped = Math.round(projected);
          manualOffsetRef.current = snapped - scrollIndexRef.current;
          syncTargetIndex();
        }
      }
    };

    // Desktop mouse horizontal drag support
    let mouseDown = false;
    let mStartX = 0;
    let mStartManual = 0;
    let mMoved = false;

    const onMouseDown = (e: globalThis.MouseEvent) => {
      if (e.button !== 0) return;
      mouseDown = true;
      mStartX = e.clientX;
      mStartManual = manualOffsetRef.current;
      mMoved = false;
    };

    const onMouseMove = (e: globalThis.MouseEvent) => {
      if (!mouseDown) return;
      const dx = e.clientX - mStartX;
      if (Math.abs(dx) > 9) {
        mMoved = true;
        if (!useFallback) {
          const sens = getSensitivity();
          manualOffsetRef.current = mStartManual + (dx / sens) * dirSign;
          syncTargetIndex();
        }
      }
    };

    const onMouseUp = (e: globalThis.MouseEvent) => {
      if (!mouseDown) return;
      mouseDown = false;
      if (mMoved) {
        suppressClickUntilRef.current = performance.now() + 220;
        if (useFallback) {
          const dx = e.clientX - mStartX;
          if (Math.abs(dx) > 36) stepBy(dx * dirSign > 0 ? 1 : -1);
        } else {
          const snapped = Math.round(scrollIndexRef.current + manualOffsetRef.current);
          manualOffsetRef.current = snapped - scrollIndexRef.current;
          syncTargetIndex();
        }
      }
    };

    stageEl.addEventListener('touchstart', onTouchStart, { passive: true });
    stageEl.addEventListener('touchmove', onTouchMove, { passive: false });
    stageEl.addEventListener('touchend', onTouchEnd, { passive: true });
    stageEl.addEventListener('touchcancel', onTouchEnd, { passive: true });
    stageEl.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      stageEl.removeEventListener('touchstart', onTouchStart);
      stageEl.removeEventListener('touchmove', onTouchMove);
      stageEl.removeEventListener('touchend', onTouchEnd);
      stageEl.removeEventListener('touchcancel', onTouchEnd);
      stageEl.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [isRtl, stepBy, syncTargetIndex, useFallback]);

  const handleStageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isMobileOrTouch || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
    motionRef.current.pointerX = Math.max(-1, Math.min(1, nx));
    motionRef.current.pointerY = Math.max(-1, Math.min(1, ny));
  };

  const handleStageMouseLeave = () => {
    motionRef.current.pointerX = 0;
    motionRef.current.pointerY = 0;
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(isRtl ? -1 : 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(isRtl ? 1 : -1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      const target = e.target as HTMLElement;
      if (target.tagName !== 'BUTTON' && target.tagName !== 'A') {
        e.preventDefault();
        openService(items[activeIndex]);
      }
    }
  };

  const activeItem = items[activeIndex] ?? items[0];
  const prevItem = items[(activeIndex - 1 + items.length) % items.length];
  const nextItem = items[(activeIndex + 1) % items.length];

  return (
    <section
      id="services-3d-section"
      ref={sectionRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label={sectionCopy.heading}
      className="relative w-full max-w-full lg:min-h-[100svh] flex flex-col justify-between bg-[#140726] text-white border-t border-[#D4AF37]/30 overflow-x-clip overflow-y-hidden focus:outline-none"
    >
      {/* Deep Cinematic Royal-Purple Radial Backdrop Emphasizing the 3D Cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_58%_at_50%_48%,rgba(67,24,118,0.58)_0%,rgba(28,10,54,0.78)_54%,rgba(14,4,28,1)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_48%_100%_at_50%_0%,rgba(212,175,55,0.12)_0%,rgba(212,175,55,0)_100%)]"
      />

      {/* LUXURY EDITORIAL HEADER (Safe top clearance beneath fixed Navbar on all screens) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-24 pb-2 text-center">
        <p className="text-[10px] sm:text-xs tracking-[0.26em] sm:tracking-[0.3em] uppercase text-[#E5C76B] font-medium mb-2.5 sm:mb-3">
          {sectionCopy.sectionLabel}
        </p>

        <h2 className="font-display text-3xl sm:text-5xl lg:text-[60px] font-medium text-white leading-[1.08] [text-wrap:balance]">
          {sectionCopy.heading}
        </h2>

        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-3 w-full max-w-[150px] mx-auto mt-3.5"
        >
          <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#F3DF9E]" />
          <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        <p className="mt-3 text-sm sm:text-base text-[#E4DAF5]/90 italic font-display tracking-wide">
          {isMobileOrTouch ? sectionCopy.mobileSwipeHint : sectionCopy.instruction}
        </p>
      </div>

      {/* 3D CIRCULAR CAROUSEL VIEWPORT (100% Unobstructed Center, Responsive 320px–1440px+) */}
      <div
        ref={stageContainerRef}
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        className="relative z-10 w-full flex-1 flex items-center justify-center touch-pan-y select-none"
      >
        {!useFallback ? (
          <div className="w-full h-[365px] min-[375px]:h-[395px] min-[430px]:h-[420px] sm:h-[470px] lg:h-[520px]">
            <ServicesCarouselScene
              items={items}
              lang={lang}
              motionRef={motionRef}
              isVisible={isVisible}
              isMobile={isMobileOrTouch}
              reducedMotion={reducedMotion}
              onActiveIndexChange={setActiveIndex}
              onCardClick={handle3DCardClick}
            />
          </div>
        ) : (
          /* Lightweight Accessible Perspective Fallback (Reduced Motion / Unsupported WebGL) */
          <div className="w-full max-w-5xl mx-auto px-4 py-6 flex items-center justify-center gap-4 sm:gap-8 [perspective:1200px]">
            {[
              { item: prevItem, role: 'side-left' as const },
              { item: activeItem, role: 'center' as const },
              { item: nextItem, role: 'side-right' as const },
            ].map(({ item, role }) => {
              const isCenter = role === 'center';
              const idx = items.findIndex((x) => x.id === item.id);
              return (
                <button
                  key={`${role}-${item.id}`}
                  type="button"
                  onClick={() => (isCenter ? openService(item) : jumpToIndex(idx))}
                  className={`group relative overflow-hidden border text-start transition-all duration-500 ${
                    isCenter
                      ? 'w-[250px] min-[375px]:w-[280px] sm:w-[310px] aspect-[3/4] border-[#E5C76B] shadow-[0_28px_70px_rgba(0,0,0,0.65)] z-20 scale-100 opacity-100'
                      : 'hidden md:block w-[220px] aspect-[3/4] border-[#D4AF37]/30 opacity-45 brightness-75 hover:opacity-70 z-10'
                  }`}
                  style={
                    isCenter
                      ? undefined
                      : {
                          transform:
                            role === 'side-left'
                              ? 'rotateY(24deg) translateZ(-70px)'
                              : 'rotateY(-24deg) translateZ(-70px)',
                        }
                  }
                >
                  <img
                    src={item.imageSrc}
                    alt={pickLang(lang, item.titleFr, item.titleEn, item.titleAr)}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D031A] via-[#140626]/70 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col gap-2">
                    <p className="text-[10px] tracking-[0.24em] uppercase text-[#E5C76B] font-semibold leading-none">
                      {pickLang(lang, item.categoryFr, item.categoryEn, item.categoryAr)}
                    </p>
                    <h3 className="font-display text-2xl sm:text-[26px] text-white leading-snug">
                      {pickLang(lang, item.titleFr, item.titleEn, item.titleAr)}
                    </h3>
                    <div className="w-10 h-px bg-[#E5C76B]/70 my-1" />
                    <span className="inline-flex items-center gap-2 self-start px-3.5 py-2 border border-[#E5C76B]/65 bg-[#1E0A38]/80 text-[11px] uppercase tracking-[0.18em] text-[#F7E7B4] font-semibold">
                      <span>{sectionCopy.discoverCta}</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* UNIFIED COMPACT BOTTOM CONTROL & ACCESSIBLE SERVICE BAR (Touch-Friendly >=44px Targets) */}
      <div className="relative z-20 max-w-5xl w-full mx-auto px-3 sm:px-6 lg:px-8 pb-10 sm:pb-12 pt-1">
        <div className="flex flex-col items-center gap-3">
          <div className="w-full flex items-center justify-between gap-2 sm:gap-6">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label={sectionCopy.previousLabel}
              className="shrink-0 w-12 h-12 rounded-full border border-[#D4AF37]/55 bg-[#1F0B3B]/90 text-[#F3DF9E] hover:bg-[#E5C76B] hover:text-[#1A0830] hover:border-[#F7E7B4] active:scale-95 transition-all flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C76B]"
            >
              {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>

            <div className="flex-1 min-w-0 text-center px-1 sm:px-2">
              <div className="flex items-center justify-center gap-2 text-[11px] sm:text-xs text-[#E5C76B] tracking-[0.18em] uppercase">
                <span className="font-mono tabular-nums shrink-0">
                  {activeItem.indexLabel} / {String(items.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">
                  {pickLang(
                    lang,
                    activeItem.categoryFr,
                    activeItem.categoryEn,
                    activeItem.categoryAr
                  )}
                </span>
              </div>

              <p className="mt-1.5 text-xs sm:text-sm text-[#E4DAF5]/90 max-w-xl mx-auto line-clamp-2 leading-relaxed">
                {pickLang(lang, activeItem.shortFr, activeItem.shortEn, activeItem.shortAr)}
              </p>

              <div className="mt-3.5 flex justify-center">
                <button
                  type="button"
                  onClick={() => openService(activeItem)}
                  className="btn-luxury-gold inline-flex items-center justify-center gap-2 px-5 sm:px-6 min-h-[44px] max-w-full text-xs font-semibold tracking-wider uppercase"
                >
                  <span className="truncate">
                    {sectionCopy.discoverCta} ·{' '}
                    {pickLang(lang, activeItem.titleFr, activeItem.titleEn, activeItem.titleAr)}
                  </span>
                  <ArrowIcon className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label={sectionCopy.nextLabel}
              className="shrink-0 w-12 h-12 rounded-full border border-[#D4AF37]/55 bg-[#1F0B3B]/90 text-[#F3DF9E] hover:bg-[#E5C76B] hover:text-[#1A0830] hover:border-[#F7E7B4] active:scale-95 transition-all flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C76B]"
            >
              {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </button>
          </div>

          {/* Easy-to-tap Pagination Indicators (44px tall hit area, fits cleanly even at 320px width) */}
          <div
            role="tablist"
            aria-label={sectionCopy.heading}
            className="flex items-center justify-center gap-0.5 sm:gap-1.5 max-w-full"
          >
            {items.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={pickLang(lang, item.titleFr, item.titleEn, item.titleAr)}
                  onClick={() => jumpToIndex(idx)}
                  className="group min-w-[26px] sm:min-w-[34px] min-h-[44px] flex items-center justify-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C76B]"
                >
                  <span
                    className={`block h-1.5 transition-all duration-300 ${
                      isSelected
                        ? 'w-6 sm:w-8 bg-[#E5C76B]'
                        : 'w-2 sm:w-2.5 bg-[#D4AF37]/35 group-hover:bg-[#D4AF37]/70'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
