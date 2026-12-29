import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { HERO_VIDEO_SOURCES, MEDIA, TEMPLATES } from '../data/templates';

interface HeroFilmProps {
  videoUrl: string;
  onShopClick: () => void;
  onExploreTemplates: () => void;
}

interface NetworkConnectionLike {
  saveData?: boolean;
  effectiveType?: string;
}

function shouldSaveBandwidth(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: NetworkConnectionLike }).connection;
  if (!conn) return false;
  return Boolean(
    conn.saveData || conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g',
  );
}

export function HeroFilm({
  videoUrl,
  onShopClick,
  onExploreTemplates,
}: HeroFilmProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [saveBandwidth] = useState<boolean>(shouldSaveBandwidth);
  const [motionPaused, setMotionPaused] = useState<boolean>(prefersReducedMotion);
  const [inViewport, setInViewport] = useState<boolean>(true);
  const [tabVisible, setTabVisible] = useState<boolean>(() =>
    typeof document === 'undefined' ? true : !document.hidden,
  );
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  const webmSrc = HERO_VIDEO_SOURCES.webm?.trim() || '';
  const mp4Src = HERO_VIDEO_SOURCES.mp4?.trim() || videoUrl.trim();
  const hasVideoSource = Boolean(webmSrc || mp4Src);
  const renderVideo = hasVideoSource && !videoFailed && !prefersReducedMotion && !saveBandwidth;

  // Listen for OS-level reduced-motion preference changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) setMotionPaused(true);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Pause decoding when the hero scrolls out of view or the browser tab is hidden
  useEffect(() => {
    const node = sectionRef.current;
    if (node && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        ([entry]) => setInViewport(Boolean(entry?.isIntersecting)),
        { threshold: 0.05 },
      );
      observer.observe(node);
      const onVisibility = () => setTabVisible(!document.hidden);
      document.addEventListener('visibilitychange', onVisibility);
      return () => {
        observer.disconnect();
        document.removeEventListener('visibilitychange', onVisibility);
      };
    }
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Reset readiness and error state if configured video source changes
  useEffect(() => {
    setVideoReady(false);
    setVideoFailed(false);
  }, [webmSrc, mp4Src]);

  // Keep video playback cleanly synchronized with Pause/Play toggle, visibility & reduced motion
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !renderVideo) return;
    if (motionPaused || !inViewport || !tabVisible) {
      el.pause();
    } else {
      void el.play().catch(() => {
        // Autoplay blocked by browser policy — poster remains gracefully visible.
      });
    }
  }, [motionPaused, inViewport, tabVisible, renderVideo, webmSrc, mp4Src]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="NovaTemplates campaign hero"
      className="relative w-full min-h-[88svh] sm:min-h-[92svh] lg:min-h-[100svh] flex items-end bg-charcoal overflow-hidden"
    >
      {/* Background Editorial Still / Replaceable Full-Screen Film Layer */}
      <div className="absolute inset-0">
        {!posterFailed ? (
          <picture className="block w-full h-full">
            <source srcSet={MEDIA.heroStudio.webp} type="image/webp" />
            <img
              src={MEDIA.heroStudio.jpg}
              alt={MEDIA.heroStudio.alt}
              width={MEDIA.heroStudio.width}
              height={MEDIA.heroStudio.height}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setPosterFailed(true)}
              className={`w-full h-full object-cover object-[64%_center] md:object-center ${
                motionPaused || (renderVideo && videoReady) ? '' : 'animate-cinema-drift'
              }`}
            />
          </picture>
        ) : (
          <div className="w-full h-full bg-charcoal" />
        )}

        {/* Looping muted background film cross-fades cleanly over the studio still once ready */}
        {renderVideo && (
          <video
            ref={videoRef}
            poster={MEDIA.heroStudio.jpg}
            autoPlay={!motionPaused}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
            className={`absolute inset-0 w-full h-full object-cover object-[64%_center] md:object-center transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {webmSrc && <source src={webmSrc} type="video/webm" />}
            {mp4Src && <source src={mp4Src} type="video/mp4" />}
          </video>
        )}

        {/* Whisper-light warm tonal wash harmonizing daylight & all 4 film beats with the brand palette */}
        <div
          className="absolute inset-0 bg-ink/10 mix-blend-multiply"
          aria-hidden="true"
        />

        {/* Tall seamless top atmospheric fade so the transparent navigation blends without a bar edge */}
        <div
          className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-obsidian/58 via-obsidian/22 to-transparent"
          aria-hidden="true"
        />

        {/* Soft directional left scrim preserving luminous morning light on the right */}
        <div
          className="absolute inset-0 bg-[linear-gradient(102deg,rgba(21,21,19,0.78)_0%,rgba(21,21,19,0.52)_30%,rgba(21,21,19,0.18)_58%,transparent_86%)]"
          aria-hidden="true"
        />

        {/* Localized radial cushion anchoring the serif headline & primary actions */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_70%_62%_at_16%_80%,rgba(21,21,19,0.44)_0%,transparent_72%)]"
          aria-hidden="true"
        />

        {/* Deep calibrated bottom scrim protecting ambient controls & transitioning cleanly off travertine */}
        <div
          className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-obsidian/80 via-obsidian/30 to-transparent"
          aria-hidden="true"
        />

        {/* Subtle full-frame perimeter vignette for cinema lens cohesion */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_115%_95%_at_55%_45%,transparent_58%,rgba(21,21,19,0.28)_100%)]"
          aria-hidden="true"
        />
      </div>

      {/* Whisper-clean bottom horizon separating warm charcoal campaign frame from ivory ground */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ivory/18 to-transparent"
        aria-hidden="true"
      />

      {/* Campaign Content */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 min-[375px]:px-5 sm:px-6 md:px-10 pt-24 sm:pt-28 pb-[max(2.25rem,env(safe-area-inset-bottom))] sm:pb-14 md:pb-18 flex flex-col md:flex-row md:items-end justify-between gap-7 sm:gap-8">
        <div className="max-w-xl lg:max-w-2xl">
          <div className="animate-hero-rise flex items-center gap-3 mb-4 sm:mb-5">
            <span className="h-px w-8 bg-ivory/65 animate-eyebrow-draw" aria-hidden="true" />
            <span className="text-[11.5px] sm:text-[12px] tracking-[0.14em] uppercase text-ivory-soft">
              Canva Business Systems
            </span>
          </div>

          <h1 className="animate-hero-rise font-serif text-ivory font-normal text-[clamp(2.4rem,5.4vw,4.75rem)] leading-[1.03] tracking-[-0.015em]">
            Make room for your next big idea.
          </h1>

          <p className="animate-hero-rise-delay mt-4 sm:mt-5 text-ivory-soft text-[15.5px] md:text-[18px] leading-[1.6] max-w-lg">
            Thoughtfully designed digital resources for modern business builders.
          </p>

          <div className="animate-hero-rise-late mt-7 sm:mt-8 md:mt-10 flex flex-wrap items-center gap-x-6 sm:gap-x-7 gap-y-3.5 sm:gap-y-4">
            <button
              type="button"
              onClick={onShopClick}
              className="group inline-flex items-center gap-3 bg-ivory text-ink px-6 sm:px-7 min-h-[48px] text-[13px] font-medium tracking-[0.05em] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-cream active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <span>Shop the Collection</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.6}
              />
            </button>

            <button
              type="button"
              onClick={onExploreTemplates}
              className="text-ivory hover:text-cream text-[13px] tracking-[0.04em] min-h-[44px] inline-flex items-center border-b border-ivory/60 hover:border-ivory transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            >
              Explore {TEMPLATES.length} templates
            </button>
          </div>
        </div>

        {/* Quiet accessible playback & scroll controls over measured bottom scrim */}
        <div className="flex items-center justify-between md:justify-end gap-6 text-ivory text-[12px] tracking-[0.05em] shrink-0">
          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={() => setMotionPaused((prev) => !prev)}
              className="inline-flex items-center gap-2 min-h-[44px] text-ivory-soft hover:text-ivory transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory"
              aria-label={motionPaused ? 'Resume hero motion' : 'Pause hero motion'}
            >
              {motionPaused ? (
                <Play className="w-3.5 h-3.5" strokeWidth={1.6} />
              ) : (
                <Pause className="w-3.5 h-3.5" strokeWidth={1.6} />
              )}
              <span>{motionPaused ? 'Play motion' : 'Pause motion'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onShopClick}
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] text-ivory-soft hover:text-ivory transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory"
            aria-label="Scroll to the Business Starter Pack"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5 animate-scroll-cue" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </section>
  );
}
