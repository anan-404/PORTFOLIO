import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Share2, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectEntry } from '../data/projects.ts';
import { usePortal } from './PortalTransition.tsx';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

interface ShreeCaseStudyViewProps {
  project: ProjectEntry;
  allProjects: ProjectEntry[];
  onBackToWork: () => void;
  onSelectProject: (project: ProjectEntry) => void;
}

const BASELINE_DIAGNOSIS = [
  {
    metric: '1.4M',
    title: '90-Day Views',
    detail: 'Across 18 Reels (~77.8K avg per Reel), proving strong organic top-of-funnel velocity.',
  },
  {
    metric: '940K',
    title: 'Accounts Reached',
    detail: 'Compared to 1,847 followers — exposing a critical creator-identity retention gap.',
  },
  {
    metric: '52.7% Male',
    title: 'Audience-Identity Mismatch',
    detail: 'Male-skewed reach blocked high-LTV female D2C brand sponsorships.',
  },
  {
    metric: '38.8% Nashik',
    title: 'Hyper-Local Skew',
    detail: 'Solved via an 80% English / 20% neutral Hinglish Pan-India creator voice.',
  },
];

const FILMING_SETUPS = [
  {
    name: 'The Bedroom Floor',
    vibe: 'Intimate Peer Confession',
    use: 'Honest money habits, impulse haul unpacks & "Co-Investigator" reflections.',
  },
  {
    name: 'The Desk',
    vibe: 'Structured Breakdown',
    use: 'Receipts, unit-economics comparisons & visual cultural teardowns.',
  },
  {
    name: 'The Mirror',
    vibe: 'Identity & Fit Check',
    use: 'Wardrobe psychology, aesthetic pressure & self-image commentary.',
  },
];

const FOUR_PILLAR_SLATE = [
  {
    num: '01',
    title: 'Psychology: Why We Want It',
    count: '4 Reels',
    detail: 'Behavioral triggers, payday dopamine, aesthetic scarcity, and impulse framing.',
  },
  {
    num: '02',
    title: 'Culture: Who Made Me Want It?',
    count: '4 Reels',
    detail: 'Social conditioning, micro-trend cycles, and algorithmic desire engineering.',
  },
  {
    num: '03',
    title: 'Identity: The Girl in the Mirror',
    count: '4 Reels',
    detail: 'Self-expression vs. curated conformity for 17–25 Indian women.',
  },
  {
    num: '04',
    title: 'Mechanics: The Business of Being a Girl',
    count: '3 Reels',
    detail: 'Pink tax economics, unit pricing, subscription traps, and smart personal finance.',
  },
];

const SPONSOR_VERTICALS = [
  {
    vertical: 'Personal Finance',
    angle: 'Automated micro-investing & zero-jargon money habits framed as independence tools.',
  },
  {
    vertical: 'Transparent D2C',
    angle: 'Ingredient-first skincare & apparel brands solving real unit-value equations.',
  },
  {
    vertical: 'Skill Platforms',
    angle: 'Career & creative upskilling framed as financial leverage for young women.',
  },
  {
    vertical: 'Circular Thrift',
    angle: 'Pre-loved fashion & sustainable wardrobe curation replacing fast-fashion churn.',
  },
  {
    vertical: 'Utility Tech',
    angle: 'Everyday productivity & budgeting apps embedded as native workflow solutions.',
  },
];

