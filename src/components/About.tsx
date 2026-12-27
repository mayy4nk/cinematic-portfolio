import { useState } from 'react';
import { PORTFOLIO_CONFIG } from '../config';
import { Reveal } from './Reveal';

export function About() {
  const [activeInterest, setActiveInterest] = useState<string>(PORTFOLIO_CONFIG.about.interests[0]);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 px-5 sm:px-8 md:px-10 py-24 sm:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px]">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.18em] text-white/55 mb-5">
            About
          </p>
          <h2
            id="about-heading"
            className="font-heading max-w-5xl text-[clamp(30px,4.8vw,58px)] leading-[1.08] tracking-[-0.03em] text-white"
          >
            {PORTFOLIO_CONFIG.about.headline}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
          {/* Editorial copy column */}
          <Reveal delayMs={80} className="md:col-span-6 space-y-5">
            {PORTFOLIO_CONFIG.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-[16px] sm:text-[18px] leading-[1.65] text-white/74"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.04] px-4 py-2 text-[13px] text-white/80">
                <span className="h-2 w-2 rounded-full bg-[#ff4d6d]" />
                {PORTFOLIO_CONFIG.identity.availability}
              </span>
            </div>
          </Reveal>

          {/* Interactive areas of interest */}
          <Reveal delayMs={140} className="md:col-span-6">
            <p className="mb-4 text-[12px] uppercase tracking-[0.16em] text-white/50">
              Areas of Interest
            </p>
            <ul className="divide-y divide-white/12 border-t border-b border-white/12">
              {PORTFOLIO_CONFIG.about.interests.map((interest, idx) => {
                const isActive = activeInterest === interest;
                return (
                  <li key={interest}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveInterest(interest)}
                      onFocus={() => setActiveInterest(interest)}
                      onClick={() => setActiveInterest(interest)}
                      className="flex w-full cursor-pointer items-center justify-between py-4 sm:py-5 text-left transition-all duration-300"
                    >
                      <span
                        className={`font-heading text-[22px] sm:text-[28px] tracking-[-0.02em] transition-all duration-300 ${
                          isActive ? 'text-white translate-x-2' : 'text-white/55 hover:text-white/85'
                        }`}
                      >
                        {interest}
                      </span>
                      <span
                        className={`text-[12px] tracking-[0.14em] transition-colors duration-300 ${
                          isActive ? 'text-[#ff4d6d]' : 'text-white/35'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
