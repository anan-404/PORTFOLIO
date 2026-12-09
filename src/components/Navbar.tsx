import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { EditorialLettermark } from './EditorialLettermark.tsx';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';
import type { NavOrigin } from './useNavigationInk.ts';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, label: string, origin: NavOrigin, keyboard: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [spinAngle, setSpinAngle] = useState(0);
  const { motionEnabled } = useThemeMotion();

  const handleLogoEnter = () => {
    if (motionEnabled) {
      setSpinAngle((prev) => prev + 360);
    }
  };

  const handleNavClick = (path: string, label: string, event: React.MouseEvent<HTMLElement>) => {
    const keyboard = event.detail === 0;
    const rect = event.currentTarget.getBoundingClientRect();
    const origin = keyboard
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : { x: event.clientX, y: event.clientY };
    setMobileMenuOpen(false);
    onNavigate(path, label, origin, keyboard);
  };

  const navLinks = [
    { label: 'WORK', path: '/#work', active: currentPath.startsWith('/work') },
    { label: 'DESIGN', path: '/#design', active: currentPath === '/#design' },
    { label: 'WRITING', path: '/#writing', active: currentPath.startsWith('/#writing') || currentPath.startsWith('/writing/') },
    { label: 'ABOUT', path: '/#about', active: false },
  ];

  return (
    <header className="sticky top-0 z-40 h-16 bg-[var(--bg-gallery)] transition-colors duration-200">
      <div className="w-full max-w-7xl mx-auto h-full px-6 sm:px-8 md:px-12 flex items-center justify-between gap-6">
        {/* Left: Editorial lettermark */}
        <div className="flex items-center [perspective:600px]">
          <button
            type="button"
            onClick={(event) => handleNavClick('/', 'HOME', event)}
            onMouseEnter={handleLogoEnter}
            data-cursor="expand"
            className="-ml-2 inline-grid h-11 w-11 place-items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
            aria-label="Return home"
          >
            <motion.span
              animate={{ rotateY: motionEnabled ? spinAngle : 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="block select-none"
            >
              <EditorialLettermark className="h-6 w-6" />
            </motion.span>
          </button>
        </div>

        {/* Center: Satoshi Micro-Label Navigation Links with sliding hairline underline */}
        <nav className="hidden md:flex items-center gap-10" aria-label="Primary Navigation">
          {navLinks.map((item) => {
            const isWriting = item.path === '/#writing';
            const Element = isWriting ? 'a' : 'button';
            return (
            <Element
              key={item.label}
              href={isWriting ? '/#writing' : undefined}
              type={isWriting ? undefined : 'button'}
              onClick={(event) => {
                if (isWriting) setMobileMenuOpen(false);
                else handleNavClick(item.path, item.label, event);
              }}
              className={`group relative micro-label py-1 cursor-pointer transition-colors ${
                item.active
                  ? 'text-[#C9241B]'
                  : 'text-[var(--text-ink)] hover:text-[#C9241B]'
              }`}
            >
              <span>{item.label}</span>
              <span
                className={`absolute left-0 right-0 bottom-0 h-[1px] bg-[#C9241B] origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  item.active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
                aria-hidden="true"
              />
            </Element>
            );
          })}
        </nav>

        {/* Right: LET'S TALK Anchor */}
        <div className="flex items-center gap-2 sm:gap-3 md:gap-6">
          <button
            type="button"
            onClick={(event) => handleNavClick('/#contact', "CONTACT", event)}
            className="group relative hidden shrink-0 whitespace-nowrap md:inline-flex min-h-8 items-center font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--text-ink)] hover:text-[#C9241B] transition-colors py-1 cursor-pointer"
          >
            <span>LET&apos;S TALK</span>
            <span
              className="absolute left-0 right-0 bottom-0 h-[1px] bg-[#C9241B] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden grid size-11 place-items-center border border-[var(--border-hairline)] text-[var(--text-ink)] hover:border-[#C9241B] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Sharp 0px Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-[var(--border-hairline)] bg-[var(--bg-gallery)] px-6 py-4 flex flex-col">
          {navLinks.map((item) => {
            const isWriting = item.path === '/#writing';
            const Element = isWriting ? 'a' : 'button';
            return (
            <Element
              key={item.label}
              href={isWriting ? '/#writing' : undefined}
              type={isWriting ? undefined : 'button'}
              onClick={(event) => {
                if (isWriting) setMobileMenuOpen(false);
                else handleNavClick(item.path, item.label, event);
              }}
              className="min-h-11 shrink-0 text-left micro-label py-2 border-b border-[var(--border-hairline)] text-[var(--text-ink)] hover:text-[#C9241B] cursor-pointer"
            >
              {item.label}
            </Element>
            );
          })}
          <button
            type="button"
            onClick={(event) => handleNavClick('/#contact', "CONTACT", event)}
            className="min-h-11 shrink-0 text-left font-sans text-[10px] font-bold uppercase tracking-[0.1em] py-2 text-[#C9241B] cursor-pointer"
          >
            LET&apos;S TALK
          </button>
        </div>
      )}
    </header>
  );
};
