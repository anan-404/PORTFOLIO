import React from 'react';
import { AboutPhotoCarousel } from './AboutPhotoCarousel.tsx';

const dailyTools = [
  ['Figma', 'figma'],
  ['Adobe', 'adobe'],
  ['Canva', 'canva'],
  ['Notion', 'notion'],
  ['ChatGPT', 'chatgpt'],
  ['Claude', 'claude'],
  ['Perplexity', 'perplexity'],
  ['Grammarly', 'grammarly'],
  ['Antigravity', 'antigravity'],
  ['Lovable', 'lovable'],
  ['Manus AI', 'manus'],
  ['Substack', 'substack'],
] as const;


export const AboutPhilosophy: React.FC = () => {
  return (
    <section
      id="about"
      className="relative z-10 pt-20 md:pt-28 pb-10 bg-transparent scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Asymmetric 12-Column Swiss Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left 5 Columns: Display headline and slowly changing portraits */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
            <h2
              className="font-display-black font-normal text-[var(--text-ink)]"
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
                lineHeight: 0.96,
                letterSpacing: '-0.035em',
              }}
            >
              Content with a purpose, a{' '}
              <span className="text-[#C9241B] pr-1">
                Personality
              </span>
              , and something interesting to say.
            </h2>

            <AboutPhotoCarousel />
          </div>

          {/* Right 7 Columns: Satoshi Bio Copy, Pull Quote & 2-Col Hairline Grid */}
          <div className="lg:col-span-7 space-y-8 lg:pt-2">
            <p className="font-sans text-lg sm:text-xl text-[var(--text-ink)] leading-relaxed">
              I am a Content and Social Media Strategist with a soft spot for good ideas and an obsession with the thinking behind them. I turn research, audience insights, and brand goals into content that has a purpose, a personality, and something interesting to say.
            </p>

            {/* Sharp 2px Crimson Left-Bordered Pull Quote */}
            <blockquote className="pl-6 py-2 border-l-2 border-[#C9241B] font-sans text-xl sm:text-2xl text-[var(--text-ink)] leading-snug">
              &ldquo;I ask questions, overthink the details, and believe the internet has enough content that nobody asked for.&rdquo;
            </blockquote>

            {/* Clean 2-Column Hairline Grid (Zero Rounded Cards) */}
            <div className="pt-6 border-t border-[var(--border-hairline)] grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="sm:pr-6 sm:border-r border-[var(--border-hairline)]">
                <div className="micro-label text-[#C9241B] mb-4">
                  WHAT I DELIVER
                </div>
                <ul className="space-y-2.5 font-sans text-sm sm:text-base text-[var(--text-muted)]">
                  <li className="pb-2 border-b border-[var(--border-hairline)]">
                    Social strategy &amp; brand audits
                  </li>
                  <li className="pb-2 border-b border-[var(--border-hairline)]">
                    High-contrast carousel post design
                  </li>
                  <li className="pb-2 border-b border-[var(--border-hairline)]">
                    Short-form video scripts &amp; reels
                  </li>
                  <li>
                    Long-form essays &amp; thought leadership
                  </li>
                </ul>
              </div>

              <div>
                <div className="micro-label text-[#C9241B] mb-4">
                  HOW WE COLLABORATE
                </div>
                <ul className="space-y-2.5 font-sans text-sm sm:text-base text-[var(--text-muted)]">
                  <li className="pb-2 border-b border-[var(--border-hairline)]">
                    No corporate buzzwords or AI filler
                  </li>
                  <li className="pb-2 border-b border-[var(--border-hairline)]">
                    Fast, honest feedback loops
                  </li>
                  <li className="pb-2 border-b border-[var(--border-hairline)]">
                    Respect for the audience time and intelligence
                  </li>
                  <li>
                    Direct human partnership from day one
                  </li>
                </ul>
              </div>
            </div>

            <section aria-labelledby="about-tools-title" className="border-t border-[var(--border-hairline)] pt-6">
              <h3 id="about-tools-title" className="micro-label mb-5 text-[var(--accent-crimson)]">Tools &amp; daily workflow</h3>
              <ul role="list" className="m-0 grid list-none grid-cols-4 gap-x-4 gap-y-4 p-0 sm:gap-y-5">
                {dailyTools.map(([name, icon]) => (
                  <li key={icon} className="flex min-h-7 items-center text-[var(--text-muted)]">
                    <span
                      role="img"
                      aria-label={name}
                      className="block size-6 shrink-0 bg-current sm:size-7"
                      style={{
                        maskImage: 'url(/assets/about-tools/' + icon + '.svg)',
                        maskPosition: 'center',
                        maskRepeat: 'no-repeat',
                        maskSize: 'contain',
                      }}
                    />
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};
