import { useState } from 'react';
import { BackgroundVideo } from './components/BackgroundVideo';
import { HeroSection, type HeroJumpTarget } from './components/HeroSection';
import { Navbar, type NavSection } from './components/Navbar';
import { PortfolioSections } from './components/PortfolioSections';
import { ProjectModal } from './components/ProjectModal';
import type { ProjectItem } from './data/portfolio';

const SECTION_SELECTOR_MAP: Record<NavSection, string> = {
  About: '#about',
  Skills: '#skills',
  Projects: '#projects',
  Education: '#education',
  'Get in touch': '#contact',
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [highlightedSkill, setHighlightedSkill] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const scrollToSelector = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectSection = (section: NavSection) => {
    setMenuOpen(false);
    scrollToSelector(SECTION_SELECTOR_MAP[section]);
  };

  const handleGoHome = () => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpFromHero = (selector: HeroJumpTarget, skill?: string) => {
    setHighlightedSkill(skill ?? null);
    scrollToSelector(selector);
  };

  return (
    <div id="top" className="relative min-h-screen w-full bg-[#0C0C0C] overflow-x-clip">
      <BackgroundVideo />
      <Navbar
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onSelectSection={handleSelectSection}
        onGoHome={handleGoHome}
      />
      <main>
        <HeroSection onJumpToSection={handleJumpFromHero} />
        <PortfolioSections
          highlightedSkill={highlightedSkill}
          onClearHighlight={() => setHighlightedSkill(null)}
          onOpenProject={(project) => setActiveProject(project)}
        />
      </main>
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
