import { useRef, useState } from 'react';
import { Maximize2, Play } from 'lucide-react';
import { VIDEO_REELS, pickLang } from '../data/content';
import { Language, VideoReelItem } from '../types';
import { Reveal } from './MotionPrimitives';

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
  const accessibleLabel = pickLang(lang, reel.titleFr, reel.titleEn, reel.titleAr);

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
      <div className="group relative bg-[#FAF7F2] border border-[#DFD2EE] hover:border-[#D4AF37] shadow-[0_10px_30px_rgba(30,10,54,0.06)] hover:shadow-[0_20px_48px_rgba(30,10,54,0.14)] transition-all duration-300 overflow-hidden">
        <div className="relative aspect-[9/16] w-full bg-[#19082E] overflow-hidden">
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
            aria-label={accessibleLabel}
            onPlay={() => onPlayStateChange(reel.id, true)}
            onPause={() => onPlayStateChange(reel.id, false)}
            onEnded={() => onPlayStateChange(reel.id, false)}
            className="w-full h-full object-contain block bg-[#19082E]"
          />

          <button
            type="button"
            onClick={handleFullscreen}
            title={pickLang(lang, 'Plein écran', 'Fullscreen', 'ملء الشاشة')}
            aria-label={pickLang(lang, 'Afficher en plein écran', 'View fullscreen', 'عرض بملء الشاشة')}
            className="absolute top-3.5 right-3.5 rtl:right-auto rtl:left-3.5 z-10 w-9 h-9 bg-[#1E0A36]/85 border border-[#D4AF37]/50 text-[#F3DF9E] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#1E0A36] transition-colors"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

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
              className="absolute inset-x-0 top-0 bottom-14 flex items-center justify-center bg-gradient-to-t from-[#19082E]/50 via-[#19082E]/10 to-transparent transition-opacity duration-300 group-hover:from-[#19082E]/35 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#D4AF37]"
            >
              <span className="w-16 h-16 rounded-full bg-[#280F47]/90 border-2 border-[#D4AF37] text-[#F5DF99] flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#3B1768]">
                <Play className="w-6 h-6 fill-current translate-x-0.5 rtl:-translate-x-0.5" />
              </span>
            </button>
          )}
        </div>
      </div>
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

  return (
    <div className="mb-12 lg:mb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 max-w-[780px] mx-auto items-start">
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
