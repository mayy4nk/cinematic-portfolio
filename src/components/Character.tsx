import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_CONFIG } from '../config';

/**
 * Replaceable personal 3D character showcase component.
 * Supports:
 *  - 'video'    : Pre-rendered transparent WebM / MP4 character loop
 *  - 'sequence' : Frame-by-frame image sequence played smoothly via rAF
 *  - 'image'    : Static PNG/WebP portrait with subtle CSS motion & parallax
 *  - 'placeholder' : Clearly labeled studio slot awaiting the user's photo & 3D asset
 *
 * No facial features are fabricated while in placeholder mode.
 */
export function Character() {
  const asset = PORTFOLIO_CONFIG.characterAsset;
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [frameIndex, setFrameIndex] = useState(0);

  // Subtle native mouse-following 3D parallax on desktop (respects reduced motion)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(min-width: 768px) and (pointer: fine)').matches;
    if (reduced || !finePointer) return;

    const handleMouseMove = (event: MouseEvent) => {
      const normX = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const normY = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      setTilt({
        x: Math.max(-1, Math.min(1, normX)),
        y: Math.max(-1, Math.min(1, normY)),
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Optional image sequence playback loop
  useEffect(() => {
    if (asset.mode !== 'sequence' || asset.frames.length === 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const fps = asset.fps ?? 24;
    const intervalMs = Math.max(16, Math.round(1000 / fps));
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % asset.frames.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [asset]);

  const cardTransform = `perspective(1100px) rotateY(${(tilt.x * 5.5).toFixed(2)}deg) rotateX(${(-tilt.y * 4).toFixed(2)}deg) translate3d(${(tilt.x * 8).toFixed(1)}px, ${(tilt.y * 6).toFixed(1)}px, 0)`;

  return (
    <div
      ref={stageRef}
      className="relative flex w-full items-center justify-center md:justify-end"
      aria-label="Personal 3D character showcase area"
    >
      {/* Ambient studio rim glow behind character slot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/2 translate-x-1/2 md:right-8 md:translate-x-0 h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] lg:h-[480px] lg:w-[480px] rounded-full bg-gradient-to-tr from-[#e8173c]/35 via-white/10 to-transparent blur-[72px] animate-aura-pulse"
      />

      {/* Interactive 3D parallax container */}
      <div
        className="relative w-full max-w-[320px] sm:max-w-[360px] md:max-w-[390px] lg:max-w-[440px] xl:max-w-[470px] transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: cardTransform }}
      >
        {asset.mode === 'video' && (
          <div className="relative aspect-[3/4] w-full animate-character-float">
            <video
              src={asset.src}
              poster={asset.poster}
              aria-label={asset.alt}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-contain drop-shadow-[0_28px_60px_rgba(0,0,0,0.6)]"
            />
          </div>
        )}

        {asset.mode === 'image' && (
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[32px] border border-white/18 bg-[#0c0407] shadow-[0_36px_100px_rgba(0,0,0,0.62)] animate-character-float">
            <img
              src={asset.src}
              alt={asset.alt}
              className="h-full w-full object-cover object-top select-none"
            />
            {/* Soft cinematic edge vignette blending the studio backdrop into the hero */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_48%,rgba(10,3,6,0.58)_100%),linear-gradient(to_top,rgba(8,2,5,0.78)_0%,transparent_28%)]"
            />
            {/* Subtle specular rim highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-inset ring-white/12"
            />
            {/* Precision studio framing corners */}
            <span aria-hidden="true" className="pointer-events-none absolute top-4 left-4 h-3.5 w-3.5 border-t border-l border-white/40" />
            <span aria-hidden="true" className="pointer-events-none absolute top-4 right-4 h-3.5 w-3.5 border-t border-r border-white/40" />
            {/* Minimal honest label */}
            <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-black/45 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-white/88 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d6d]" />
                {PORTFOLIO_CONFIG.identity.name}
              </span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-white/60">
                3D Portrait
              </span>
            </div>
          </div>
        )}

        {asset.mode === 'sequence' && asset.frames.length > 0 && (
          <div className="relative aspect-[3/4] w-full animate-character-float">
            <img
              src={asset.frames[frameIndex]}
              alt={asset.alt}
              className="h-full w-full object-contain drop-shadow-[0_28px_60px_rgba(0,0,0,0.6)]"
            />
          </div>
        )}

        {asset.mode === 'placeholder' && (
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-white/18 bg-black/30 backdrop-blur-md shadow-[0_32px_90px_rgba(0,0,0,0.45)] animate-character-float">
            {/* Subtle specular studio sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.16),transparent_52%),radial-gradient(circle_at_80%_78%,rgba(232,23,60,0.22),transparent_58%)]"
            />

            {/* Precision studio framing corners */}
            <span aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 border-t border-l border-white/40 z-20" />
            <span aria-hidden="true" className="pointer-events-none absolute top-3.5 right-3.5 h-3.5 w-3.5 border-t border-r border-white/40 z-20" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 left-3.5 h-3.5 w-3.5 border-b border-l border-white/40 z-20" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 right-3.5 h-3.5 w-3.5 border-b border-r border-white/40 z-20" />

            {/* Top status bar */}
            <div className="relative z-10 flex items-center justify-between px-6 sm:px-7 pt-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-white/85">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d6d] animate-pulse" />
                3D Character Slot
              </span>
              <span className="text-[11px] tracking-[0.12em] text-white/50">
                REPLACEABLE
              </span>
            </div>

            {/* Abstract non-figurative studio silhouette / pedestal (does NOT fabricate a face) */}
            <div className="relative z-10 flex flex-1 flex-col items-center justify-center h-[calc(100%-130px)] px-6">
              <div className="relative flex h-44 w-44 sm:h-52 sm:w-52 items-center justify-center animate-character-head">
                {/* Rotating orbital framing ring */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 220"
                  className="absolute inset-0 h-full w-full text-white/25 animate-spin-slow"
                  fill="none"
                >
                  <circle
                    cx="110"
                    cy="110"
                    r="98"
                    stroke="currentColor"
                    strokeWidth="0.75"
                    strokeDasharray="4 8"
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="76"
                    stroke="currentColor"
                    strokeWidth="0.6"
                    strokeOpacity="0.55"
                  />
                </svg>

                {/* Neutral frosted glass avatar bust guide */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 200"
                  className="relative h-36 w-36 sm:h-44 sm:w-44"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="bustOutline" x1="20" y1="10" x2="160" y2="195" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#ffffff" stopOpacity="0.75" />
                      <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.25" />
                      <stop offset="1" stopColor="#ff4d6d" stopOpacity="0.65" />
                    </linearGradient>
                    <radialGradient id="bustFill" cx="50%" cy="35%" r="60%">
                      <stop stopColor="#ffffff" stopOpacity="0.14" />
                      <stop offset="1" stopColor="#ffffff" stopOpacity="0.02" />
                    </radialGradient>
                  </defs>
                  {/* Blank head silhouette outline — intentionally faceless */}
                  <circle
                    cx="90"
                    cy="68"
                    r="34"
                    fill="url(#bustFill)"
                    stroke="url(#bustOutline)"
                    strokeWidth="1.25"
                    strokeDasharray="5 5"
                  />
                  {/* Center camera crosshair */}
                  <line x1="90" y1="54" x2="90" y2="82" stroke="white" strokeOpacity="0.32" strokeWidth="1" />
                  <line x1="76" y1="68" x2="104" y2="68" stroke="white" strokeOpacity="0.32" strokeWidth="1" />
                  {/* Shoulders silhouette */}
                  <path
                    d="M28 176C32 134 56 116 90 116C124 116 148 134 152 176"
                    fill="url(#bustFill)"
                    stroke="url(#bustOutline)"
                    strokeWidth="1.25"
                    strokeDasharray="5 5"
                    strokeLinecap="round"
                  />
                  {/* Ground pedestal line */}
                  <ellipse
                    cx="90"
                    cy="182"
                    rx="58"
                    ry="7"
                    stroke="white"
                    strokeOpacity="0.28"
                    strokeWidth="0.9"
                  />
                </svg>
              </div>
            </div>

            {/* Bottom label explaining placeholder status */}
            <div className="relative z-10 border-t border-white/12 bg-black/40 px-6 sm:px-7 pt-4 pb-6 backdrop-blur-sm">
              <p className="text-[13px] font-medium tracking-tight text-white">
                Placeholder — Awaiting Your Photo
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-white/60">
                Drop a transparent WebM, PNG, or frame sequence into{' '}
                <code className="rounded bg-white/10 px-1 py-0.5 text-[10px] text-white/90">
                  public/videos/
                </code>{' '}
                and update{' '}
                <code className="rounded bg-white/10 px-1 py-0.5 text-[10px] text-white/90">
                  src/config.ts
                </code>
                .
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
