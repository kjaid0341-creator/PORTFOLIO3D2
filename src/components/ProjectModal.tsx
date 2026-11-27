import { useEffect } from 'react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-20 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl bg-[#0A0A0A] text-white rounded-t-2xl sm:rounded-2xl border border-white/15 p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-[13px] text-white/60 mb-1">{project.category}</p>
            <h3
              id="project-modal-title"
              className="text-[26px] sm:text-[32px] leading-tight tracking-tight text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="min-w-[40px] min-h-[40px] -mr-2 -mt-2 inline-flex items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3 3L13 13M13 3L3 13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-[1.6] text-white/85 mb-6">
          {project.description}
        </p>

        <div className="border-t border-white/15 pt-5 mb-6">
          <h4 className="text-[13px] text-white/60 mb-3">Architecture &amp; Highlights</h4>
          <ul className="space-y-2.5 text-[14px] sm:text-[15px] text-white/85">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-white/45 mt-[2px]">
                  ·
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-white/15 pt-5 mb-6">
          <h4 className="text-[13px] text-white/60 mb-2">Technologies</h4>
          <p className="text-[14px] text-white/90">{project.stack.join(' · ')}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-white text-black text-[14px] px-5 py-2.5 hover:bg-black hover:text-white border border-white transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {project.linkLabel}
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full border border-white/25 text-white text-[14px] px-5 py-2.5 hover:bg-white/10 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
