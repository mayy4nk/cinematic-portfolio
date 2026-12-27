import { PORTFOLIO_CONFIG } from '../config';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 px-5 sm:px-8 md:px-10 py-10">
      <div className="mx-auto flex max-w-[1380px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 text-white">
          <span className="font-heading text-[18px] tracking-[-0.02em]">
            {PORTFOLIO_CONFIG.identity.logoLabel}
          </span>
          <span aria-hidden="true" className="text-[20px] leading-none">
            {PORTFOLIO_CONFIG.identity.logoSymbol}
          </span>
          <span className="ml-2 text-[13px] text-white/50">
            © {year} — All editable placeholders
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[14px] text-white/65">
          <a href="#work" className="transition-colors hover:text-white">
            Work
          </a>
          <a href="#services" className="transition-colors hover:text-white">
            Services
          </a>
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-white underline underline-offset-4 decoration-white/50 transition-opacity hover:opacity-70"
          >
            Back to top
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
