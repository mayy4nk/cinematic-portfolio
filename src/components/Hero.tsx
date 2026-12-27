import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_CONFIG } from '../config';
import { useTypewriter } from '../hooks/useTypewriter';
import { useVideoScrub } from '../hooks/useVideoScrub';
import { Character } from './Character';

interface HeroProps {
  scrollScrimOpacity: number;
}

export function Hero({ scrollScrimOpacity }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showPills, setShowPills] = useState(false);
  const [copied, setCopied] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const characterAsset = PORTFOLIO_CONFIG.characterAsset;
  const isBackdropCharacter = characterAsset.mode === 'backdrop';
  const hasVideoSrc = Boolean(PORTFOLIO_CONFIG.backgroundVideo.src);

  const { displayed, done } = useTypewriter(
    PORTFOLIO_CONFIG.hero.typewriterText,
    PORTFOLIO_CONFIG.hero.typewriterSpeedMs,
    PORTFOLIO_CONFIG.hero.typewriterStartDelayMs
  );

  const { isInteractive, isReady, progress } = useVideoScrub(videoRef, {
    sensitivity: PORTFOLIO_CONFIG.backgroundVideo.scrubSensitivity,
  });

  // Action pills fade in 400ms after mount, independent of typewriter completion (Mainframe timing)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowPills(true);
    }, 400);
    return () => window.clearTimeout(timer);
  }, []);

  // Gentle native mouse-following parallax for the full-bleed Feltling character scene
  useEffect(() => {
    if (!isBackdropCharacter) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const desktopPointer = window.matchMedia('(min-width: 768px) and (pointer: fine)').matches;
    if (reduced || !desktopPointer) return;

    const handleMouseMove = (event: MouseEvent) => {
      const nx = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      setParallax({
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isBackdropCharacter]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be blocked in restricted contexts
      setCopied(false);
    }
  };

  return (
    <>
      {/* Fixed full-screen Feltling character backdrop (seamless Mainframe composition) */}
      {isBackdropCharacter && !hasVideoSrc && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 overflow-hidden bg-[#8c0020]"
        >
          <img
            src={characterAsset.src}
            alt={characterAsset.alt}
            className="h-full w-full object-cover transition-transform duration-500 ease-out will-change-transform select-none"
            style={{
              objectPosition: '72% 24%',
              transform: `scale(1.045) translate3d(${(-parallax.x * 12).toFixed(1)}px, ${(-parallax.y * 8).toFixed(1)}px, 0)`,
            }}
          />
        </div>
      )}

      {/* Fixed full-screen cinematic background video (mouse-scrub controlled, NO autoplay) */}
      {hasVideoSrc && (
        <video
          ref={videoRef}
          src={PORTFOLIO_CONFIG.backgroundVideo.src}
          poster={PORTFOLIO_CONFIG.backgroundVideo.poster || undefined}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="fixed inset-0 z-0 h-full w-full object-cover"
          style={{ objectPosition: '70% center' }}
        />
      )}

      {/* Soft legibility gradient keeping the crimson glow vivid on the right & text sharp on left/mobile */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-t from-black/68 via-black/15 to-black/18 md:bg-gradient-to-r md:from-[#45000f]/45 md:via-transparent md:to-transparent"
      />

      {/* Progressive dark veil when scrolling below the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2] bg-[#070709] transition-opacity duration-150"
        style={{ opacity: scrollScrimOpacity }}
      />

      {/* Hero foreground layout — Mainframe full-bleed bottom-aligned on mobile, centered-left on desktop */}
      <section
        id="top"
        aria-label="Introduction"
        className={`relative z-10 flex min-h-screen w-full flex-col overflow-hidden px-5 sm:px-8 md:px-10 ${
          isBackdropCharacter
            ? 'justify-end pb-12 pt-28 md:justify-center md:pb-0 md:pt-0'
            : 'items-center justify-center pt-24 pb-16 md:py-20'
        }`}
      >
        <div
          className={
            isBackdropCharacter
              ? 'mx-auto w-full max-w-[1440px]'
              : 'mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8'
          }
        >
          {/* LEFT: Mainframe-inspired editorial intro + typewriter + pill CTAs */}
          <div
            className={`relative z-10 max-w-xl ${
              isBackdropCharacter ? '' : 'md:col-span-6 lg:col-span-6'
            }`}
          >
            {/* Soft-focus intro label (signature Mainframe atmospheric depth cue) */}
            <p className="hero-intro-blur select-none mb-5 sm:mb-6 text-[clamp(18px,3.2vw,25px)] leading-[1.3] font-normal text-white">
              {PORTFOLIO_CONFIG.hero.introLine}
              <br />
              {PORTFOLIO_CONFIG.hero.introSubline}
            </p>

            {/* Letter-by-letter typewriter headline */}
            <h1 className="mb-6 sm:mb-7 min-h-[84px] sm:min-h-[98px] text-[clamp(21px,3.2vw,30px)] leading-[1.3] font-normal tracking-[-0.02em] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.22)]">
              <span>{displayed}</span>
              {!done && (
                <span
                  aria-hidden="true"
                  className="cursor-blink ml-[3px] inline-block h-[1.05em] w-[2px] bg-white align-middle"
                />
              )}
            </h1>

            {/* Pill action buttons (rounded white pills with black text & hover inversion) */}
            <div
              className={`flex flex-wrap items-center gap-2 sm:gap-2.5 ${
                showPills ? 'hero-pills-visible' : 'hero-pills-hidden'
              }`}
            >
              <a
                href={PORTFOLIO_CONFIG.hero.primaryCta.href}
                className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-4 sm:px-5 py-[0.42em] text-[13px] sm:text-[15px] font-medium text-black whitespace-nowrap transition-colors duration-200 hover:bg-black hover:text-white hover:border-white/30"
              >
                {PORTFOLIO_CONFIG.hero.primaryCta.label}
              </a>

              <a
                href={PORTFOLIO_CONFIG.hero.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-4 sm:px-5 py-[0.42em] text-[13px] sm:text-[15px] font-medium text-black whitespace-nowrap transition-colors duration-200 hover:bg-black hover:text-white hover:border-white/30"
              >
                {PORTFOLIO_CONFIG.hero.secondaryCta.label}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/85 bg-transparent px-4 sm:px-5 py-[0.42em] text-[13px] sm:text-[15px] text-white whitespace-nowrap cursor-pointer transition-colors duration-200 hover:bg-white hover:text-black"
                aria-label={`Copy email address ${PORTFOLIO_CONFIG.contact.email}`}
              >
                <span>
                  {copied ? (
                    'Email copied!'
                  ) : (
                    <>
                      Reach me:{' '}
                      <span className="underline underline-offset-2">
                        {PORTFOLIO_CONFIG.contact.email}
                      </span>
                    </>
                  )}
                </span>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {copied ? (
                    <polyline points="20 6 9 17 4 12" />
                  ) : (
                    <>
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </>
                  )}
                </svg>
              </button>
            </div>

            {/* Subtle desktop scrub hint (shown when a scrubbing video source is configured) */}
            {hasVideoSrc && isInteractive && (
              <div className="mt-9 hidden md:flex items-center gap-3 text-[12px] tracking-[0.06em] uppercase text-white/60">
                <span>Move cursor to scrub scene</span>
                <div className="relative h-[1px] w-24 overflow-hidden bg-white/25">
                  <div
                    className="h-full bg-white transition-all duration-150"
                    style={{
                      width: isReady ? `${Math.max(8, Math.round(progress * 100))}%` : '12%',
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Non-backdrop character modes (placeholder / transparent video / sequence / framed image) */}
          {!isBackdropCharacter && (
            <div className="md:col-span-6 lg:col-span-6">
              <Character />
            </div>
          )}
        </div>

        {/* Bottom scroll cue */}
        <a
          href="#work"
          aria-label="Scroll to selected work"
          className="hidden md:flex absolute bottom-7 left-1/2 -translate-x-1/2 items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-white/75 transition-opacity hover:opacity-100 animate-scroll-cue"
        >
          <span>Scroll</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </a>
      </section>
    </>
  );
}
