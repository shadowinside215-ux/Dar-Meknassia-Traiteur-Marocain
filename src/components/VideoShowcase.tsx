import { useRef, useState } from 'react';
import { Maximize2, Play } from 'lucide-react';
import { VIDEO_REELS, pickLang } from '../data/content';
import { Language, VideoReelItem } from '../types';
import { LineReveal, PurpleRuleReveal, Reveal } from './MotionPrimitives';

interface VideoShowcaseProps {
  lang: Language;
  immediate?: boolean;
}

interface ReelCardProps {
  reel: VideoReelItem;
  index: number;
  lang: Language;
  immediate?: boolean;
  isPlaying: boolean;
  onPlayStateChange: (id: string, playing: boolean) => void;
  registerVideoRef: (id: string, el: HTMLVideoElement | null) => void;
}

function ReelCard({
  reel,
  index,
  lang,
  immediate = false,
  isPlaying,
  onPlayStateChange,
  registerVideoRef,
}: ReelCardProps) {
  const localRef = useRef<HTMLVideoElement | null>(null);

  const title = pickLang(lang, reel.titleFr, reel.titleEn, reel.titleAr);
  const caption = pickLang(lang, reel.captionFr, reel.captionEn, reel.captionAr);

  const handleManualPlay = () => {
    const videoEl = localRef.current;
    if (!videoEl) return;
    void videoEl.play();
  };

  const handleFullscreen = () => {
    const videoEl = localRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    if (!videoEl) return;
    if (videoEl.requestFullscreen) {
      void videoEl.requestFullscreen();
    } else if (videoEl.webkitEnterFullscreen) {
      videoEl.webkitEnterFullscreen();
    }
  };

  return (
    <Reveal immediate={immediate} delay={index * 0.08} className="w-full max-w-[360px] mx-auto">
      <article className="group relative bg-[#280F47] p-2.5 sm:p-3 border border-[#D4AF37]/60 shadow-[0_22px_60px_rgba(40,15,71,0.18)] transition-all duration-300 hover:border-[#D4AF37]">
        {/* Architectural gold corner details */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]"
        />

        {/* Strict 9:16 video frame with zero cropping or stretching */}
        <div className="relative aspect-[9/16] w-full bg-[#19082E] border border-[#C4A7F5]/30 overflow-hidden">
          <video
            ref={(el) => {
              localRef.current = el;
              registerVideoRef(reel.id, el);
            }}
            src={reel.src}
            poster={reel.poster}
            controls
            playsInline
            preload="metadata"
            controlsList="nodownload"
            aria-label={title}
            onPlay={() => onPlayStateChange(reel.id, true)}
            onPause={() => onPlayStateChange(reel.id, false)}
            onEnded={() => onPlayStateChange(reel.id, false)}
            className="w-full h-full object-contain block bg-[#19082E]"
          />

          {!isPlaying && (
            <button
              type="button"
              onClick={handleManualPlay}
              aria-label={pickLang(
                lang,
                `Lire la vidéo : ${reel.titleFr}`,
                `Play video: ${reel.titleEn}`,
                `تشغيل الفيديو: ${reel.titleAr}`
              )}
              className="absolute inset-x-0 top-0 bottom-14 flex items-center justify-center bg-gradient-to-t from-[#19082E]/60 via-[#19082E]/15 to-transparent transition-opacity duration-300 group-hover:from-[#19082E]/45 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#D4AF37]"
            >
              <span className="w-16 h-16 rounded-full bg-[#280F47]/90 border-2 border-[#D4AF37] text-[#F5DF99] flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#3B1768]">
                <Play className="w-6 h-6 fill-current translate-x-0.5 rtl:-translate-x-0.5" />
              </span>
            </button>
          )}
        </div>

        {/* Caption bar */}
        <div className="pt-4 pb-2 px-2 flex flex-col gap-2">
          <div className="flex items-start justify-between gap-3">
            <h4 className="font-display text-xl text-white leading-snug">
              {title}
            </h4>
            <button
              type="button"
              onClick={handleFullscreen}
              title={pickLang(lang, 'Plein écran', 'Fullscreen', 'ملء الشاشة')}
              aria-label={pickLang(lang, 'Afficher en plein écran', 'View fullscreen', 'عرض بملء الشاشة')}
              className="shrink-0 mt-0.5 w-8 h-8 border border-[#D4AF37]/45 bg-[#34155A] text-[#F5DF99] hover:border-[#D4AF37] hover:bg-[#461D78] flex items-center justify-center transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-xs sm:text-sm text-[#E4DAF5]/90 leading-relaxed">
            {caption}
          </p>
        </div>
      </article>
    </Reveal>
  );
}

export function VideoShowcase({ lang, immediate = false }: VideoShowcaseProps) {
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [playingId, setPlayingId] = useState<string | null>(null);

  const registerVideoRef = (id: string, el: HTMLVideoElement | null) => {
    videoRefs.current[id] = el;
  };

  const handlePlayStateChange = (id: string, playing: boolean) => {
    if (playing) {
      // Ensure only one reel plays audio at a time
      Object.entries(videoRefs.current).forEach(([otherId, el]) => {
        if (otherId !== id && el && !el.paused) {
          el.pause();
        }
      });
      setPlayingId(id);
    } else if (playingId === id) {
      setPlayingId(null);
    }
  };

  const heading = pickLang(
    lang,
    'Notre savoir-faire en images',
    'Notre savoir-faire en images',
    'خبرتنا وإبداعنا بالصورة'
  );

  const kicker = pickLang(
    lang,
    'Vidéos de réceptions · Format 9:16',
    'Reception Reels · 9:16 Showcase',
    'مقاطع من حفلاتنا · فيديو'
  );

  const subtitle = pickLang(
    lang,
    'Plongez au cœur de nos réceptions : dressage des tables d’honneur, cérémonie du thé, service en salle, pastillas royales, méchouis et instants de fête.',
    'Step inside our real receptions: table styling, traditional Moroccan tea ceremony, banquet service, royal pastillas, méchoui, and garden celebrations.',
    'عيشوا أجواء حفلاتنا المباشرة: تنسيق الموائد الفاخرة، مراسم الشاي المغربي، الخدمة الراقية، البسطيلة الملكية، المشوي وأجواء الاستقبال في الهواء الطلق.'
  );

  return (
    <div className="mb-16 lg:mb-20 pb-16 lg:pb-20 border-b border-[#DDD0F0]">
      <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
        <Reveal immediate={immediate}>
          <p className="text-xs tracking-[0.22em] uppercase text-[#6D28D9] font-semibold mb-3">
            {kicker}
          </p>
        </Reveal>
        <LineReveal immediate={immediate} delay={0.05}>
          <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#24103B] [text-wrap:balance]">
            {heading}
          </h3>
        </LineReveal>
        <PurpleRuleReveal
          immediate={immediate}
          tone="purple"
          delay={0.14}
          className="max-w-[140px] mx-auto mt-5"
        />
        <Reveal immediate={immediate} delay={0.12}>
          <p className="mt-5 text-sm sm:text-base text-[#4D3866] leading-relaxed">
            {subtitle}
          </p>
        </Reveal>
      </div>

      {/* Side by side on desktop (md:grid-cols-2), vertical stack on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-[780px] mx-auto items-start">
        {VIDEO_REELS.map((reel, idx) => (
          <ReelCard
            key={reel.id}
            reel={reel}
            index={idx}
            lang={lang}
            immediate={immediate}
            isPlaying={playingId === reel.id}
            onPlayStateChange={handlePlayStateChange}
            registerVideoRef={registerVideoRef}
          />
        ))}
      </div>
    </div>
  );
}
