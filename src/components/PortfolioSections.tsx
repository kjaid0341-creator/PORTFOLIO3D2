import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Award, Check, Copy, GraduationCap } from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION_ITEMS,
  EMAIL_ADDRESS,
  SOCIAL_LINKS,
  type ProjectItem,
} from '../data/portfolio';
import { useIntersection } from '../hooks/useIntersection';
import { sendContactEmail } from '../lib/emailjs';
import { AboutSection } from './AboutSection';
import { MarqueeSection } from './MarqueeSection';
import { FadeIn } from './MotionPrimitives';
import { ProjectsSection } from './ProjectsSection';
import { ServicesSection } from './ServicesSection';

interface PortfolioSectionsProps {
  highlightedSkill: string | null;
  onClearHighlight: () => void;
  onOpenProject: (project: ProjectItem) => void;
}

export function PortfolioSections({
  highlightedSkill,
  onClearHighlight,
  onOpenProject,
}: PortfolioSectionsProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const educationIntersection = useIntersection<HTMLElement>();
  const achievementsIntersection = useIntersection<HTMLElement>();
  const contactIntersection = useIntersection<HTMLElement>();
  const footerIntersection = useIntersection<HTMLElement>();

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL_ADDRESS;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    }
  };

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSending) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setFormError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!trimmedMessage) {
      setFormError('Please enter a short message.');
      return;
    }

    setFormError('');
    setIsSending(true);

    try {
      await sendContactEmail({
        name: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
      });
      setFormSubmitted(true);
    } catch (err) {
      const errorText =
        err && typeof err === 'object' && 'text' in err && typeof err.text === 'string'
          ? err.text
          : null;
      setFormError(
        errorText
          ? `Failed to send (${errorText}). You can email ${EMAIL_ADDRESS} directly.`
          : `Failed to send your message. Please try again or email ${EMAIL_ADDRESS} directly.`
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="relative z-[1]">
      {/* 1. MARQUEE SECTION */}
      <MarqueeSection />

      {/* 2. ABOUT SECTION */}
      <AboutSection onContactClick={scrollToContact} />

      {/* 3. SERVICES / SKILLS & EXPERIENCE SECTION */}
      <ServicesSection
        highlightedSkill={highlightedSkill}
        onClearHighlight={onClearHighlight}
      />

      {/* 4. STICKY-STACKING PROJECTS SECTION */}
      <ProjectsSection onOpenProject={onOpenProject} />

      {/* 5. EDUCATION & ACHIEVEMENTS */}
      <div className="relative z-10 bg-[#0C0C0C] border-t border-white/10">
        <section
          id="education"
          ref={educationIntersection.ref}
          className={`scroll-mt-20 max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-20 sm:py-28 border-b border-white/15 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            educationIntersection.isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <FadeIn y={24}>
            <div className="flex items-center gap-3 text-[13px] uppercase tracking-widest text-white/55 mb-3">
              <GraduationCap className="w-4 h-4 text-[#D9B8B4]" />
              <span>Academic Background</span>
            </div>
            <h2
              className="hero-heading font-kanit font-black uppercase leading-none tracking-tight mb-12"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 96px)' }}
            >
              Education
            </h2>
          </FadeIn>

          <div className="divide-y divide-white/15 border-y border-white/15">
            {EDUCATION_ITEMS.map((edu, idx) => (
              <FadeIn key={edu.institution} delay={idx * 0.1} y={24}>
                <div className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10">
                  <div className="lg:col-span-5">
                    <p className="text-[13px] uppercase tracking-wider text-white/50 mb-1.5">
                      {edu.period}
                    </p>
                    <h3
                      className="font-kanit font-medium text-[22px] sm:text-[26px] leading-snug tracking-tight text-white"
                    >
                      {edu.institution}
                    </h3>
                  </div>
                  <div className="lg:col-span-7 space-y-2 text-[15px] sm:text-[16px] leading-[1.6] text-white/80">
                    {edu.details.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section
          id="achievements"
          ref={achievementsIntersection.ref}
          className={`scroll-mt-20 max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-20 sm:py-28 border-b border-white/15 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            achievementsIntersection.isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <FadeIn y={24}>
            <div className="flex items-center gap-3 text-[13px] uppercase tracking-widest text-white/55 mb-3">
              <Award className="w-4 h-4 text-[#D9B8B4]" />
              <span>Milestones &amp; Recognition</span>
            </div>
            <h2
              className="hero-heading font-kanit font-black uppercase leading-none tracking-tight mb-12"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 96px)' }}
            >
              Achievements
            </h2>
          </FadeIn>

          <ol className="divide-y divide-white/15 border-y border-white/15">
            {ACHIEVEMENTS.map((item, idx) => (
              <FadeIn key={item} delay={idx * 0.08} y={20}>
                <li className="py-5 flex items-baseline gap-6 text-[16px] sm:text-[18px] leading-[1.55] text-white/85">
                  <span className="font-kanit font-bold text-[18px] text-[#D9B8B4] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              </FadeIn>
            ))}
          </ol>
        </section>

        {/* 6. CONTACT & SOCIAL LINKS */}
        <section
          id="contact"
          ref={contactIntersection.ref}
          className={`scroll-mt-20 max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-20 sm:py-28 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            contactIntersection.isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left: Direct contact + EmailJS form */}
            <div className="lg:col-span-6">
              <p className="text-[13px] uppercase tracking-widest text-white/55 mb-3">
                Get in Touch
              </p>
              <h2
                className="hero-heading font-kanit font-black uppercase leading-none tracking-tight mb-5"
                style={{ fontSize: 'clamp(2.25rem, 6vw, 64px)' }}
              >
                Contact
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-[1.6] text-white/75 mb-6">
                Open to AI/ML internships, Generative AI engineering roles, and
                full-stack collaborations in Delhi NCR or remote.
              </p>

              <div className="mb-8">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-3 rounded-full border border-white text-white text-[14px] px-5 py-2.5 hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {copiedEmail ? 'Copied: ' : 'Email: '}
                    <span className="underline underline-offset-2">{EMAIL_ADDRESS}</span>
                  </span>
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {formSubmitted ? (
                <div className="p-6 rounded-2xl border border-white/25 bg-white/[0.04]">
                  <p className="font-kanit text-[20px] text-white mb-1">
                    Message sent — thank you, {name}.
                  </p>
                  <p className="text-[14px] text-white/70 mb-4">
                    Your message has been delivered to {EMAIL_ADDRESS}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="text-[13px] text-white underline underline-offset-4 hover:opacity-70 cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-[13px] text-white/60 mb-1.5">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-white/[0.03] border border-white/20 px-4 py-3 text-[15px] text-white placeholder:text-white/35 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-[13px] text-white/60 mb-1.5">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-white/[0.03] border border-white/20 px-4 py-3 text-[15px] text-white placeholder:text-white/35 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-[13px] text-white/60 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full rounded-xl bg-white/[0.03] border border-white/20 px-4 py-3 text-[15px] text-white placeholder:text-white/35 focus:outline-none focus:border-white transition-colors resize-none"
                    />
                  </div>
                  {formError && (
                    <p role="alert" className="text-[13px] text-red-400">
                      {formError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={isSending}
                    className="rounded-full px-8 py-3 text-xs sm:text-sm text-white font-medium uppercase tracking-widest cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                    style={{
                      background:
                        'linear-gradient(123deg, #160404 7%, #6E1111 37%, #A81E1A 72%, #2B0707 100%)',
                      boxShadow:
                        '0px 4px 12px rgba(168, 30, 26, 0.28), 4px 4px 12px #7A1414 inset',
                      outline: '2px solid rgba(255, 255, 255, 0.9)',
                      outlineOffset: '-3px',
                    }}
                  >
                    {isSending ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Social & Coding Profiles */}
            <div className="lg:col-span-6 lg:pt-14">
              <h3 className="text-[14px] uppercase tracking-wider text-white/60 mb-4">
                Social &amp; Coding Profiles
              </h3>
              <div className="divide-y divide-white/15 border-y border-white/15">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.platform}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 flex items-center justify-between gap-4 group hover:opacity-75 transition-opacity"
                  >
                    <div>
                      <div className="text-[16px] text-white">{item.platform}</div>
                      <div className="text-[14px] text-white/55">{item.handle}</div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[14px] text-white underline underline-offset-4 shrink-0">
                      {item.actionLabel}
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </a>
                ))}

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left hover:opacity-75 transition-opacity cursor-pointer"
                >
                  <div>
                    <div className="text-[16px] text-white">Email</div>
                    <div className="text-[14px] text-white/55">{EMAIL_ADDRESS}</div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[14px] text-white underline underline-offset-4 shrink-0">
                    {copiedEmail ? 'Copied' : 'Copy'}
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FOOTER */}
        <footer
          ref={footerIntersection.ref}
          className={`border-t border-white/15 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            footerIntersection.isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[14px] text-white/65">
            <div>
              <p className="text-white">Designed &amp; Developed by Safak Ali</p>
              <p className="text-white/55 mt-0.5">
                Building the future, one line of code at a time.
              </p>
            </div>
            <p className="text-white/55">© 2026 Safak Ali. All Rights Reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
