import { ABOUT_DETAILS, ABOUT_SCROLL_TEXT, DECORATIVE_3D_ASSETS } from '../data/portfolio';
import { AnimatedText, ContactButton, FadeIn } from './MotionPrimitives';

interface AboutSectionProps {
  onContactClick: () => void;
}

export function AboutSection({ onContactClick }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-16 relative z-[1] min-h-screen bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Subtle warm crimson ambient glow matching landing page lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(168, 30, 26, 0.22) 0%, rgba(12, 12, 12, 0) 65%)',
        }}
      />

      {/* Four decorative 3D images in corners */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]"
      >
        <img
          src={DECORATIVE_3D_ASSETS.topLeft}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain drop-shadow-[0_18px_36px_rgba(168,30,26,0.22)]"
        />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]"
      >
        <img
          src={DECORATIVE_3D_ASSETS.bottomLeft}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain drop-shadow-[0_18px_36px_rgba(168,30,26,0.22)]"
        />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]"
      >
        <img
          src={DECORATIVE_3D_ASSETS.topRight}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain drop-shadow-[0_18px_36px_rgba(168,30,26,0.22)]"
        />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]"
      >
        <img
          src={DECORATIVE_3D_ASSETS.bottomRight}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain drop-shadow-[0_18px_36px_rgba(168,30,26,0.22)]"
        />
      </FadeIn>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center text-center gap-16 sm:gap-20 md:gap-24 max-w-5xl mx-auto">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40} as="div">
            <h2
              className="hero-heading font-kanit font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_SCROLL_TEXT}
            className="text-[#F2ECEB] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] sm:text-[14px] text-white/60 max-w-2xl">
            {ABOUT_DETAILS.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center gap-2">
                <span>
                  <span className="text-white/40">{item.label}: </span>
                  <span className="text-white/85">{item.value}</span>
                </span>
                {idx < ABOUT_DETAILS.length - 1 && (
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        <ContactButton onClick={onContactClick} />
      </div>
    </section>
  );
}
