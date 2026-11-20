import React, { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SocialLinkGroup } from './SocialIcons.tsx';

interface HeroProps {
  onExploreWork: () => void;
  onExploreWriting: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Smooth parallax & fade transition as user scrolls past the Hero
  const y = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="pt-28 sm:pt-32 md:pt-36 pb-12 md:pb-16 overflow-hidden"
    >
      <motion.div
        style={{ y, opacity }}
        className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20"
      >
        <div>
          {/* Greeting in DM Sans */}
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-sm sm:text-base font-normal text-[#77766F] dark:text-[#9E9C94] mb-2 block tracking-wide"
          >
            Hello, I am
          </motion.span>

          {/* Main Display Heading: Anand in League Spartan Bold & Blocky */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-spartan font-black text-7xl sm:text-8xl md:text-9xl lg:text-[9.5rem] xl:text-[11rem] tracking-tight text-[#242421] dark:text-[#F5F2EB] leading-[0.88] mb-5 select-none uppercase"
          >
            Anand
          </motion.h1>

          {/* Professional Descriptor in League Spartan */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs sm:text-sm md:text-base font-spartan tracking-widest text-[#242421] dark:text-[#F5F2EB] font-bold uppercase mb-6"
          >
            CONTENT STRATEGIST · WRITER
          </motion.div>

          {/* Core Introduction in DM Sans */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-lg sm:text-xl md:text-2xl text-[#242421]/90 dark:text-[#F5F2EB]/90 leading-relaxed font-light mb-8 max-w-4xl text-balance"
          >
            Content strategist who overthinks the small details so your audience doesn&apos;t have to. 
            Turning research, audience insights, and messy brand goals into sharp, readable stories with purpose, personality, and zero corporate fluff.
          </motion.p>

          {/* Actions & Social Media Integration (all border lines removed per request) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-6 sm:gap-8 pt-2"
          >
            <button
              onClick={onExploreWork}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-spartan font-bold uppercase tracking-wider bg-[#242421] hover:bg-[#242421]/85 text-[#F5F2EB] dark:bg-[#F5F2EB] dark:hover:bg-[#F5F2EB]/85 dark:text-[#242421] rounded-xs transition-colors cursor-pointer shadow-xs"
            >
              <span>Selected Work</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>

            {/* Social Icons in Hero */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-spartan font-bold text-[#77766F] dark:text-[#9E9C94] uppercase tracking-wider">
                Connect:
              </span>
              <SocialLinkGroup />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
