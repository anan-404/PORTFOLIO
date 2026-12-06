import React from 'react';
import { Lock } from 'lucide-react';
import { EditorialLettermark } from './EditorialLettermark.tsx';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';
import { usePortal } from './PortalTransition.tsx';

interface FooterProps {
  onNavigate?: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { triggerPortal } = usePortal();
  const { motionEnabled } = useThemeMotion();

  const scrollToTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: motionEnabled ? 'smooth' : 'instant' });
    }
  };

  return (
    <footer className="portfolio-band relative z-10 pt-8 pb-20 sm:pb-8 film-grain border-t border-[var(--border-hairline)]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="micro-label text-[var(--text-muted)] text-center sm:text-left">
          © {new Date().getFullYear()} ANAND GUPTA — CONTENT &amp; SOCIAL MEDIA STRATEGIST.
        </div>

        <div className="portfolio-footer-actions flex items-center gap-6">
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-grid h-11 w-11 place-items-center cursor-pointer transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2"
            aria-label="Back to top of page" title="Back to top"
          >
            <EditorialLettermark className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (onNavigate) {
                triggerPortal('Writing Studio', () => onNavigate('/studio'), 'CMS');
              } else {
                window.location.hash = '#studio';
              }
            }}
            className="grid size-11 place-items-center text-[var(--text-muted)] hover:text-[#C9241B] transition-colors cursor-pointer"
            title="Studio"
            aria-label="Studio Access"
          >
            <Lock className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
};
