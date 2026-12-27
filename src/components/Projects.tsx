import { useEffect, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { PORTFOLIO_CONFIG, type ProjectItem } from '../config';
import { Reveal } from './Reveal';

const CATEGORIES = [
  'All',
  'AI applications',
  'Websites',
  'AI-generated advertisements',
  'Creative videos',
  'Experimental technology',
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

function ProjectArtwork({ preset, title }: { preset: ProjectItem['visualPreset']; title: string }) {
  return (
    <div
      aria-label={`${title} visual placeholder`}
      className="relative h-full w-full overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.06]"
    >
      {preset === 'neural-grid' && (
        <div className="relative h-full w-full bg-[radial-gradient(circle_at_70%_25%,rgba(232,23,60,0.42),transparent_55%),radial-gradient(circle_at_15%_85%,rgba(255,255,255,0.12),transparent_50%),linear-gradient(135deg,#120609_0%,#09090d_100%)]">
          <svg
            aria-hidden="true"
            viewBox="0 0 600 420"
            className="h-full w-full opacity-60"
            fill="none"
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0"
                y1={i * 38}
                x2="600"
                y2={i * 38}
                stroke="white"
                strokeOpacity="0.08"
              />
            ))}
            {Array.from({ length: 16 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={i * 42}
                y1="0"
                x2={i * 42}
                y2="420"
                stroke="white"
                strokeOpacity="0.08"
              />
            ))}
            <circle cx="385" cy="150" r="95" stroke="#ff4d6d" strokeOpacity="0.55" strokeWidth="1.2" />
            <circle cx="385" cy="150" r="56" stroke="white" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="6 6" />
            <circle cx="240" cy="240" r="32" fill="#e8173c" fillOpacity="0.25" stroke="#fff" strokeOpacity="0.4" />
            <path d="M272 232 L338 176" stroke="white" strokeOpacity="0.5" strokeWidth="1.2" />
            <circle cx="385" cy="150" r="5" fill="#ffffff" />
            <circle cx="240" cy="240" r="4" fill="#ff4d6d" />
          </svg>
        </div>
      )}

      {preset === 'crimson-orbit' && (
        <div className="relative h-full w-full bg-[radial-gradient(ellipse_at_60%_40%,#c4002a_0%,#420412_52%,#0a0a0e_100%)]">
          <svg
            aria-hidden="true"
            viewBox="0 0 600 420"
            className="h-full w-full opacity-75"
            fill="none"
          >
            <ellipse cx="310" cy="210" rx="190" ry="70" transform="rotate(-18 310 210)" stroke="white" strokeOpacity="0.35" strokeWidth="1.1" />
            <ellipse cx="310" cy="210" rx="140" ry="140" stroke="white" strokeOpacity="0.16" strokeWidth="0.9" strokeDasharray="3 8" />
            <circle cx="310" cy="210" r="58" fill="white" fillOpacity="0.06" stroke="white" strokeOpacity="0.5" />
            <text x="310" y="218" textAnchor="middle" fill="white" fillOpacity="0.7" fontSize="14" letterSpacing="6">
              STUDIO
            </text>
          </svg>
        </div>
      )}

      {preset === 'cinema-reel' && (
        <div className="relative h-full w-full bg-[linear-gradient(155deg,#1d060b_0%,#0b0b10_58%,#22080d_100%)]">
          <svg
            aria-hidden="true"
            viewBox="0 0 600 420"
            className="h-full w-full opacity-70"
            fill="none"
          >
            <rect x="64" y="68" width="472" height="284" rx="14" stroke="white" strokeOpacity="0.22" strokeWidth="1.2" />
            <line x1="64" y1="120" x2="536" y2="120" stroke="white" strokeOpacity="0.1" />
            <line x1="64" y1="300" x2="536" y2="300" stroke="white" strokeOpacity="0.1" />
            <polygon points="274,174 274,246 338,210" fill="white" fillOpacity="0.18" stroke="white" strokeOpacity="0.8" strokeWidth="1.5" />
            <text x="90" y="102" fill="#ff4d6d" fontSize="12" letterSpacing="3">REC ● 00:00:14:08</text>
            <text x="430" y="330" fill="white" fillOpacity="0.5" fontSize="12" letterSpacing="2">2.39 : 1</text>
          </svg>
        </div>
      )}

      {preset === 'kinetic-type' && (
        <div className="relative flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_25%_30%,rgba(255,255,255,0.12),transparent_45%),linear-gradient(125deg,#0f0f13_0%,#190409_100%)]">
          <div className="select-none px-6 text-center">
            <p className="font-heading text-[clamp(32px,5vw,56px)] leading-[0.95] tracking-[-0.04em] text-white/15">
              MOTION
            </p>
            <p className="font-heading -mt-2 text-[clamp(32px,5vw,56px)] leading-[0.95] tracking-[-0.04em] text-white/80">
              FRAME
            </p>
            <p className="font-heading -mt-2 text-[clamp(32px,5vw,56px)] leading-[0.95] tracking-[-0.04em] text-[#ff4d6d]/70">
              STUDY
            </p>
          </div>
        </div>
      )}

      {preset === 'liquid-glass' && (
        <div className="relative h-full w-full bg-[radial-gradient(circle_at_30%_30%,rgba(232,23,60,0.45),transparent_48%),radial-gradient(circle_at_72%_70%,rgba(255,255,255,0.2),transparent_48%),#0b0b0f]">
          <div className="absolute inset-8 rounded-[28px] border border-white/22 bg-white/[0.04] backdrop-blur-sm" />
          <div className="absolute top-1/2 left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/35 bg-gradient-to-tr from-[#e8173c]/30 to-white/15 blur-[1px]" />
          <div className="absolute top-1/2 left-1/2 h-24 w-24 -translate-x-1/3 -translate-y-2/3 rounded-full border border-white/50 bg-white/10" />
        </div>
      )}
    </div>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [hasFiltered, setHasFiltered] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [pointer, setPointer] = useState<{ id: string; x: number; y: number } | null>(null);

  const visibleProjects =
    activeCategory === 'All'
      ? PORTFOLIO_CONFIG.projects
      : PORTFOLIO_CONFIG.projects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const handleCardMove = (id: string, event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
    setPointer({ id, x, y });
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative z-10 px-5 sm:px-8 md:px-10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px]">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-white/12 pb-8">
            <div>
              <p className="text-[12px] uppercase tracking-[0.18em] text-white/55 mb-3">
                Selected Work
              </p>
              <h2
                id="work-heading"
                className="font-heading text-[clamp(34px,5.2vw,64px)] leading-[1.03] tracking-[-0.03em] text-white"
              >
                Projects &amp; experiments.
              </h2>
            </div>
            <p className="max-w-md text-[15px] sm:text-[16px] leading-relaxed text-white/65">
              Structured placeholders spanning AI applications, websites, AI advertisements,
              creative videos, and experimental technology. Swap media and copy in{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[13px] text-white/90">
                src/config.ts
              </code>
              .
            </p>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <Reveal delayMs={80}>
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setHasFiltered(true);
                  }}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-[13px] transition-colors duration-200 whitespace-nowrap ${
                    active
                      ? 'border-white bg-white text-black font-medium'
                      : 'border-white/20 bg-transparent text-white/75 hover:border-white/60 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetric editorial grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-12 md:gap-8">
          {visibleProjects.map((project, idx) => {
            const isSingle = visibleProjects.length === 1;
            const isWide =
              activeCategory === 'All' && (project.featured || idx === 0 || idx === 4);
            const spanClass = isSingle
              ? 'md:col-span-8'
              : isWide
                ? 'md:col-span-7'
                : 'md:col-span-5';
            const cardPointer = pointer?.id === project.id ? pointer : null;

            return (
              <Reveal
                key={project.id}
                delayMs={hasFiltered ? 0 : idx * 70}
                initiallyVisible={hasFiltered}
                className={spanClass}
              >
                <article
                  onMouseMove={(event) => handleCardMove(project.id, event)}
                  onMouseLeave={() => setPointer(null)}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/12 bg-white/[0.03] backdrop-blur-sm transition-colors duration-300 hover:border-white/30"
                >
                  {/* Visual Preview Container */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10">
                    <div
                      className="h-full w-full transition-transform duration-300 ease-out"
                      style={{
                        transform: cardPointer
                          ? `translate3d(${cardPointer.x}px, ${cardPointer.y}px, 0) scale(1.03)`
                          : 'translate3d(0, 0, 0) scale(1)',
                      }}
                    >
                      {project.videoSrc ? (
                        <video
                          src={project.videoSrc}
                          muted
                          loop
                          playsInline
                          preload="none"
                          autoPlay
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : project.imageSrc ? (
                        <img
                          src={project.imageSrc}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <ProjectArtwork preset={project.visualPreset} title={project.title} />
                      )}
                    </div>

                    {/* Top badges */}
                    <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-white/25 bg-black/55 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-white/90 backdrop-blur-sm">
                        {project.index} / {project.category}
                      </span>
                      {project.isPlaceholder && (
                        <span className="rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-white/65 backdrop-blur-sm">
                          Placeholder
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card content */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h3 className="font-heading text-[22px] sm:text-[26px] leading-[1.18] tracking-[-0.02em] text-white">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-white/68">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/14 bg-white/[0.04] px-2.5 py-0.5 text-[12px] text-white/75"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-medium text-white underline underline-offset-4 decoration-white/60 transition-opacity duration-200 hover:opacity-65 whitespace-nowrap"
                      >
                        View project
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M7 17L17 7M17 7H8M17 7v9" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal rendered in a body portal so it sits above the fixed navbar */}
      {selectedProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 sm:p-6 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="animate-modal-in relative my-auto w-full max-w-2xl overflow-hidden rounded-[28px] border border-white/20 bg-[#0d0d11] shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/12">
                <ProjectArtwork preset={selectedProject.visualPreset} title={selectedProject.title} />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-[12px] uppercase tracking-[0.14em] text-[#ff4d6d]">
                  {selectedProject.index} · {selectedProject.category}
                </p>
                <h3
                  id="modal-project-title"
                  className="mt-2 font-heading text-[26px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-white/75">
                  {selectedProject.details}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/16 bg-white/6 px-3 py-1 text-[12px] text-white/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {selectedProject.link.startsWith('http') ? (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-[14px] font-medium text-black transition-colors hover:bg-black hover:text-white border border-white"
                    >
                      Visit live site
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M7 17L17 7M17 7H8M17 7v9" />
                      </svg>
                    </a>
                  ) : (
                    <a
                      href={selectedProject.link}
                      onClick={() => setSelectedProject(null)}
                      className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-[14px] font-medium text-black transition-colors hover:bg-black hover:text-white border border-white"
                    >
                      Discuss a similar project
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex cursor-pointer items-center justify-center rounded-full border border-white/25 px-5 py-2.5 text-[14px] text-white/80 transition-colors hover:border-white hover:text-white"
                  >
                    Close preview
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
