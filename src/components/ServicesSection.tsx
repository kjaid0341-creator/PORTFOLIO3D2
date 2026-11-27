import { CAPABILITY_ITEMS, EXPERIENCE_ITEMS, SKILL_CATEGORIES } from '../data/portfolio';
import { FadeIn } from './MotionPrimitives';

interface ServicesSectionProps {
  highlightedSkill: string | null;
  onClearHighlight: () => void;
}

export function ServicesSection({
  highlightedSkill,
  onClearHighlight,
}: ServicesSectionProps) {
  const isHighlighted = (label: string) => {
    if (!highlightedSkill) return false;
    const normalized = highlightedSkill.toLowerCase();
    const target = label.toLowerCase();
    if (normalized === 'react' && target === 'react.js') return true;
    return target.includes(normalized) || normalized.includes(target);
  };

  return (
    <section
      id="skills"
      className="scroll-mt-12 relative z-[2] bg-[#F4F1EF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn y={30}>
          <h2
            className="font-kanit font-black uppercase text-center text-[#0C0C0C] leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Skills
          </h2>
        </FadeIn>

        {highlightedSkill && (
          <div className="flex items-center justify-center mb-8">
            <button
              type="button"
              onClick={onClearHighlight}
              className="text-[13px] text-[#0C0C0C]/75 underline underline-offset-4 hover:text-[#0C0C0C] transition-colors cursor-pointer"
            >
              Focused skill: {highlightedSkill} — Clear filter
            </button>
          </div>
        )}

        {/* 5 Numbered Staircase Capabilities */}
        <div className="border-t border-[#0C0C0C]/15">
          {CAPABILITY_ITEMS.map((item, i) => {
            const matched = item.tags.some((tag) => isHighlighted(tag));
            return (
              <FadeIn key={item.number} delay={i * 0.1} y={30}>
                <div
                  className={`flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15 transition-colors duration-300 ${
                    matched ? 'bg-[#0C0C0C]/[0.05] px-4 -mx-4 rounded-2xl' : ''
                  }`}
                >
                  <div
                    className="font-kanit font-black text-[#0C0C0C] leading-none shrink-0 tabular-nums"
                    style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                  >
                    {item.number}
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <h3
                      className="font-kanit font-medium uppercase text-[#0C0C0C] leading-tight"
                      style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                    >
                      {item.name}
                    </h3>
                    <p
                      className="font-light text-[#0C0C0C] leading-relaxed max-w-2xl opacity-60"
                      style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                    >
                      {item.description}
                    </p>
                    <p className="text-[13px] text-[#0C0C0C]/55 pt-1">
                      {item.tags.join(' · ')}
                    </p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Technical Skills Matrix + Experience */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <h3
              className="font-kanit font-bold uppercase tracking-tight text-[20px] sm:text-[24px] text-[#0C0C0C] mb-6"
            >
              Technical Stack
            </h3>
            <div className="divide-y divide-[#0C0C0C]/15 border-y border-[#0C0C0C]/15">
              {SKILL_CATEGORIES.map((group) => (
                <div key={group.category} className="py-4">
                  <div className="text-[13px] uppercase tracking-wider text-[#0C0C0C]/55 mb-1.5">
                    {group.category}
                  </div>
                  <div className="text-[15px] sm:text-[16px] text-[#0C0C0C]">
                    {group.technologies.map((tech, idx) => (
                      <span key={tech}>
                        <span
                          className={
                            isHighlighted(tech)
                              ? 'font-semibold underline underline-offset-4'
                              : ''
                          }
                        >
                          {tech}
                        </span>
                        {idx < group.technologies.length - 1 && (
                          <span aria-hidden="true" className="text-[#0C0C0C]/35">
                            {' · '}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="experience" className="lg:col-span-6 scroll-mt-24">
            <h3
              className="font-kanit font-bold uppercase tracking-tight text-[20px] sm:text-[24px] text-[#0C0C0C] mb-6"
            >
              Experience
            </h3>
            <div className="divide-y divide-[#0C0C0C]/15 border-y border-[#0C0C0C]/15">
              {EXPERIENCE_ITEMS.map((exp) => (
                <div key={exp.role} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <span className="text-[16px] font-medium text-[#0C0C0C]">
                      {exp.role}
                    </span>
                    <span className="text-[13px] text-[#0C0C0C]/55">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#0C0C0C]/65 mb-1.5">
                    {exp.organization}
                  </p>
                  <p className="text-[14px] leading-relaxed text-[#0C0C0C]/70">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
