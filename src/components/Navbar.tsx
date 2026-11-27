import { Fragment, useEffect, useState } from 'react';

export type NavSection = 'About' | 'Skills' | 'Projects' | 'Education' | 'Get in touch';

interface NavbarProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onSelectSection: (section: NavSection) => void;
  onGoHome: () => void;
}

const NAV_LINKS: Array<{ label: Exclude<NavSection, 'Get in touch'>; href: string }> = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
];

export function Navbar({
  menuOpen,
  onToggleMenu,
  onSelectSection,
  onGoHome,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-10 w-full px-5 sm:px-8 py-4 sm:py-5 flex flex-row justify-between items-center transition-colors duration-300 ${
          scrolled && !menuOpen
            ? 'bg-black/70 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        {/* Left: Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          className="flex flex-row items-center gap-3 text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
        >
          <span
            className="text-[21px] sm:text-[26px] tracking-tight text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Safak Ali®
          </span>
          <span
            aria-hidden="true"
            className="text-[25px] sm:text-[30px] text-white select-none tracking-[-0.02em]"
          >
            ✳︎
          </span>
        </a>

        {/* Center: Desktop nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex flex-row items-center text-[23px] text-white"
        >
          {NAV_LINKS.map((item, idx) => (
            <Fragment key={item.label}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectSection(item.label);
                }}
                className="hover:opacity-60 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
              >
                {item.label}
              </a>
              {idx < NAV_LINKS.length - 1 && (
                <span aria-hidden="true" className="select-none">
                  ,&nbsp;
                </span>
              )}
            </Fragment>
          ))}
        </nav>

        {/* Right: Desktop CTA */}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            onSelectSection('Get in touch');
          }}
          className="hidden md:inline-block text-[23px] text-white underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
        >
          Get in touch
        </a>

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={onToggleMenu}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] min-w-[44px] min-h-[44px] -mr-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-[7px]' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
            }`}
          />
        </button>
      </header>

      {/* Mobile overlay */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[9] bg-black/95 backdrop-blur-sm md:hidden flex flex-col justify-center items-start px-8 gap-8 transition-opacity duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col items-start gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                onSelectSection(item.label);
              }}
              className="text-[32px] font-medium text-white hover:opacity-60 transition-opacity"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => {
              e.preventDefault();
              onSelectSection('Get in touch');
            }}
            className="text-[32px] font-medium text-white underline underline-offset-4 hover:opacity-60 transition-opacity"
          >
            Get in touch
          </a>
        </nav>
      </div>
    </>
  );
}