export const ShreeCaseStudyView: React.FC<ShreeCaseStudyViewProps> = ({
  project,
  allProjects,
  onBackToWork,
  onSelectProject,
}) => {
  const [copied, setCopied] = useState(false);
  const { triggerPortal, isTransitioning } = usePortal();
  const { motionEnabled } = useThemeMotion();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        triggerPortal('Selected Work', onBackToWork, 'PORTFOLIO');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onBackToWork, triggerPortal]);

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIndex > 0 ? allProjects[currentIndex - 1] : allProjects[allProjects.length - 1];
  const nextProject =
    currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : allProjects[0];

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const baseDelay = isTransitioning ? 0.24 : 0.04;

  return (
    <article className="relative z-10 min-h-screen bg-[var(--bg-gallery)] text-[var(--text-ink)] pb-24">
      {/* Ultra-Clean Sticky Bar */}
      <div className="sticky top-16 z-30 h-14 bg-[var(--bg-surface)]/92 backdrop-blur-md border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto h-full px-6 sm:px-8 md:px-12 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => triggerPortal('Selected Work', onBackToWork)}
            className="inline-flex items-center gap-2 micro-label text-[var(--text-ink)] hover:text-[#C9241B] cursor-pointer transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK</span>
          </button>

          <div className="hidden md:block micro-label text-[var(--text-muted)] truncate">
            Shree (@heyy.sirrriiii)
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 micro-label text-[var(--text-muted)] hover:text-[#C9241B] cursor-pointer transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#C9241B]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'COPIED' : 'SHARE'}</span>
            </button>

            <button
              type="button"
              onClick={() => triggerPortal('Selected Work', onBackToWork)}
              className="micro-label text-[var(--text-ink)] hover:text-[#C9241B] cursor-pointer transition-colors"
            >
              CLOSE ×
            </button>
          </div>
        </div>
      </div>

      {/* Main Case Study Surface */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-10">
        <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-6 sm:p-10 md:p-14">
          <motion.header
            initial={motionEnabled ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: baseDelay, ease: [0.16, 1, 0.3, 1] }}
            className="pb-10 mb-12 border-b border-[var(--border-hairline)] space-y-6"
          >
            <div className="micro-label text-[#C9241B]">
              {project.number}
            </div>

            <h1
              className="font-display font-bold text-[var(--text-ink)]"
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 4.8rem)',
                lineHeight: 0.94,
                letterSpacing: '-0.04em',
              }}
            >
              Shree —{' '}
              <em className="font-serif italic font-normal text-[#C9241B]">
                &ldquo;Girl Economics&rdquo;
              </em>
            </h1>

            <p className="font-serif italic text-2xl sm:text-3xl text-[var(--text-ink)]/90 leading-snug max-w-4xl">
              {project.hook}
            </p>

            <motion.div
              initial={motionEnabled ? { opacity: 0, y: 16 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: baseDelay + 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--border-hairline)] bg-[var(--bg-gallery)]"
            >
              {project.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="p-5 sm:p-6 border-b sm:border-b-0 sm:border-r last:border-b-0 sm:last:border-r-0 border-[var(--border-hairline)]"
                >
                  <div className="font-display text-3xl sm:text-4xl font-bold text-[#C9241B] leading-none">
                    {m.value} {m.trend}
                  </div>
                  <div className="micro-label text-[var(--text-muted)] mt-2">
                    {m.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.header>

          {/* 12-Column Reading Flow */}
          <motion.div
            initial={motionEnabled ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: baseDelay + 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          >
            {/* Sticky 4-Col Metadata Rail */}
            <aside className="lg:col-span-4 lg:sticky lg:top-36 space-y-8 pb-8 lg:pb-0 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] lg:pr-8">
              <div className="space-y-3">
                <div className="micro-label text-[#C9241B]">
                  DELIVERABLES
                </div>
                <ul className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                  {project.roles.map((r, idx) => (
                    <li
                      key={idx}
                      className="micro-label text-[var(--text-ink)] py-2.5 flex items-center gap-3"
                    >
                      <span className="text-[#C9241B]">0{idx + 1}</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Right 8-Column Breakdown */}
            <div className="lg:col-span-8 space-y-14">
              <section>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--text-ink)] mb-6">
                  <span className="text-[#C9241B] mr-2.5">01</span>
                  Baseline Diagnosis
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BASELINE_DIAGNOSIS.map((card, idx) => (
                    <div
                      key={idx}
                      className="p-5 border border-[var(--border-hairline)] bg-[var(--bg-gallery)]"
                    >
                      <div className="font-display text-2xl sm:text-3xl font-bold text-[#C9241B] mb-1.5">
                        {card.metric}
                      </div>
                      <h3 className="font-display text-base font-bold text-[var(--text-ink)] mb-1.5">
                        {card.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                        {card.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="pt-10 border-t border-[var(--border-hairline)] space-y-6">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--text-ink)]">
                  <span className="text-[#C9241B] mr-2.5">02</span>
                  Voice &amp; Production System
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border border-[var(--border-hairline)] border-l-[3px] border-l-[#C9241B] bg-[var(--bg-gallery)] p-5">
                    <h3 className="font-display text-base font-bold text-[var(--text-ink)] mb-2">
                      &ldquo;Co-Investigator&rdquo; Peer Lens
                    </h3>
                    <p className="font-sans text-sm text-[var(--text-muted)] leading-relaxed">
                      Positioned specifically for 17–25 Indian women, replacing detached commentary with shared curiosity and lived female consumer insight.
                    </p>
                  </div>
                  <div className="border border-[var(--border-hairline)] border-l-[3px] border-l-[#C9241B] bg-[var(--bg-gallery)] p-5">
                    <h3 className="font-display text-base font-bold text-[var(--text-ink)] mb-2">
                      Brand-Safe Tonal Pivot
                    </h3>
                    <p className="font-sans text-sm text-[var(--text-muted)] leading-relaxed">
                      Shifted from anti-brand critique to curious commerce awareness—making the feed attractive and safe for high-retention D2C brand partnerships.
                    </p>
                  </div>
                </div>

                <div>
                  <div className="micro-label text-[var(--text-muted)] mb-3">
                    3 REPEATABLE FILMING SETUPS
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {FILMING_SETUPS.map((setup) => (
                      <div
                        key={setup.name}
                        className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-4"
                      >
                        <div className="micro-label text-[#C9241B] mb-1">
                          {setup.vibe}
                        </div>
                        <h4 className="font-display text-base font-bold text-[var(--text-ink)] mb-1.5">
                          {setup.name}
                        </h4>
                        <p className="font-sans text-xs text-[var(--text-muted)] leading-relaxed">
                          {setup.use}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="pt-10 border-t border-[var(--border-hairline)] space-y-5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--text-ink)]">
                  <span className="text-[#C9241B] mr-2.5">03</span>
                  4-Pillar Launch Slate (15 Reels)
                </h2>

                <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                  {FOUR_PILLAR_SLATE.map((pillar) => (
                    <div
                      key={pillar.num}
                      className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline"
                    >
                      <div className="md:col-span-2 micro-label text-[#C9241B]">
                        {pillar.num} / {pillar.count}
                      </div>
                      <div className="md:col-span-4">
                        <h3 className="font-display text-base font-bold text-[var(--text-ink)]">
                          {pillar.title}
                        </h3>
                      </div>
                      <div className="md:col-span-6">
                        <p className="font-sans text-sm text-[var(--text-muted)]">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="pt-10 border-t border-[var(--border-hairline)] space-y-5">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--text-ink)] mb-2">
                    <span className="text-[#C9241B] mr-2.5">04</span>
                    5 Sponsor Verticals
                  </h2>
                  <p className="font-sans text-sm text-[var(--text-muted)]">
                    5 brand-safe sponsor verticals integrated as native stories, never stiff ad reads.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {SPONSOR_VERTICALS.map((item) => (
                    <div
                      key={item.vertical}
                      className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-4"
                    >
                      <h4 className="micro-label text-[#C9241B] mb-2">
                        {item.vertical}
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                        {item.angle}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>

          {/* Bottom Prev / Next Navigation */}
          <div className="mt-14 pt-8 border-t border-[var(--border-hairline)] grid grid-cols-1 sm:grid-cols-2 gap-6">
            <button
              type="button"
              onClick={() =>
                triggerPortal(prevProject.title, () => onSelectProject(prevProject), `CASE STUDY ${prevProject.number}`)
              }
              className="p-6 text-left border border-[var(--border-hairline)] bg-[var(--bg-gallery)] hover:border-[#C9241B] transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-2 micro-label text-[var(--text-muted)] mb-2">
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                <span>PREVIOUS CASE STUDY</span>
              </div>
              <div className="font-display font-bold text-xl tracking-[-0.025em] text-[var(--text-ink)] group-hover:text-[#C9241B] transition-colors">
                {prevProject.title}
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                triggerPortal(nextProject.title, () => onSelectProject(nextProject), `CASE STUDY ${nextProject.number}`)
              }
              className="p-6 text-right border border-[var(--border-hairline)] bg-[var(--bg-gallery)] hover:border-[#C9241B] transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-end gap-2 micro-label text-[var(--text-muted)] mb-2">
                <span>NEXT CASE STUDY</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="font-display font-bold text-xl tracking-[-0.025em] text-[var(--text-ink)] group-hover:text-[#C9241B] transition-colors">
                {nextProject.title}
              </div>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
