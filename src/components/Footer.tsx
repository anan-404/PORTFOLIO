import React from 'react';
import { ArrowUp, Lock } from 'lucide-react';
import { usePortal } from './PortalTransition.tsx';

interface FooterProps {
  onNavigate?: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { triggerPortal } = usePortal();

  const scrollToTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative z-10 py-8 bg-[var(--bg-charcoal)] film-grain border-t border-white/15 text-[#A1A1AA]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="micro-label text-[#A1A1AA] text-center sm:text-left">
          © {new Date().getFullYear()} ANAND GUPTA — CONTENT &amp; SOCIAL MEDIA STRATEGIST.
        </div>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 micro-label text-[#FAFAFA] hover:text-[#C9241B] transition-colors cursor-pointer"
            aria-label="Back to top of page"
          >
            <span>TOP OF PAGE</span>
            <ArrowUp className="w-3.5 h-3.5" />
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
            className="text-white/25 hover:text-[#C9241B] transition-colors p-1 cursor-pointer"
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
