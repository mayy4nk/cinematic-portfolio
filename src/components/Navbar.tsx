import { Fragment, useEffect, useState } from 'react';
import { PORTFOLIO_CONFIG } from '../config';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
          scrolled
            ? 'bg-black/55 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="flex w-full items-center justify-between px-5 sm:px-8 py-4 sm:py-5"
        >
          {/* Left: Personal logo + decorative symbol */}
          <a
            href="#top"
            onClick={closeMenu}
            className="group flex items-center gap-2.5 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-sm"
          >
            <span className="font-heading text-[20px] sm:text-[25px] tracking-[-0.025em] text-white transition-opacity duration-200 group-hover:opacity-80">
              {PORTFOLIO_CONFIG.identity.logoLabel}
            </span>
            <span
              aria-hidden="true"
              className="select-none text-[24px] sm:text-[29px] leading-none tracking-[-0.02em] text-white transition-transform duration-500 ease-out group-hover:rotate-90"
            >
              {PORTFOLIO_CONFIG.identity.logoSymbol}
            </span>
          </a>

          {/* Center: Desktop comma-separated editorial nav (Mainframe homage) */}
          <div className="hidden md:flex items-center text-[20px] lg:text-[22px] text-white">
            {NAV_LINKS.map((link, index) => (
              <Fragment key={link.href}>
                <a
                  href={link.href}
                  className="transition-opacity duration-200 hover:opacity-60"
                >
                  {link.label}
                </a>
                {index < NAV_LINKS.length - 1 && (
                  <span aria-hidden="true" className="mr-1.5 text-white/75">
                    ,
                  </span>
                )}
              </Fragment>
            ))}
          </div>

          {/* Right: Desktop CTA */}
          <a
            href="#contact"
            className="hidden md:inline-block text-[20px] lg:text-[22px] text-white underline underline-offset-4 decoration-white/80 transition-opacity duration-200 hover:opacity-60"
          >
            Let&apos;s talk
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-overlay"
            className="md:hidden relative z-40 flex flex-col justify-center gap-[5px] p-2 -mr-2 cursor-pointer"
          >
            <span
              className={`block w-6 h-[2px] bg-white transition-all duration-300 ease-out ${
                menuOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-white transition-all duration-300 ease-out ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-white transition-all duration-300 ease-out ${
                menuOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen overlay */}
      <div
        id="mobile-nav-overlay"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-20 md:hidden flex flex-col justify-center px-8 gap-7 bg-black/92 backdrop-blur-md transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {NAV_LINKS.map((link, idx) => (
          <a
            key={link.href}
            href={link.href}
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
            className="font-heading text-[36px] leading-tight text-white transition-all duration-300 hover:translate-x-2 hover:opacity-75"
            style={{
              transitionDelay: menuOpen ? `${idx * 45}ms` : '0ms',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(14px)',
            }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={closeMenu}
          tabIndex={menuOpen ? 0 : -1}
          className="mt-2 inline-block w-fit text-[32px] font-medium text-white underline underline-offset-4 transition-opacity duration-300 hover:opacity-75"
        >
          Let&apos;s talk
        </a>
        <p className="mt-8 text-sm text-white/50">
          {PORTFOLIO_CONFIG.identity.tagline}
        </p>
      </div>
    </>
  );
}
