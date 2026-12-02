import React from 'react';

export const AboutPhilosophy: React.FC = () => {
  return (
    <section
      id="about"
      className="relative z-10 pt-20 md:pt-28 pb-10 bg-transparent scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Asymmetric 12-Column Swiss Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left 5 Columns: Bricolage + Newsreader Display Headline & Straight 0px Portrait */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
            <h2
              className="font-display font-bold text-[var(--text-ink)]"
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
                lineHeight: 0.96,
                letterSpacing: '-0.035em',
              }}
            >
              Content with a purpose, a{' '}
              <em className="font-serif italic font-normal text-[#C9241B] pr-1">
                Personality
              </em>
              , and something interesting to say.
            </h2>

            <div className="w-full max-w-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
              <img
                src="/assets/anand_about_mountain.jpg"
                alt="Anand Gupta — Content and Social Media Strategist"
                className="w-full h-auto object-cover block"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right 7 Columns: DM Sans Bio Copy, Newsreader Pull Quote & 2-Col Hairline Grid */}
          <div className="lg:col-span-7 space-y-8 lg:pt-2">
            <p className="font-sans text-lg sm:text-xl text-[var(--text-ink)] leading-relaxed">
              I am a Content and Social Media Strategist with a soft spot for good ideas and an obsession with the thinking behind them. I turn research, audience insights, and brand goals into content that has a purpose, a personality, and something interesting to say.
            </p>

            {/* Sharp 2px Crimson Left-Bordered Pull Quote in Newsreader */}
            <blockquote className="pl-6 py-2 border-l-2 border-[#C9241B] font-serif italic text-xl sm:text-2xl text-[var(--text-ink)] leading-snug">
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
          </div>
        </div>
      </div>
    </section>
  );
};
