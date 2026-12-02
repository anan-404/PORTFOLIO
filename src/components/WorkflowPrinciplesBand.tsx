import React from 'react';

const WORKFLOW_STEPS = [
  {
    index: '01',
    title: 'AUDIT',
    description: 'Pinpoint where tone, identity, and messaging are leaking trust.',
  },
  {
    index: '02',
    title: 'ALIGN',
    description: 'Connect brand guidelines directly to clear content pillars and formats.',
  },
  {
    index: '03',
    title: 'EXECUTE',
    description: 'Deliver strategy, post designs, short-form scripts, and articles together.',
  },
];

const EDITORIAL_PRINCIPLES = [
  {
    index: '01',
    title: 'GOOD IDEAS BEAT LOUD NOISE',
    description:
      'Brands that chase 10-second algorithmic trends usually burn out fast. Good content earns genuine authority by respecting the reader’s intelligence and offering something smart to chew on.',
  },
  {
    index: '02',
    title: 'SIMPLE WORDS, CLEAR THINKING',
    description:
      'Corporate jargon is usually a disguise for having nothing to say. If an idea cannot be explained in plain, punchy English over coffee, it is not ready to publish.',
  },
  {
    index: '03',
    title: 'GIVE PEOPLE A REASON TO CARE',
    description:
      'Every piece of content should have a purpose, a personality, and an honest point of view. If it feels like homework to read, nobody is going to remember it.',
  },
];

export const WorkflowPrinciplesBand: React.FC = () => {
  return (
    <section
      aria-label="Workflow and Editorial Principles"
      className="relative z-10 py-20 md:py-28 bg-[var(--bg-charcoal)] film-grain text-[#FAFAFA] border-b border-white/15"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 space-y-20">
        {/* Part 1: Engagement Workflow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <h2
              className="font-display font-bold text-[#FAFAFA] mb-5"
              style={{
                fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)',
                lineHeight: 0.94,
                letterSpacing: '-0.035em',
              }}
            >
              Audit. Align.{' '}
              <em className="font-serif italic font-normal text-[#C9241B]">
                Execute.
              </em>
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-md">
              Every project follows one clear loop — find what&apos;s broken, align the message, and make content that works.
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-white/15 divide-y divide-white/15">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.index}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
              >
                <div className="md:col-span-2">
                  <span className="micro-label text-[#C9241B]">
                    {item.index}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[#FAFAFA]">
                    {item.title}
                  </h3>
                </div>
                <div className="md:col-span-6">
                  <p className="font-sans text-sm sm:text-base text-[#FAFAFA]/85 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Editorial Principles */}
        <div className="pt-16 border-t border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <h2
              className="font-display font-bold text-[#FAFAFA] mb-5"
              style={{
                fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)',
                lineHeight: 0.94,
                letterSpacing: '-0.035em',
              }}
            >
              How I{' '}
              <em className="font-serif italic font-normal text-[#C9241B]">
                Think
              </em>
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-md">
              Good content is not an accident. It comes from genuine empathy, sharp questions, and a refusal to be boring.
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-white/15 divide-y divide-white/15">
            {EDITORIAL_PRINCIPLES.map((pr) => (
              <div
                key={pr.index}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
              >
                <div className="md:col-span-2">
                  <span className="micro-label text-[#C9241B]">
                    {pr.index}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#FAFAFA] leading-tight">
                    {pr.title}
                  </h3>
                </div>
                <div className="md:col-span-6">
                  <p className="font-sans text-sm sm:text-base text-[#FAFAFA]/85 leading-relaxed">
                    {pr.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
