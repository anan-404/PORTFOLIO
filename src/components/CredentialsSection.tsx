import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { CURATED_CREDENTIALS } from '../data/credentials.ts';
import { CredentialMiniLogo } from './CredentialLogos.tsx';

export const CredentialsSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Duplicate list to achieve continuous seamless loop
  const displayItems = [...CURATED_CREDENTIALS, ...CURATED_CREDENTIALS];

  return (
    <section id="credentials" className="py-12 md:py-18 border-b border-[#D8D2C7] dark:border-[#383632] scroll-mt-20 overflow-hidden">
      {/* Section Header in League Spartan Bold & Blocky */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 mb-5"
      >
        <h2 className="font-spartan text-3xl sm:text-4xl md:text-5xl font-black text-[#242421] dark:text-[#F5F2EB] tracking-tight uppercase">
          CONTINUED LEARNING & SKILLING
        </h2>
      </motion.div>

      {/* Full-width Scrolling Ribbon matching Screenshot Aesthetic */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="w-full bg-[#F0D577] dark:bg-[#2A261D] border-y border-[#242421] dark:border-[#F5F2EB]/30 pt-5 pb-6 relative shadow-xs"
      >
        {/* Ribbon internal section label in League Spartan */}
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 mb-3.5">
          <div className="text-xs font-spartan font-black tracking-widest text-[#242421] dark:text-[#F0D577] uppercase select-none">
            CREDENTIALS / CERTIFICATES
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="overflow-x-auto no-scrollbar scroll-smooth flex"
        >
          <div className="flex items-center animate-marquee-ltr hover:[animation-play-state:paused]">
            {displayItems.map((item, index) => (
              <div key={`${item.id}-${index}`} className="flex items-center shrink-0">
                {/* Non-clickable Credential Item in League Spartan & DM Sans */}
                <div className="flex items-center gap-3.5 text-left py-1.5 px-3 select-none">
                  {/* Boxed Rectangle Mini Logo matching user's design */}
                  <div className="h-9 min-w-11 px-2.5 border border-[#242421] dark:border-[#F5F2EB]/70 bg-transparent flex items-center justify-center shrink-0 rounded-xs">
                    <CredentialMiniLogo type={item.logoType} className="w-5 h-5" />
                  </div>

                  {/* Title & Provider */}
                  <div className="flex flex-col justify-center min-w-[210px] sm:min-w-[240px]">
                    <span className="font-spartan font-bold text-xs sm:text-sm tracking-tight text-[#242421] dark:text-[#F5F2EB] uppercase leading-tight whitespace-nowrap">
                      {item.title}
                    </span>
                    <span className="font-sans text-[11px] text-[#242421]/75 dark:text-[#9E9C94] mt-0.5 whitespace-nowrap truncate font-medium">
                      {item.provider}
                    </span>
                  </div>
                </div>

                {/* Vertical Separator Divider Line */}
                <div
                  className="h-8 w-[1px] bg-[#242421]/30 dark:bg-[#F5F2EB]/30 mx-5 sm:mx-7 shrink-0"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
