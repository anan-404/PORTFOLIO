import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [spinAngle, setSpinAngle] = useState(0);
  const { theme, motionEnabled } = useThemeMotion();

  const handleLogoEnter = () => {
    if (motionEnabled) {
      setSpinAngle((prev) => prev + 360);
    }
  };

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const navLinks = [
    { label: 'WORK', path: '/#work', active: currentPath.startsWith('/work') },
    { label: 'DESIGN', path: '/#design', active: currentPath === '/#design' },
    { label: 'WRITING', path: '/#writing', active: currentPath.startsWith('/writing') },
    { label: 'ABOUT', path: '/#about', active: false },
  ];

  const isStudio = theme === 'studio';

  return (
    <header className="sticky top-0 z-40 h-16 bg-[var(--bg-gallery)]/95 backdrop-blur-sm border-b border-[var(--border-hairline)] transition-colors duration-200">
      <div className="w-full max-w-7xl mx-auto h-full px-6 sm:px-8 md:px-12 flex items-center justify-between gap-6">
        {/* Left: Engraved Metallic "A" Mark with 360deg hover spin */}
        <div className="flex items-center [perspective:600px]">
          <button
            type="button"
            onClick={() => handleNavClick('/')}
            onMouseEnter={handleLogoEnter}
            data-cursor="expand"
            className="flex items-center cursor-pointer focus-visible:outline-hidden group"
            aria-label="Anand Gupta — Return Home"
          >
            <motion.img
              src="/logo-a.png"
              alt="Anand Gupta Monogram"
              animate={{ rotateY: motionEnabled ? spinAngle : 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{
                filter: isStudio
                  ? 'brightness(1.3) contrast(1.08) drop-shadow(0 0 8px rgba(250, 250, 250, 0.25))'
                  : 'contrast(1.05) drop-shadow(0 1px 4px rgba(17, 17, 17, 0.18))',
              }}
              className="h-10 w-auto object-contain will-change-transform select-none"
              draggable={false}
            />
          </button>
        </div>

        {/* Center: Satoshi Micro-Label Navigation Links with sliding hairline underline */}
        <nav className="hidden md:flex items-center gap-10" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.path)}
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
            </button>
          ))}
        </nav>

        {/* Right: LET'S TALK Anchor */}
        <div className="hidden md:flex items-center gap-6">
          <button
            type="button"
            onClick={() => handleNavClick('/#contact')}
            className="group relative font-sans text-xs font-bold uppercase tracking-[0.1em] text-[var(--text-ink)] hover:text-[#C9241B] transition-colors py-1 cursor-pointer"
          >
            <span>LET&apos;S TALK</span>
            <span
              className="absolute left-0 right-0 bottom-0 h-[1px] bg-[#C9241B] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 border border-[var(--border-hairline)] text-[var(--text-ink)] hover:border-[#C9241B] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Sharp 0px Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[var(--border-hairline)] bg-[var(--bg-gallery)] px-6 py-6 flex flex-col gap-4">
          {navLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.path)}
              className="text-left micro-label py-2 border-b border-[var(--border-hairline)] text-[var(--text-ink)] hover:text-[#C9241B] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick('/#contact')}
            className="text-left micro-label font-bold py-2 text-[#C9241B] cursor-pointer"
          >
            LET&apos;S TALK →
          </button>
        </div>
      )}
    </header>
  );
};
