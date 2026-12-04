import { MouseEvent, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { LOGO_ASSET_PATH, MEDIA_ASSETS } from '../config/mediaAssets';
import { UI_COPY, pickLang } from '../data/content';
import { Language, PageId } from '../types';
import { Hero3D, HeroMotionState } from './Hero3D';

gsap.registerPlugin(ScrollTrigger);

interface CinematicHeroProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

export function CinematicHero({ lang, onNavigate }: CinematicHeroProps) {
  const copy = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Shared mutable state read at 60 FPS inside Three.js useFrame without React re-renders
  const motionRef = useRef<HeroMotionState>({
    pointerX: 0,
    pointerY: 0,
    scrollProgress: 0,
    revealProgress: 0.2,
  });

  // Detect pointer precision / mobile & prefers-reduced-motion cleanly
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseMq = window.matchMedia('(hover: none), (pointer: coarse)');
    const smallMq = window.matchMedia('(max-width: 767px)');

    const syncFlags = () => {
      const reduced = motionMq.matches;
      setReducedMotion(reduced);
      setIsMobile(coarseMq.matches || smallMq.matches);
      if (reduced) {
        motionRef.current.revealProgress = 1;
      }
    };

    syncFlags();
    motionMq.addEventListener?.('change', syncFlags);
    coarseMq.addEventListener?.('change', syncFlags);
    smallMq.addEventListener?.('change', syncFlags);

    return () => {
      motionMq.removeEventListener?.('change', syncFlags);
      coarseMq.removeEventListener?.('change', syncFlags);
      smallMq.removeEventListener?.('change', syncFlags);
    };
  }, []);

  // Pause WebGL rendering automatically whenever hero is scrolled out of the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Coordinated GSAP entrance timeline + reversible ScrollTrigger transition
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      motionRef.current.revealProgress = 1;
      motionRef.current.scrollProgress = 0;
      return;
    }

    const ctx = gsap.context(() => {
      const navbarEl = document.querySelector<HTMLElement>('[data-hero-navbar]');

      // Initial states for coordinated cinema entrance
      motionRef.current.revealProgress = 0.22;

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      // 1. Background gradually reveals itself
      tl.to(motionRef.current, {
        revealProgress: 1,
        duration: 1.5,
        ease: 'power2.out',
      });

      if (stageRef.current) {
        tl.fromTo(
          stageRef.current,
          { scale: 1.04 },
          { scale: 1, duration: 1.8, ease: 'power2.out' },
          0
        );
      }

      // 2. Navigation bar fades into position
      if (navbarEl) {
        tl.fromTo(
          navbarEl,
          { opacity: 0, y: -14 },
          { opacity: 1, y: 0, duration: 0.85, clearProps: 'transform,opacity' },
          0.18
        );
      }

      // 3. Logo crest appears with subtle depth
      tl.fromTo(
        '.hero-logo-crest',
        { opacity: 0, y: 18, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9 },
        0.34
      );

      tl.fromTo(
        '.hero-kicker',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.75 },
        0.48
      );

      // 4. Headline reveals line by line
      tl.fromTo(
        '.hero-headline-line',
        { yPercent: 108, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.14,
          ease: 'power4.out',
        },
        0.56
      );

      // Gold ornament line expands gracefully
      tl.fromTo(
        '.hero-gold-rule',
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.85, ease: 'power3.inOut' },
        0.86
      );

      // 5. Supporting description smoothly fades upward
      tl.fromTo(
        '.hero-subtitle',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.9 },
        0.92
      );

      // 6. Call-to-action buttons emerge with refined 3D perspective
      tl.fromTo(
        '.hero-cta-btn',
        { opacity: 0, y: 24, rotateX: 18, transformPerspective: 900 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.85,
          stagger: 0.12,
          clearProps: 'transform',
        },
        1.06
      );

      // 7. Scroll indicator appears
      if (scrollCueRef.current) {
        tl.fromTo(
          scrollCueRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.8 },
          1.26
        );
      }

      // Scroll-driven hero transition (scrubbed & smoothly reversible scrolling up/down)
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.55,
        onUpdate: (self) => {
          motionRef.current.scrollProgress = self.progress;
        },
      });

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -76,
          opacity: 0.06,
          scale: 0.96,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '82% top',
            scrub: 0.55,
          },
        });
      }

      if (scrollCueRef.current) {
        gsap.to(scrollCueRef.current, {
          opacity: 0,
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '28% top',
            scrub: true,
          },
        });
      }
    }, section);

    return () => {
      ctx.revert();
    };
  }, [lang, reducedMotion]);

  // Smooth desktop cursor parallax (mobile uses autonomous steadycam drift)
  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
    motionRef.current.pointerX = Math.max(-1, Math.min(1, nx));
    motionRef.current.pointerY = Math.max(-1, Math.min(1, ny));
  };

  const handleMouseLeave = () => {
    motionRef.current.pointerX = 0;
    motionRef.current.pointerY = 0;
  };

  const heroAsset = MEDIA_ASSETS.heroReception;
  const heroAlt = pickLang(
    lang,
    heroAsset.labelFr,
    heroAsset.labelEn,
    heroAsset.labelAr
  );

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] w-full flex flex-col justify-center items-center overflow-hidden bg-[#0F0B14]"
    >
      {/* LAYER 1: Real Three.js / @react-three/fiber Hero3D living reception video & depth-displacement plane */}
      <div ref={stageRef} className="absolute inset-0 will-change-transform">
        <Hero3D
          motionRef={motionRef}
          isVisible={isVisible}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          altText={heroAlt}
          enableVideoLoop
        />
      </div>

      {/* LAYER 2: Sophisticated neutral dark cinematic overlay (~38–42%) preserving natural video colors & appetizing food */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A080D]/46 via-[#0A080D]/36 to-[#0D0816]/44"
      />
      {/* Feathered neutral contrast cushion behind centered headline typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_56%_44%_at_50%_49%,rgba(8,6,12,0.28)_0%,rgba(8,6,12,0.10)_58%,rgba(8,6,12,0)_100%)]"
      />
      {/* Subtle deep-purple gradient strictly along the bottom edge to bridge into Dar Meknassia's purple & gold identity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-[#1E0A36]/75 via-[#1E0A36]/24 to-transparent"
      />

      {/* LAYER 3: Centered Luxury Editorial Composition (Fassi Traiteur-inspired, zero framing box) */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-28 pb-24 text-center flex flex-col items-center will-change-transform"
      >
        {/* Original Dar Meknassia Logo Crest */}
        <div className="hero-logo-crest mb-5 inline-flex items-center justify-center w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full p-[2px] bg-gradient-to-br from-[#F7E7B4] via-[#D4AF37] to-[#8A641B] shadow-[0_14px_38px_rgba(0,0,0,0.52)]">
          <img
            src={LOGO_ASSET_PATH}
            alt="Dar Meknassia"
            className="w-full h-full rounded-full object-cover"
          />
        </div>

        {/* Location & House Kicker */}
        <p className="hero-kicker text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#F7E7B4] font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.72)] mb-5">
          {copy.heroKicker}
        </p>

        {/* Centered Editorial Serif Headline with Refined Italic Emphasis */}
        <h1 className="font-display text-4xl sm:text-6xl lg:text-[76px] font-medium text-white leading-[1.07] tracking-tight drop-shadow-[0_6px_26px_rgba(0,0,0,0.68)] max-w-4xl">
          {lang === 'fr' && (
            <>
              <span className="block overflow-hidden py-1">
                <span className="hero-headline-line block">
                  <em className="italic font-normal text-[#F7E7B4]">L&apos;art</em> de recevoir,
                </span>
              </span>
              <span className="block overflow-hidden py-1">
                <span className="hero-headline-line block">
                  la tradition de{' '}
                  <em className="italic font-normal text-[#F7E7B4]">régaler.</em>
                </span>
              </span>
            </>
          )}
          {lang === 'en' && (
            <>
              <span className="block overflow-hidden py-1">
                <span className="hero-headline-line block">
                  <em className="italic font-normal text-[#F7E7B4]">The art</em> of hosting,
                </span>
              </span>
              <span className="block overflow-hidden py-1">
                <span className="hero-headline-line block">
                  the tradition of{' '}
                  <em className="italic font-normal text-[#F7E7B4]">delighting.</em>
                </span>
              </span>
            </>
          )}
          {lang === 'ar' && (
            <>
              <span className="block overflow-hidden py-1.5">
                <span className="hero-headline-line block">فن الضيافة،</span>
              </span>
              <span className="block overflow-hidden py-1.5">
                <span className="hero-headline-line block text-[#F7E7B4]">
                  وأصالة المذاق.
                </span>
              </span>
            </>
          )}
        </h1>

        {/* Refined Champagne-Gold Hairline Ornament */}
        <div
          aria-hidden="true"
          className="hero-gold-rule flex items-center justify-center gap-3 w-full max-w-[200px] mt-7 origin-center"
        >
          <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#E5C76B]" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#F7E7B4]" />
          <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#E5C76B]" />
        </div>

        {/* Supporting Description */}
        <p className="hero-subtitle mt-6 text-base sm:text-lg lg:text-[19px] text-white/95 leading-relaxed max-w-2xl drop-shadow-[0_3px_14px_rgba(0,0,0,0.72)]">
          {copy.heroSubtitle}
        </p>

        {/* Premium Call-to-Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="hero-cta-btn btn-luxury-gold inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-semibold tracking-wide whitespace-nowrap w-full sm:w-auto"
          >
            <span>{copy.heroPrimaryCta}</span>
            <ArrowIcon className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="hero-cta-btn inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-medium tracking-wide whitespace-nowrap w-full sm:w-auto border border-[#F7E7B4]/70 bg-[#120D18]/55 text-white hover:bg-[#1E0A36]/78 hover:border-[#F7E7B4] hover:-translate-y-0.5 transition-all duration-300 shadow-[0_10px_28px_rgba(0,0,0,0.42)]"
          >
            <span>{copy.heroSecondaryCta}</span>
          </button>
        </div>
      </div>

      {/* Elegant Animated Scroll Indicator */}
      <div
        ref={scrollCueRef}
        className="absolute bottom-6 sm:bottom-8 inset-x-0 z-10 flex flex-col items-center gap-2"
      >
        <button
          type="button"
          onClick={() => {
            const nextSection = sectionRef.current?.nextElementSibling;
            nextSection?.scrollIntoView({
              behavior: reducedMotion ? 'auto' : 'smooth',
            });
          }}
          aria-label={pickLang(lang, 'Découvrir la suite', 'Scroll down', 'التمرير للأسفل')}
          className="group flex flex-col items-center gap-2 text-[#F7E7B4]/90 hover:text-white transition-colors"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            {pickLang(lang, 'Découvrir', 'Discover', 'اكتشفوا')}
          </span>
          <span className="block w-px h-7 bg-gradient-to-b from-[#F7E7B4] to-transparent" />
          <ChevronDown className="w-4 h-4 animate-gold-float -mt-2" />
        </button>
      </div>
    </section>
  );
}
