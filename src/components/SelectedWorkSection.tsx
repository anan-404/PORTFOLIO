import React from 'react';
import { SELECTED_PROJECTS, ProjectEntry } from '../data/projects.ts';
import { SOCIAL_LINKS } from '../config/social.ts';
import { usePortal } from './PortalTransition.tsx';

interface SelectedWorkSectionProps {
  onSelectProject: (project: ProjectEntry) => void;
}

const DISPLAY_TITLES: Record<string, string> = {
  'vee-group': 'Vee Group',
  'the-trace': 'The Trace India',
  'roman-xii': 'Roman XII',
  'shree-girl-economics': 'Shree — "Girl Economics"',
};

const CONCISE_METRIC_LABELS: Record<string, string> = {
  'Organic Reach': 'ORGANIC REACH',
  'Save & Share Rate': 'SAVE & SHARE',
  'Inbound Inquiries': 'INBOUND LEADS',
  'Completion Rate': 'COMPLETION',
  'Subscriber Growth': 'SUBSCRIBERS',
  'Avg. Read Time': 'AVG READ',
  'MoM Views (7.4K → 32K)': 'MOM VIEWS',
  'Non-Follower (+398% Discovery)': 'NON-FOLLOWER',
  'Paid Ad Spend (100% Organic)': 'AD SPEND',
  '90d Views (18 Reels)': '90D VIEWS',
  'Accounts Reached': 'REACHED',
  '4-Pillar Launch Slate': 'LAUNCH SLATE',
};

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({ onSelectProject }) => {
  const { triggerPortal } = usePortal();
  const featuredProjects = SELECTED_PROJECTS.slice(0, 4);

  const handleOpenProject = (project: ProjectEntry) => {
    const cleanTitle = DISPLAY_TITLES[project.id] || project.title;
    triggerPortal(cleanTitle, () => onSelectProject(project), `CASE STUDY ${project.number}`);
  };

  return (
    <section
      id="work"
      className="relative z-10 py-20 md:py-28 bg-transparent border-b border-[var(--border-hairline)] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Clean Swiss Section Header */}
        <div className="pb-6 border-b border-[var(--border-hairline)]">
          <h2
            className="font-display font-bold text-[var(--text-ink)]"
            style={{
              fontSize: 'clamp(2.4rem, 4.8vw, 4rem)',
              lineHeight: 0.94,
              letterSpacing: '-0.035em',
            }}
          >
            Selected{' '}
            <em className="font-serif italic font-normal text-[#C9241B]">
              Work
            </em>
          </h2>
        </div>

        {/* Curated Full-Width Editorial Showcase Rows */}
        <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
          {featuredProjects.map((project) => {
            const hasSubstack =
              project.externalLink?.type === 'substack' &&
              SOCIAL_LINKS.substack &&
              SOCIAL_LINKS.substack.trim().length > 0;

            const isVeeGroup = project.id === 'vee-group';
            const isTheTrace = project.id === 'the-trace';
            const isRomanXII = project.id === 'roman-xii';
            const isShree = project.id === 'shree-girl-economics';
            const displayTitle = DISPLAY_TITLES[project.id] || project.title;

            return (
              <article
                key={project.id}
                onClick={() => handleOpenProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open case study: ${displayTitle}`}
                className="group cursor-pointer py-12 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center focus-visible:outline-2 focus-visible:outline-[#C9241B]"
              >
                {/* Left 5 Columns: Editorial Spec Sheet (Zero Truncation) */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-6 order-2 lg:order-1">
                  <div>
                    <div className="micro-label text-[#C9241B] mb-2">
                      {project.number}
                    </div>

                    <h3 className="font-display text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-[var(--text-ink)] group-hover:text-[#C9241B] transition-colors leading-[1.02] mb-3.5">
                      {displayTitle}
                    </h3>

                    <p className="font-sans text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                      {project.hook}
                    </p>
                  </div>

                  {/* Clean 3-Column Metrics Bar (No Overflow Ellipsis Clipping) */}
                  {project.metrics && project.metrics.length > 0 && (
                    <div className="grid grid-cols-3 gap-3 sm:gap-4 py-4 border-y border-[var(--border-hairline)]">
                      {project.metrics.map((metric, mIdx) => {
                        const cleanLabel =
                          CONCISE_METRIC_LABELS[metric.label] || metric.label.toUpperCase();
                        return (
                          <div key={mIdx}>
                            <div className="font-display text-xl sm:text-2xl font-bold text-[#C9241B] leading-none">
                              {metric.value} {metric.trend}
                            </div>
                            <div className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)] mt-1.5 leading-snug">
                              {cleanLabel}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Action Row */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="micro-label text-[var(--text-ink)] group-hover:text-[#C9241B] transition-colors">
                      READ CASE STUDY →
                    </span>

                    {hasSubstack && (
                      <a
                        href={SOCIAL_LINKS.substack}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="micro-label text-[var(--text-muted)] hover:text-[#C9241B] border-b border-transparent hover:border-[#C9241B] transition-colors"
                      >
                        SUBSTACK ↗
                      </a>
                    )}
                  </div>
                </div>

                {/* Right 7 Columns: Unified Gallery Plate with Difference "VIEW" Cursor */}
                <div
                  data-cursor="view"
                  className="lg:col-span-7 order-1 lg:order-2"
                >
                  <div
                    className={`relative w-full aspect-[16/10] overflow-hidden border border-[var(--border-hairline)] ${
                      isVeeGroup
                        ? 'bg-[#0A1647]'
                        : isTheTrace
                        ? 'bg-[#640B0B]'
                        : 'bg-[#111111]'
                    }`}
                  >
                    {isVeeGroup ? (
                      <div className="relative w-full h-full bg-[#0A1647] flex items-center justify-center p-6">
                        <div className="w-full h-full flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                          <img
                            src={project.image}
                            alt={displayTitle}
                            className="max-h-full max-w-full object-contain mix-blend-lighten"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      </div>
                    ) : isTheTrace ? (
                      <div className="relative w-full h-full bg-[#640B0B] flex items-center justify-center">
                        <div className="h-full aspect-square overflow-hidden flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                          <img
                            src={project.image}
                            alt={displayTitle}
                            className="w-full h-full object-cover scale-[1.16]"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      </div>
                    ) : isRomanXII ? (
                      <img
                        src={project.image}
                        alt={displayTitle}
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : isShree ? (
                      <div className="w-full h-full bg-[#111111] text-[#FAFAFA] p-6 sm:p-9 flex flex-col justify-between transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                        <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-3.5">
                          <span className="micro-label text-[#FAFAFA]/75">
                            @HEYY.SIRRRIIII
                          </span>
                          <span className="micro-label text-[#C9241B]">
                            CREATOR PLAYBOOK
                          </span>
                        </div>

                        <div className="my-auto py-3">
                          <div className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#FAFAFA] leading-tight mb-2">
                            Girl Economics{' '}
                            <em className="font-serif italic font-normal text-[#C9241B]">
                              4-Pillar System
                            </em>
                          </div>
                          <p className="font-sans text-xs sm:text-sm text-[#A1A1AA] leading-relaxed max-w-lg">
                            Peer lens for 17–25 Indian women • Brand-safe D2C sponsorships
                          </p>
                        </div>

                        <div className="grid grid-cols-3 gap-3 pt-3.5 border-t border-white/15 micro-label text-[#FAFAFA]/85">
                          <span>1.4M VIEWS (90D)</span>
                          <span className="text-center">15-REEL SLATE</span>
                          <span className="text-right">5 VERTICALS</span>
                        </div>
                      </div>
                    ) : (
                      <img
                        src={project.image}
                        alt={displayTitle}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
