import React, { useEffect, useState } from 'react';
import { Sun, Moon, ArrowLeft, Lock } from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  darkMode,
  onToggleDarkMode,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isCaseStudy = currentPath.startsWith('/work/');
  const isArticle = currentPath.startsWith('/writing/');
  const isStudio = currentPath === '/studio';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F5F2EB]/92 dark:bg-[#1D1C19]/92 backdrop-blur-md border-b border-[#D8D2C7]/60 dark:border-[#383632]/60 py-3.5 shadow-2xs'
          : 'bg-[#F5F2EB]/70 dark:bg-[#1D1C19]/70 backdrop-blur-xs border-b border-transparent py-5'
      }`}
    >
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 flex items-center justify-between gap-6">
        {/* Zone 1: Clean Typographic Monogram "a." (no circle, no extra text) */}
        <div className="flex items-center gap-3">
          {isCaseStudy || isArticle || isStudio ? (
            <button
              onClick={() => onNavigate('/')}
              className="group flex items-center gap-2 text-[#242421] dark:text-[#F5F2EB] hover:opacity-75 transition-opacity cursor-pointer focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-[#242421]"
              aria-label="Return to Anand portfolio homepage"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span className="font-serif italic text-2xl font-normal tracking-tight">a.</span>
              <span className="sr-only">Anand</span>
              <span className="text-xs font-mono text-[#77766F] dark:text-[#9E9C94] hidden sm:inline ml-1">
                / Index
              </span>
            </button>
          ) : (
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="text-[#242421] dark:text-[#F5F2EB] hover:opacity-75 transition-opacity focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-[#242421]"
              aria-label="Anand - Home"
            >
              <span className="font-serif italic text-2xl sm:text-3xl font-normal tracking-tight inline-block select-none">
                a.
              </span>
              <span className="sr-only">Anand</span>
            </a>
          )}
        </div>

        {/* Zone 2: Clean Navigation Links (no numbers) */}
        <nav
          className="hidden md:flex items-center gap-7 text-xs font-sans font-medium uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94]"
          aria-label="Main navigation"
        >
          <button
            onClick={() => onNavigate('/#about')}
            className={`hover:text-[#242421] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/#about' ? 'text-[#242421] dark:text-[#F5F2EB] font-semibold' : ''
            }`}
          >
            About
          </button>

          <button
            onClick={() => onNavigate('/#thinking')}
            className={`hover:text-[#242421] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/#thinking' ? 'text-[#242421] dark:text-[#F5F2EB] font-semibold' : ''
            }`}
          >
            Thinking
          </button>

          <button
            onClick={() => onNavigate('/#work')}
            className={`hover:text-[#242421] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/#work' || currentPath.startsWith('/work/') ? 'text-[#242421] dark:text-[#F5F2EB] font-semibold' : ''
            }`}
          >
            Work
          </button>

          <button
            onClick={() => onNavigate('/#writing')}
            className={`hover:text-[#242421] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/#writing' || currentPath.startsWith('/writing/') ? 'text-[#242421] dark:text-[#F5F2EB] font-semibold' : ''
            }`}
          >
            Article
          </button>

          <button
            onClick={() => onNavigate('/#credentials')}
            className="hover:text-[#242421] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer whitespace-nowrap"
          >
            Credentials
          </button>

          <button
            onClick={() => onNavigate('/#contact')}
            className="hover:text-[#242421] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer whitespace-nowrap"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Studio Link + Dark Mode Switch */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigate('/studio')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded transition-colors cursor-pointer border ${
              isStudio
                ? 'bg-[#242421] text-[#F5F2EB] border-[#242421] dark:bg-[#F5F2EB] dark:text-[#242421] dark:border-[#F5F2EB]'
                : 'text-[#77766F] dark:text-[#9E9C94] border-[#D8D2C7] dark:border-[#383632] hover:text-[#242421] dark:hover:text-[#F5F2EB]'
            }`}
            title="Private Writing Studio (CMS)"
            aria-label="Private Writing Studio"
          >
            <Lock className="w-3 h-3" />
            <span className="hidden sm:inline">Studio</span>
          </button>

          <button
            onClick={onToggleDarkMode}
            className="p-2 text-[#77766F] dark:text-[#9E9C94] hover:text-[#242421] dark:hover:text-[#F5F2EB] hover:bg-[#D8D2C7]/30 dark:hover:bg-[#383632]/50 rounded transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-[#242421]"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
