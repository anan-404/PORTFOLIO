import React from 'react';
import { ArrowUp } from 'lucide-react';
import { SocialLinkGroup } from './SocialIcons.tsx';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-16 bg-[#F5F2EB] dark:bg-[#1D1C19] border-t border-[#D8D2C7] dark:border-[#383632] text-xs font-sans text-[#77766F] dark:text-[#9E9C94]">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Monogram + Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <span className="font-serif italic text-2xl font-normal text-[#242421] dark:text-[#F5F2EB] select-none">
            a.
          </span>
          <span className="hidden sm:inline text-[#D8D2C7] dark:text-[#383632]" aria-hidden="true">·</span>
          <span>© {new Date().getFullYear()} Anand. All rights reserved.</span>
        </div>

        {/* Center: Social Links in Footer */}
        <div className="flex items-center gap-4">
          <SocialLinkGroup />
        </div>

        {/* Right: Back to top */}
        <div className="flex items-center gap-6">
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#242421] dark:text-[#F5F2EB] hover:opacity-75 transition-opacity cursor-pointer font-spartan font-bold uppercase tracking-wider"
            aria-label="Back to top of page"
          >
            <span>Top of Page</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
