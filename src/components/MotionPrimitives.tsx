import { useMemo, useRef, type ComponentType, type ReactNode } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type HTMLMotionProps,
  type MotionValue,
} from 'motion/react';

type DynamicElement = 'div' | 'section' | 'article' | 'h2' | 'p' | 'li' | 'span';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: DynamicElement;
  className?: string;
}

const MOTION_ELEMENTS: Record<DynamicElement, ComponentType<HTMLMotionProps<'div'>>> = {
  div: motion.create('div') as ComponentType<HTMLMotionProps<'div'>>,
  section: motion.create('section') as ComponentType<HTMLMotionProps<'div'>>,
  article: motion.create('article') as ComponentType<HTMLMotionProps<'div'>>,
  h2: motion.create('h2') as ComponentType<HTMLMotionProps<'div'>>,
  p: motion.create('p') as ComponentType<HTMLMotionProps<'div'>>,
  li: motion.create('li') as ComponentType<HTMLMotionProps<'div'>>,
  span: motion.create('span') as ComponentType<HTMLMotionProps<'div'>>,
};

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className = '',
}: FadeInProps) {
  const Component = useMemo(() => MOTION_ELEMENTS[as], [as]);

  return (
    <Component
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  );
}

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0 pointer-events-none select-none" aria-hidden="true">
        {char}
      </span>
      <motion.span style={{ opacity }} className="absolute inset-0">
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let runningIndex = 0;

  return (
    <p ref={containerRef} className={className} style={style}>
      {words.map((word, wordIndex) => {
        const wordChars = word.split('');
        const wordStart = runningIndex;
        runningIndex += word.length + 1;

        return (
          <span key={`${word}-${wordIndex}`} className="inline-block whitespace-nowrap">
            {wordChars.map((char, charIndex) => {
              const globalIndex = wordStart + charIndex;
              const start = globalIndex / totalChars;
              const end = (globalIndex + 1) / totalChars;
              return (
                <AnimatedChar
                  key={`${globalIndex}-${char}`}
                  char={char}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
            {wordIndex < words.length - 1 ? '\u00A0' : ''}
          </span>
        );
      })}
    </p>
  );
}

interface ContactButtonProps {
  onClick?: () => void;
  label?: string;
  className?: string;
}

export function ContactButton({
  onClick,
  label = 'Contact Me',
  className = '',
}: ContactButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base text-white font-medium uppercase tracking-widest cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] ${className}`}
      style={{
        background:
          'linear-gradient(123deg, #160404 7%, #6E1111 37%, #A81E1A 72%, #2B0707 100%)',
        boxShadow:
          '0px 4px 12px rgba(168, 30, 26, 0.28), 4px 4px 12px #7A1414 inset',
        outline: '2px solid rgba(255, 255, 255, 0.9)',
        outlineOffset: '-3px',
      }}
    >
      {label}
    </button>
  );
}

interface LiveProjectButtonProps {
  href?: string;
  onClick?: () => void;
  label?: string;
  className?: string;
}

export function LiveProjectButton({
  href,
  onClick,
  label = 'Live Project',
  className = '',
}: LiveProjectButtonProps) {
  const sharedClasses = `inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={sharedClasses}
      >
        {label}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClasses}>
      {label}
    </button>
  );
}
