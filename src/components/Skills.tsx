import { useState } from 'react';
import { PORTFOLIO_CONFIG } from '../config';
import { Reveal } from './Reveal';

const SKILL_GROUPS = [
  'All',
  ...Array.from(new Set(PORTFOLIO_CONFIG.skills.map((skill) => skill.group))),
];

export function Skills() {
  const [activeGroup, setActiveGroup] = useState<string>('All');
  const gridColsClass =
    PORTFOLIO_CONFIG.skills.length <= 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-3';

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 px-5 sm:px-8 md:px-10 py-24 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px]">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[12px] uppercase tracking-[0.18em] text-white/55 mb-3">
                Toolkit
              </p>
              <h2
                id="skills-heading"
                className="font-heading text-[clamp(34px,5vw,58px)] leading-[1.05] tracking-[-0.03em] text-white"
              >
                Technologies &amp; craft.
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter technologies"
              className="flex flex-wrap gap-2"
            >
              {SKILL_GROUPS.map((group) => {
                const selected = activeGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveGroup(group)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1 text-[12px] transition-colors duration-200 ${
                      selected
                        ? 'border-white bg-white text-black font-medium'
                        : 'border-white/20 bg-transparent text-white/70 hover:border-white/50 hover:text-white'
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={90}>
          <ul className={`mt-12 grid gap-3 sm:gap-5 ${gridColsClass}`}>
            {PORTFOLIO_CONFIG.skills.map((skill) => {
              const highlighted = activeGroup === 'All' || skill.group === activeGroup;
              return (
                <li
                  key={skill.name}
                  className={`group flex items-center justify-between rounded-[22px] border px-6 sm:px-8 py-6 sm:py-8 backdrop-blur-sm transition-all duration-300 ${
                    highlighted
                      ? 'border-white/16 bg-white/[0.04] opacity-100 hover:border-white/45 hover:bg-white/[0.08] hover:-translate-y-0.5'
                      : 'border-white/8 bg-white/[0.015] opacity-35'
                  }`}
                >
                  <span className="font-heading text-[24px] sm:text-[32px] tracking-[-0.02em] text-white">
                    {skill.name}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-white/45 transition-colors duration-200 group-hover:text-[#ff4d6d]">
                    {skill.group}
                  </span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
