import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

// Pair-specific optical adjustments on top of the wordmark's display tracking.
const wordmarkLetters = [
  { letter: 'A', kern: '0' },
  { letter: 'N', kern: '-.016em' },
  { letter: 'A', kern: '-.018em' },
  { letter: 'N', kern: '-.015em' },
  { letter: 'D', kern: '-.030em' },
];

interface HeroProps {
  onExploreWork: () => void;
  onExploreWriting?: () => void;
  onContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onContact }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { motionEnabled } = useThemeMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const wordmarkScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative z-10 lg:min-h-[calc(100svh-4rem)] flex flex-col justify-between pt-5 pb-0 border-b border-[var(--border-hairline)] bg-transparent overflow-x-clip"
    >
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 flex-1 flex flex-col justify-between">

        {/* Center Asymmetric 12-Column Grid — Tight Above-the-Fold Composition */}
        <div className="portfolio-hero-copy my-auto py-6 sm:py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-end">
          {/* Left (7 cols): Controlled mixed-case display headline */}
          <div className="lg:col-span-7">
            <h1
              className="font-display-black font-normal text-[var(--text-ink)] select-none text-[clamp(1.95rem,7vw,2.85rem)] lg:text-[clamp(2.6rem,4.7vw,4.6rem)]"
              style={{
                lineHeight: 0.98,
                letterSpacing: '-0.048em',
                fontKerning: 'normal',
              }}
            >
              Social strategy built for your{' '}
              <span className="text-[var(--accent-crimson)] pr-1">
                Brand Goals
              </span>{' '}
              and Lasting Trust.
            </h1>
          </div>

          {/* Right (5 cols): Positioned Cleanly Alongside Headline (Zero Top-Right Void) */}
          <div className="lg:col-span-5 flex flex-col items-start gap-3 sm:gap-6 lg:pb-1">
            <p className="font-sans text-[16px] sm:text-[19px] lg:text-[21px] leading-[1.35] tracking-[-0.012em] font-normal text-[var(--text-ink)]">
              I audit where your brand stands, align your guidelines with your content pillars, and build an organic presence that earns genuine retention and community.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 lg:gap-8">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex min-h-11 items-center font-sans text-[12px] font-bold uppercase tracking-[0.095em] text-[var(--text-ink)] hover:text-[var(--accent-crimson)] transition-colors cursor-pointer"
              >
                SEE THE WORK ↓
              </button>

              <button
                type="button"
                onClick={onContact}
                className="inline-flex min-h-11 items-center font-sans text-[12px] font-semibold uppercase tracking-[0.095em] text-[var(--text-muted)] hover:text-[var(--accent-crimson)] hover:underline underline-offset-4 transition-colors cursor-pointer"
              >
                LET&apos;S CONNECT →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Edge-to-Edge Monumental Wordmark + Role Baseline */}
      <div className="w-full overflow-hidden pt-2 sm:pt-3">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 flex flex-col md:flex-row md:items-end md:justify-between gap-3 md:gap-6">
          <motion.div
            style={
              motionEnabled
                ? { y: wordmarkY, scale: wordmarkScale, transformOrigin: 'bottom left' }
                : undefined
            }
            className="font-display-black font-normal uppercase text-[var(--text-ink)] select-none md:will-change-transform hero-wordmark-parallax"
          >
            <div className="hero-wordmark whitespace-nowrap text-[clamp(3rem,21vw,9rem)] leading-[1] md:text-[clamp(4.2rem,15.5vw,13.5rem)] md:leading-[.82]"
              style={{

                letterSpacing: '-0.05em',
              }}
            >
              <span className="sr-only">ANAND</span>
              <span aria-hidden="true" className="inline-flex">
                {wordmarkLetters.map(({ letter, kern }, index) => (
                  <span key={index} style={{ marginInlineStart: kern }}>{letter}</span>
                ))}
              </span>
            </div>
          </motion.div>

          <div className="font-display font-bold uppercase text-base leading-tight sm:text-lg md:text-xl tracking-[-0.027em] text-[var(--text-ink)] pb-8 md:pb-5 lg:pr-24 md:text-right min-w-0">
            CONTENT &amp; SOCIAL MEDIA STRATEGIST
          </div>
        </div>
      </div>
    </section>
  );
};
