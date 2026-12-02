import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Share2, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectEntry, VisualDeliverable } from '../data/projects.ts';
import { SOCIAL_LINKS } from '../config/social.ts';
import { AssetLightboxModal } from './AssetLightboxModal.tsx';
import { KonversaCaseStudyView } from './KonversaCaseStudyView.tsx';
import { ShreeCaseStudyView } from './ShreeCaseStudyView.tsx';
import { usePortal } from './PortalTransition.tsx';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

interface ProjectCaseStudyViewProps {
  project: ProjectEntry;
  allProjects: ProjectEntry[];
  onBackToWork: () => void;
  onSelectProject: (project: ProjectEntry) => void;
}

const DISPLAY_TITLES: Record<string, string> = {
  'vee-group': 'Vee Group',
  'the-trace': 'The Trace India',
  'roman-xii': 'Roman XII',
  'shree-girl-economics': 'Shree — "Girl Economics"',
  'digital-experiences': 'Digital Experiences',
  'personal-brand-systems': 'Personal Brand Systems',
};

export const ProjectCaseStudyView: React.FC<ProjectCaseStudyViewProps> = ({
  project,
  allProjects,
  onBackToWork,
  onSelectProject,
}) => {
  const [copied, setCopied] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxAssets, setLightboxAssets] = useState<VisualDeliverable[]>([]);
  const { triggerPortal, isTransitioning } = usePortal();
  const { motionEnabled } = useThemeMotion();

  useEffect(() => {
    setLightboxIndex(null);
    setLightboxAssets([]);
  }, [project.id]);

  // ESC closes the Case Study sheet only if the lightbox is closed
  useEffect(() => {
    if (project.id === 'shree-girl-economics' || project.id === 'konversa-global') return;
    if (lightboxIndex !== null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        triggerPortal('Selected Work', onBackToWork, 'PORTFOLIO');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project.id, lightboxIndex, onBackToWork, triggerPortal]);

  if (project.id === 'shree-girl-economics') {
    return (
      <ShreeCaseStudyView
        project={project}
        allProjects={allProjects}
        onBackToWork={onBackToWork}
        onSelectProject={onSelectProject}
      />
    );
  }

  if (project.id === 'konversa-global') {
    return (
      <KonversaCaseStudyView
        project={project}
        allProjects={allProjects}
        onBackToWork={onBackToWork}
        onSelectProject={onSelectProject}
      />
    );
  }

  const openLightbox = (assets: VisualDeliverable[], index: number) => {
    setLightboxAssets(assets);
    setLightboxIndex(index);
  };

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

  const hasSubstack =
    project.externalLink?.type === 'substack' &&
    SOCIAL_LINKS.substack &&
    SOCIAL_LINKS.substack.trim().length > 0;

  const allVisuals = project.deliverables?.bandA_visuals || [];
  const fourByFiveVisuals = allVisuals.filter(
    (v) => v.aspectRatio === '4/5' || v.aspectRatio === '1/1' || v.aspectRatio === '16/9'
  );
  const verticalReels = allVisuals.filter(
    (v) => v.aspectRatio === '9/16' || v.type === 'reel_cover' || v.type === 'reel_video'
  );
  const scripts = project.deliverables?.bandB_scripts || [];
  const articles = project.deliverables?.bandC_articles || [];

  const displayTitle = DISPLAY_TITLES[project.id] || project.title;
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
            {displayTitle}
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
          {/* Editorial Masthead with Choreographed Reveal */}
          <motion.header
            key={`header-${project.id}`}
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
                fontSize: 'clamp(2.6rem, 6vw, 5.2rem)',
                lineHeight: 0.92,
                letterSpacing: '-0.04em',
              }}
            >
              {displayTitle}
            </h1>

            {/* Strategic Thesis in Newsreader Italic */}
            <p className="font-serif italic text-2xl sm:text-3xl text-[var(--text-ink)]/90 leading-snug max-w-4xl">
              {project.hook}
            </p>

            {/* Crisp 1px-Bordered KPI Bar */}
            {project.metrics && project.metrics.length > 0 && (
              <motion.div
                initial={motionEnabled ? { opacity: 0, y: 16 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: baseDelay + 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--border-hairline)] bg-[var(--bg-gallery)]"
              >
                {project.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 border-b sm:border-b-0 sm:border-r last:border-b-0 sm:last:border-r-0 border-[var(--border-hairline)]"
                  >
                    <div className="font-display text-3xl sm:text-4xl font-bold text-[#C9241B] leading-none">
                      {metric.value} {metric.trend}
                    </div>
                    <div className="micro-label text-[var(--text-muted)] mt-2">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </motion.header>

          {/* 12-Column Reading Flow */}
          <motion.div
            key={`body-${project.id}`}
            initial={motionEnabled ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: baseDelay + 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          >
            {/* Sticky 4-Col Scope Rail */}
            <aside className="lg:col-span-4 lg:sticky lg:top-36 space-y-8 pb-8 lg:pb-0 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] lg:pr-8">
              <div className="space-y-3">
                <div className="micro-label text-[#C9241B]">
                  DELIVERABLES
                </div>
                <ul className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                  {project.roles.map((role, idx) => (
                    <li
                      key={idx}
                      className="micro-label text-[var(--text-ink)] py-2.5 flex items-center gap-3"
                    >
                      <span className="text-[#C9241B]">0{idx + 1}</span>
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {hasSubstack && (
                <a
                  href={SOCIAL_LINKS.substack}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 micro-label text-[var(--text-ink)] hover:text-[#C9241B] transition-colors"
                >
                  <span>READ ON SUBSTACK ↗</span>
                </a>
              )}
            </aside>

            {/* Right 8-Column Narrative & Deliverables */}
            <div className="lg:col-span-8 space-y-14">
              <div className="space-y-10 divide-y divide-[var(--border-hairline)]">
                <section className="pb-8">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--text-ink)] mb-4">
                    <span className="text-[#C9241B] mr-2.5">01</span>
                    The Starting Point
                  </h2>
                  <p className="font-sans text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
                    {project.narrative.startingPoint}
                  </p>
                </section>

                <section className="py-8">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--text-ink)] mb-4">
                    <span className="text-[#C9241B] mr-2.5">02</span>
                    The Strategic Shift
                  </h2>
                  <p className="font-sans text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
                    {project.narrative.strategicShift}
                  </p>
                </section>

                <section className="py-8">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--text-ink)] mb-4">
                    <span className="text-[#C9241B] mr-2.5">03</span>
                    What I Built
                  </h2>
                  <ul className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                    {project.narrative.whatIBuilt.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 font-sans text-base text-[var(--text-ink)] leading-relaxed py-3.5"
                      >
                        <span className="micro-label text-[#C9241B] pt-1 shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="pt-8">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--text-ink)] mb-4">
                    <span className="text-[#C9241B] mr-2.5">04</span>
                    The Result
                  </h2>
                  <div className="p-6 border-l-[3px] border-l-[#C9241B] border border-[var(--border-hairline)] bg-[var(--bg-bone)]">
                    <p className="font-serif italic text-lg sm:text-xl text-[var(--text-ink)] leading-relaxed">
                      {project.narrative.result}
                    </p>
                  </div>
                </section>
              </div>

              {/* Visuals & Post Design — Clean Uncaptioned 0px Frames */}
              {allVisuals.length > 0 && (
                <section className="pt-10 border-t border-[var(--border-hairline)] space-y-8">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--text-ink)]">
                    Visuals &amp; Post Design
                  </h3>

                  {fourByFiveVisuals.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {fourByFiveVisuals.map((visual, idx) => (
                        <div
                          key={visual.id || idx}
                          data-cursor="view"
                          onClick={() => openLightbox(fourByFiveVisuals, idx)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              openLightbox(fourByFiveVisuals, idx);
                            }
                          }}
                          tabIndex={0}
                          role="button"
                          aria-label={`Inspect asset: ${visual.caption}`}
                          className={`group cursor-pointer w-full overflow-hidden border border-[var(--border-hairline)] hover:border-[#C9241B] bg-[#111111] transition-colors ${
                            visual.aspectRatio === '16/9' ? 'aspect-[16/9]' : 'aspect-[4/5]'
                          }`}
                        >
                          <img
                            src={visual.mediaUrl}
                            alt={visual.altText}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] block"
                            loading="lazy"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {verticalReels.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                      {verticalReels.map((reel, rIdx) => (
                        <div
                          key={reel.id || rIdx}
                          data-cursor="view"
                          onClick={() => openLightbox(verticalReels, rIdx)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              openLightbox(verticalReels, rIdx);
                            }
                          }}
                          tabIndex={0}
                          role="button"
                          aria-label={`Inspect reel: ${reel.caption}`}
                          className="group cursor-pointer w-full aspect-[9/16] overflow-hidden border border-[var(--border-hairline)] hover:border-[#C9241B] bg-[#111111] transition-colors"
                        >
                          <img
                            src={reel.mediaUrl}
                            alt={reel.altText}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] block"
                            loading="lazy"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* Short-Form Scripts */}
              {scripts.length > 0 && (
                <section className="pt-10 border-t border-[var(--border-hairline)] space-y-6">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--text-ink)]">
                    Short-Form Scripts
                  </h3>

                  <div className="space-y-6">
                    {scripts.map((script) => (
                      <div
                        key={script.id}
                        className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-6 sm:p-7"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                          <div className={script.pairedMediaUrl ? 'md:col-span-8' : 'md:col-span-12'}>
                            <div className="micro-label text-[#C9241B] mb-2">
                              {script.platform}
                            </div>
                            <h4 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[var(--text-ink)] mb-4">
                              {script.title}
                            </h4>

                            <div className="p-4 border-l-2 border-l-[#C9241B] border border-[var(--border-hairline)] bg-[var(--bg-surface)] mb-4">
                              <div className="micro-label text-[var(--text-muted)] mb-1">
                                OPENING HOOK
                              </div>
                              <p className="font-serif italic text-base sm:text-lg text-[var(--text-ink)]">
                                &ldquo;{script.hook}&rdquo;
                              </p>
                            </div>

                            <div className="mb-4">
                              <div className="micro-label text-[var(--text-muted)] mb-1">
                                CORE SCRIPT EXCERPT
                              </div>
                              <p className="font-sans text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                                {script.excerpt}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-[var(--border-hairline)]">
                              <div className="micro-label text-[var(--text-muted)] mb-1">
                                CLOSING CALL TO ACTION
                              </div>
                              <p className="micro-label text-[#C9241B]">
                                {script.cta}
                              </p>
                            </div>
                          </div>

                          {script.pairedMediaUrl && (
                            <div className="md:col-span-4 flex justify-start md:justify-end">
                              <div className="w-full max-w-[180px] aspect-[9/16] border border-[var(--border-hairline)] bg-[#111111] overflow-hidden">
                                <img
                                  src={script.pairedMediaUrl}
                                  alt={`Reel companion for ${script.title}`}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Long-Form & Brand Articles */}
              {articles.length > 0 && (
                <section className="pt-10 border-t border-[var(--border-hairline)] space-y-6">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--text-ink)]">
                    Long-Form &amp; Brand Articles
                  </h3>

                  <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                    {articles.map((art) => (
                      <div
                        key={art.id}
                        className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="max-w-xl">
                          <h4 className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--text-ink)] mb-1">
                            {art.title}
                          </h4>
                          <p className="font-sans text-sm text-[var(--text-muted)]">
                            {art.takeaway}
                          </p>
                        </div>
                        {art.url &&
                          (art.url.startsWith('#writing/') ? (
                            <button
                              type="button"
                              onClick={() =>
                                triggerPortal(art.title, () => {
                                  window.location.hash = art.url!;
                                }, 'ESSAY')
                              }
                              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[var(--border-hairline)] hover:border-[#C9241B] hover:text-[#C9241B] micro-label transition-colors shrink-0 self-start sm:self-auto cursor-pointer"
                            >
                              <span>READ ARTICLE</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <a
                              href={art.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[var(--border-hairline)] hover:border-[#C9241B] hover:text-[#C9241B] micro-label transition-colors shrink-0 self-start sm:self-auto"
                            >
                              <span>READ ARTICLE</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          ))}
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </motion.div>

          {/* Bottom Prev / Next Case Study Navigation */}
          <div className="mt-14 pt-8 border-t border-[var(--border-hairline)] grid grid-cols-1 sm:grid-cols-2 gap-6">
            <button
              type="button"
              onClick={() =>
                triggerPortal(
                  DISPLAY_TITLES[prevProject.id] || prevProject.title,
                  () => onSelectProject(prevProject),
                  `CASE STUDY ${prevProject.number}`
                )
              }
              className="p-6 text-left border border-[var(--border-hairline)] bg-[var(--bg-gallery)] hover:border-[#C9241B] transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-2 micro-label text-[var(--text-muted)] mb-2">
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                <span>PREVIOUS CASE STUDY</span>
              </div>
              <div className="font-display font-bold text-xl tracking-[-0.025em] text-[var(--text-ink)] group-hover:text-[#C9241B] transition-colors">
                {DISPLAY_TITLES[prevProject.id] || prevProject.title}
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                triggerPortal(
                  DISPLAY_TITLES[nextProject.id] || nextProject.title,
                  () => onSelectProject(nextProject),
                  `CASE STUDY ${nextProject.number}`
                )
              }
              className="p-6 text-right border border-[var(--border-hairline)] bg-[var(--bg-gallery)] hover:border-[#C9241B] transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-end gap-2 micro-label text-[var(--text-muted)] mb-2">
                <span>NEXT CASE STUDY</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="font-display font-bold text-xl tracking-[-0.025em] text-[var(--text-ink)] group-hover:text-[#C9241B] transition-colors">
                {DISPLAY_TITLES[nextProject.id] || nextProject.title}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Resolution Gallery Lightbox */}
      <AssetLightboxModal
        isOpen={lightboxIndex !== null}
        currentIndex={lightboxIndex ?? 0}
        assets={lightboxAssets}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIndex) => setLightboxIndex(newIndex)}
      />
    </article>
  );
};
