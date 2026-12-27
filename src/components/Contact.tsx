import { useState } from 'react';
import { PORTFOLIO_CONFIG } from '../config';
import { Reveal } from './Reveal';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 px-5 sm:px-8 md:px-10 py-24 sm:py-36 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px]">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-white/16 bg-[radial-gradient(ellipse_at_80%_15%,rgba(232,23,60,0.3),transparent_58%),rgba(255,255,255,0.03)] p-7 sm:p-12 md:p-16 backdrop-blur-md">
            <p className="text-[12px] uppercase tracking-[0.18em] text-white/60 mb-4">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="font-heading max-w-3xl text-[clamp(34px,5.8vw,72px)] leading-[1.02] tracking-[-0.03em] text-white"
            >
              {PORTFOLIO_CONFIG.contact.headline}
            </h2>
            <p className="mt-6 max-w-xl text-[16px] sm:text-[18px] leading-relaxed text-white/72">
              {PORTFOLIO_CONFIG.contact.subtext}
            </p>

            {/* Primary Email & Copy Controls */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
                className="inline-flex items-center justify-center rounded-full border border-white bg-white px-6 py-3 text-[15px] font-medium text-black transition-colors duration-200 hover:bg-black hover:text-white"
              >
                {PORTFOLIO_CONFIG.contact.email}
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/70 bg-transparent px-5 py-3 text-[15px] text-white transition-colors duration-200 hover:bg-white hover:text-black"
                aria-label="Copy email address to clipboard"
              >
                <span>{copied ? 'Copied to clipboard' : 'Copy email'}</span>
                <svg
                  width="14"
                  height="14"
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

            {/* Social links */}
            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/12 pt-8 sm:grid-cols-3">
              {PORTFOLIO_CONFIG.contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-[20px] border border-white/12 bg-black/25 px-5 py-4 transition-all duration-200 hover:border-white/40 hover:bg-white/[0.06]"
                >
                  <div>
                    <p className="text-[12px] uppercase tracking-[0.14em] text-white/50">
                      {social.label}
                    </p>
                    <p className="mt-1 text-[16px] text-white">{social.handle}</p>
                  </div>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-white/55 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M17 7H8M17 7v9" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
