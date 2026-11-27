import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ADDITIONAL_PROJECT, STICKY_PROJECTS, type ProjectItem } from '../data/portfolio';
import { FadeIn, LiveProjectButton } from './MotionPrimitives';

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  onOpenProject: (project: ProjectItem) => void;
}

function StickyProjectCard({
  project,
  index,
  totalCards,
  onOpenProject,
}: StickyProjectCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="min-h-[85vh] md:h-[85vh] mb-8 md:mb-0 flex items-start justify-center"
    >
      <motion.article
        style={{
          scale,
          top: `${index * 28}px`,
        }}
        className="sticky top-24 md:top-32 w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA]/85 bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-[0_-10px_40px_rgba(0,0,0,0.65)]"
      >
        {/* Top Row: Number, Category, Title, Live Project CTA */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 sm:pb-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <span
              className="font-kanit font-black text-white leading-none tabular-nums"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4.75rem)' }}
            >
              {project.number}
            </span>
            <div>
              <p className="text-[12px] sm:text-[13px] uppercase tracking-widest text-[#D7E2EA]/65 mb-1">
                {project.category} · {project.stack.slice(0, 3).join(' · ')}
              </p>
              <h3
                className="font-kanit font-medium uppercase text-white leading-tight"
                style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2rem)' }}
              >
                {project.title}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-center">
            <LiveProjectButton href={project.linkUrl} label="Live Project" />
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="rounded-full border border-white/25 text-white/85 text-xs sm:text-sm uppercase tracking-wider px-5 py-3 hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              Details
            </button>
          </div>
        </div>

        {/* Bottom Row: Two-Column Image Grid (40% / 60%) */}
        <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4">
          {/* Left Column (40%) - 2 stacked images */}
          <div className="md:col-span-4 flex flex-col gap-3 sm:gap-4">
            <div
              className="w-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border border-white/10 bg-[#140B0B]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            >
              <img
                src={project.images.col1Top}
                alt={`${project.title} preview 1`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className="w-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border border-white/10 bg-[#140B0B]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            >
              <img
                src={project.images.col1Bottom}
                alt={`${project.title} preview 2`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column (60%) - 1 tall image */}
          <div className="md:col-span-6">
            <div className="w-full h-[220px] md:h-full min-h-[220px] overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border border-white/10 bg-[#140B0B]">
              <img
                src={project.images.col2Main}
                alt={`${project.title} primary showcase`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="scroll-mt-12 relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn y={30}>
          <h2
            className="hero-heading font-kanit font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-24"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Project
          </h2>
        </FadeIn>

        {/* 3 Sticky-Stacking Project Cards */}
        <div className="relative">
          {STICKY_PROJECTS.map((project, index) => (
            <StickyProjectCard
              key={project.id}
              project={project}
              index={index}
              totalCards={STICKY_PROJECTS.length}
              onOpenProject={onOpenProject}
            />
          ))}
        </div>

        {/* Additional Archive Item (Notes Website) */}
        <FadeIn y={24} className="mt-12">
          <div className="rounded-[32px] border border-white/15 bg-white/[0.02] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-[12px] uppercase tracking-widest text-white/55 mb-1">
                {ADDITIONAL_PROJECT.number} · {ADDITIONAL_PROJECT.category} ·{' '}
                {ADDITIONAL_PROJECT.stack.join(' · ')}
              </p>
              <h3
                className="font-kanit font-medium uppercase text-[22px] sm:text-[26px] text-white"
              >
                {ADDITIONAL_PROJECT.title}
              </h3>
              <p className="text-[14px] sm:text-[15px] text-white/75 mt-1 max-w-2xl">
                {ADDITIONAL_PROJECT.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <LiveProjectButton
                href={ADDITIONAL_PROJECT.linkUrl}
                label={ADDITIONAL_PROJECT.linkLabel}
                className="!px-6 !py-2.5 !text-xs sm:!text-sm"
              />
              <button
                type="button"
                onClick={() => onOpenProject(ADDITIONAL_PROJECT)}
                className="rounded-full border border-white/25 text-white/85 text-xs sm:text-sm uppercase tracking-wider px-5 py-2.5 hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                Details
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
