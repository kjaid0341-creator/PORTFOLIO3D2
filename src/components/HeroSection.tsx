import { useEffect, useState } from 'react';
import { EMAIL_ADDRESS } from '../data/portfolio';
import { useTypewriter } from '../hooks/useTypewriter';

export type HeroJumpTarget = '#projects' | '#about' | '#skills' | '#achievements';

interface HeroSectionProps {
  onJumpToSection: (selector: HeroJumpTarget, highlightSkill?: string) => void;
}

const TYPEWRITER_TEXT =
  "Hi, I'm Safak Ali. I build intelligent digital experiences. Turning ideas into intelligent solutions.";

const PRIMARY_PILLS: Array<{ label: string; target: HeroJumpTarget }> = [
  { label: 'Explore projects', target: '#projects' },
  { label: 'About me', target: '#about' },
  { label: 'Technical skills', target: '#skills' },
  { label: 'Resume & achievements', target: '#achievements' },
];

const STACK_PILLS = ['Python', 'C++', 'React', 'JavaScript', 'Generative AI'];

export function HeroSection({ onJumpToSection }: HeroSectionProps) {
  const { displayed, done } = useTypewriter(TYPEWRITER_TEXT, {
    speed: 38,
    startDelay: 600,
  });
  const [pillsVisible, setPillsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPillsVisible(true);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL_ADDRESS;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      aria-label="Hero"
      className="relative z-[1] min-h-screen flex flex-col justify-end pb-12 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10 pt-24 overflow-hidden"
    >
      <div className="max-w-2xl relative z-10">
        {/* 1. Blurred intro label */}
        <p className="pointer-events-none select-none mb-5 sm:mb-6 text-[clamp(18px,4vw,26px)] leading-[1.3] font-normal text-white blur-[4px]">
          AI/ML Engineer &amp; Full-Stack Developer
          <br />
          B.Tech CSE (AI &amp; ML) · 2nd Year · Delhi NCR, India
        </p>

        {/* 2. Typewriter text */}
        <h1 className="text-white mb-4 sm:mb-5 text-[clamp(20px,4vw,28px)] leading-[1.35] font-normal min-h-[54px]">
          {displayed}
          {!done && (
            <span
              aria-hidden="true"
              className="inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px] animate-cursor-blink"
            />
          )}
        </h1>

        {/* 3. Sub-copy & Action pills */}
        <div
          className={`transition-[opacity,transform] duration-[400ms] ease-out ${
            pillsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          <p className="text-white/80 text-[15px] sm:text-[17px] leading-[1.55] max-w-xl mb-5 sm:mb-6">
            An aspiring AI/ML Engineer passionate about Generative AI, intelligent systems,
            and building modern web applications.
          </p>

          {/* Primary white action pills + outline email copy pill */}
          <div className="flex flex-wrap gap-y-1 mb-3">
            {PRIMARY_PILLS.map((pill) => (
              <button
                key={pill.label}
                type="button"
                onClick={() => onJumpToSection(pill.target)}
                className="inline-flex items-center justify-center bg-white text-black border border-white/20 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
              >
                {pill.label}
              </button>
            ))}

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={
                copied
                  ? `Copied ${EMAIL_ADDRESS} to clipboard`
                  : `Copy ${EMAIL_ADDRESS} to clipboard`
              }
              className="inline-flex items-center justify-center gap-2 sm:gap-3 text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            >
              <span>
                {copied ? 'Copied: ' : 'Reach me: '}
                <span className="underline underline-offset-1">{EMAIL_ADDRESS}</span>
              </span>
              {copied ? (
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    d="M2.25 6.5L4.75 9L9.75 3.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <rect
                    x="3.75"
                    y="3.75"
                    width="6.75"
                    height="6.75"
                    rx="1"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M8.25 3.75V2.5C8.25 1.94772 7.80228 1.5 7.25 1.5H2.5C1.94772 1.5 1.5 1.94772 1.5 2.5V7.25C1.5 7.80228 1.94772 8.25 2.5 8.25H3.75"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Core stack jump pills */}
          <div className="flex flex-wrap items-center gap-y-1">
            {STACK_PILLS.map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => onJumpToSection('#skills', tech)}
                className="inline-flex items-center justify-center text-white/90 bg-black/35 border border-white/25 rounded-full text-[12px] sm:text-[13px] px-3.5 py-[0.22em] mx-[0.2em] mb-[0.35em] whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
              >
                {tech}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
