import React, { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EditorialLettermark } from './EditorialLettermark.tsx';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';
import { WRITING_SECTIONS } from '../data/writingSections.ts';
import type { NavOrigin } from './useNavigationInk.ts';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, label: string, origin: NavOrigin, keyboard: boolean) => void;
}

type NavClick = (path: string, label: string, event: React.MouseEvent<HTMLElement>) => void;

function WritingDisclosure({ active, currentPath, mobile = false, onSelect }: {
  active: boolean;
  currentPath: string;
  mobile?: boolean;
  onSelect: NavClick;
}) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const { motionEnabled } = useThemeMotion();
  const reducedMotion = useReducedMotion();
  const animate = motionEnabled && !reducedMotion;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !wrapper.current?.contains(event.target)) setOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  return (
    <div
      ref={wrapper}
      className="relative"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        event.stopPropagation();
        setOpen(false);
        trigger.current?.focus();
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={`group relative inline-flex items-center gap-1.5 micro-label cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9241B] ${
          mobile ? 'min-h-11 w-full justify-between border-b border-[var(--border-hairline)] py-2' : 'py-1'
        } ${open || active ? 'text-[#C9241B]' : 'text-[var(--text-ink)] hover:text-[#C9241B]'}`}
      >
        <span>Writing</span>
        <ChevronDown aria-hidden="true" className={`size-3 ${animate ? 'transition-transform duration-200' : ''} ${open ? 'rotate-180' : ''}`} />
        {!mobile && (
          <span
            aria-hidden="true"
            className={`absolute inset-x-0 bottom-0 h-px origin-left bg-[#C9241B] ${animate ? 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]' : ''} ${open || active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
          />
        )}
      </button>

      <div id={panelId} hidden={!open}>
        {open && (
          <motion.ul
            initial={animate ? { opacity: 0, y: -6 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: animate ? 0.24 : 0, ease: [0.16, 1, 0.3, 1] }}
            className={`m-0 list-none divide-y divide-[var(--border-hairline)] bg-[var(--bg-gallery)] p-0 ${
              mobile ? 'mb-2 border-l border-[var(--border-hairline)] pl-3' : 'absolute left-0 top-full z-50 mt-3 w-40 border border-[var(--border-hairline)] border-t-[#C9241B] shadow-lg'
            }`}
          >
            {WRITING_SECTIONS.map(({ id, label }) => {
              const path = `/#${id}`;
              return (
                <li key={id}>
                  <a
                    href={path}
                    aria-current={currentPath === path ? 'page' : undefined}
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      trigger.current?.focus({ preventScroll: true });
                      setOpen(false);
                      onSelect(path, label.toUpperCase(), event);
                    }}
                    className="flex min-h-11 items-center micro-label px-4 text-[var(--text-ink)] transition-colors hover:text-[#C9241B] aria-[current=page]:text-[#C9241B] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#C9241B]"
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </motion.ul>
        )}
      </div>
    </div>
  );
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
            if (item.path === '/#writing') {
              return <WritingDisclosure key={item.label} active={item.active} currentPath={currentPath} onSelect={handleNavClick} />;
            }
            return (
            <button
              key={item.label}
              type="button"
              onClick={(event) => handleNavClick(item.path, item.label, event)}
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
            if (item.path === '/#writing') {
              return <WritingDisclosure key={item.label} active={item.active} currentPath={currentPath} onSelect={handleNavClick} mobile />;
            }
            return (
            <button
              key={item.label}
              type="button"
              onClick={(event) => handleNavClick(item.path, item.label, event)}
              className="min-h-11 shrink-0 text-left micro-label py-2 border-b border-[var(--border-hairline)] text-[var(--text-ink)] hover:text-[#C9241B] cursor-pointer"
            >
              {item.label}
            </button>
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
