import { useState, type MouseEvent } from 'react';
import { PORTFOLIO_CONFIG, type ServiceItem } from '../config';
import { Reveal } from './Reveal';

function ServiceVisual({ type }: { type: ServiceItem['visualType'] }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      className="h-20 w-20 sm:h-24 sm:w-24 text-white/80 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:text-white"
      fill="none"
    >
      {type === 'web' && (
        <>
          <rect x="14" y="22" width="92" height="76" rx="10" stroke="currentColor" strokeWidth="1.25" />
          <line x1="14" y1="40" x2="106" y2="40" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.6" />
          <circle cx="28" cy="31" r="2.5" fill="#ff4d6d" />
          <circle cx="38" cy="31" r="2.5" fill="currentColor" fillOpacity="0.5" />
          <rect x="26" y="54" width="38" height="30" rx="4" stroke="currentColor" strokeOpacity="0.55" strokeDasharray="3 4" />
          <line x1="74" y1="58" x2="94" y2="58" stroke="currentColor" strokeOpacity="0.7" />
          <line x1="74" y1="68" x2="90" y2="68" stroke="currentColor" strokeOpacity="0.45" />
          <line x1="74" y1="78" x2="86" y2="78" stroke="currentColor" strokeOpacity="0.3" />
        </>
      )}

      {type === 'ai' && (
        <>
          <circle cx="60" cy="60" r="40" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="4 6" />
          <circle cx="60" cy="60" r="22" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="60" cy="60" r="6" fill="#ff4d6d" />
          <line x1="60" y1="14" x2="60" y2="38" stroke="currentColor" strokeOpacity="0.65" />
          <line x1="60" y1="82" x2="60" y2="106" stroke="currentColor" strokeOpacity="0.65" />
          <line x1="14" y1="60" x2="38" y2="60" stroke="currentColor" strokeOpacity="0.65" />
          <line x1="82" y1="60" x2="106" y2="60" stroke="currentColor" strokeOpacity="0.65" />
        </>
      )}

      {type === 'ads' && (
        <>
          <polygon points="60,16 102,42 102,78 60,104 18,78 18,42" stroke="currentColor" strokeWidth="1.25" />
          <polygon points="60,32 86,48 86,72 60,88 34,72 34,48" stroke="#ff4d6d" strokeOpacity="0.8" strokeWidth="1.1" />
          <circle cx="60" cy="60" r="7" stroke="currentColor" strokeWidth="1.2" />
        </>
      )}

      {type === 'video' && (
        <>
          <rect x="16" y="28" width="88" height="64" rx="10" stroke="currentColor" strokeWidth="1.25" />
          <polygon points="52,46 52,74 76,60" fill="#ff4d6d" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.25" />
          <line x1="28" y1="16" x2="40" y2="28" stroke="currentColor" strokeOpacity="0.5" />
          <line x1="52" y1="16" x2="64" y2="28" stroke="currentColor" strokeOpacity="0.5" />
          <line x1="76" y1="16" x2="88" y2="28" stroke="currentColor" strokeOpacity="0.5" />
        </>
      )}
    </svg>
  );
}

export function Services() {
  const [glow, setGlow] = useState<{ id: string; x: number; y: number } | null>(null);

  const handleMouseMove = (id: string, event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setGlow({
      id,
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-10 px-5 sm:px-8 md:px-10 py-24 sm:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px]">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[12px] uppercase tracking-[0.18em] text-white/55 mb-3">
                Capabilities
              </p>
              <h2
                id="services-heading"
                className="font-heading text-[clamp(34px,5.2vw,64px)] leading-[1.03] tracking-[-0.03em] text-white"
              >
                What I build.
              </h2>
            </div>
            <p className="max-w-md text-[15px] sm:text-[16px] leading-relaxed text-white/65">
              Four focused disciplines combining front-end engineering, artificial intelligence,
              and visual storytelling.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PORTFOLIO_CONFIG.services.map((service, idx) => {
            const isActive = glow?.id === service.id;
            return (
              <Reveal key={service.id} delayMs={idx * 70}>
                <article
                  onMouseMove={(event) => handleMouseMove(service.id, event)}
                  onMouseLeave={() => setGlow(null)}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-white/12 bg-white/[0.03] p-7 sm:p-9 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/30"
                >
                  {/* Native mouse-following radial glow */}
                  {isActive && glow && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-px transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(360px circle at ${glow.x}px ${glow.y}px, rgba(232, 23, 60, 0.2), transparent 65%)`,
                      }}
                    />
                  )}

                  <div className="relative z-10 flex items-start justify-between gap-6">
                    <div>
                      <span className="text-[12px] tracking-[0.16em] text-white/45">
                        {service.index}
                      </span>
                      <h3 className="mt-2 font-heading text-[26px] sm:text-[32px] leading-[1.12] tracking-[-0.025em] text-white">
                        {service.title}
                      </h3>
                    </div>
                    <ServiceVisual type={service.visualType} />
                  </div>

                  <p className="relative z-10 mt-6 max-w-lg text-[15px] sm:text-[16px] leading-relaxed text-white/70">
                    {service.description}
                  </p>

                  <ul className="relative z-10 mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/14 bg-white/[0.04] px-3 py-1 text-[12px] text-white/78"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
