import React from 'react';
import { SELECTED_PROJECTS, ProjectEntry } from '../data/projects.ts';
import { usePortal } from './PortalTransition.tsx';

interface SelectedWorkSectionProps {
  onSelectProject: (project: ProjectEntry) => void;
}

const DISPLAY_TITLES: Record<string, string> = {
  'vee-group': 'Vee Group', 'the-trace': 'The Trace India',
  'roman-xii': 'Roman XII', 'shree-girl-economics': 'Shree — Girl Economics',
};
const METRIC_LABELS: Record<string, string> = {
  'Organic Reach': 'reach', 'Save & Share Rate': 'save & share',
  'Inbound Inquiries': 'inbound leads', 'Completion Rate': 'completion',
  'Subscriber Growth': 'subscribers', 'Avg. Read Time': 'read time',
  'MoM Views (7.4K → 32K)': 'views', 'Non-Follower (+398% Discovery)': 'non-followers',
  'Paid Ad Spend (100% Organic)': 'ad spend', '90d Views (18 Reels)': '90-day views',
  'Accounts Reached': 'reached', '4-Pillar Launch Slate': 'launch slate',
};

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({ onSelectProject }) => {
  const { triggerPortal } = usePortal();
  const handleOpenProject = (project: ProjectEntry) => {
    triggerPortal(DISPLAY_TITLES[project.id] || project.title,
      () => onSelectProject(project), `CASE STUDY ${project.number}`);
  };
  return (
    <section id="work" className="relative z-10 py-16 md:py-20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="work-section-heading">
          <h2 className="font-display font-bold tracking-[-0.035em] text-[clamp(2.4rem,4.8vw,4rem)] leading-none">
            Selected <em className="font-serif font-normal text-[var(--accent-crimson)]">Work</em>
          </h2>
        </div>
        <div className="work-index">
          {SELECTED_PROJECTS.slice(0, 4).map((project) => {
            const title = DISPLAY_TITLES[project.id] || project.title;
            const isShree = project.id === 'shree-girl-economics';
            return (
              <article key={project.id} className="work-row group" role="button" tabIndex={0}
                aria-label={`Open case study: ${title}`}
                onClick={() => handleOpenProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault(); handleOpenProject(project);
                  }
                }}>
                <div className="work-row-title">
                  <span className="work-category">{isShree ? 'Creator strategy' : project.categoryTag}</span>
                  <h3 className="font-display">{title}</h3>
                  <span className="work-open">Read case study</span>
                </div>
                <div className="work-row-summary">
                  <p>{project.hook}</p>
                  <div className="work-inline-metrics">
                    {project.metrics.map((metric) => (
                      <span key={metric.label}><strong>{metric.value}</strong>
                        <span>{METRIC_LABELS[metric.label] || metric.label}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <div data-cursor="view" className="work-preview work-preview--glass">
                  <div className="work-glass-ambient" aria-hidden="true" />
                  <div className="work-preview-image">
                    {isShree ? (
                      <div className="work-shree-cover">
                        <span>CREATOR PLAYBOOK</span>
                        <strong className="font-display">Girl<br /><em className="font-serif">Economics</em></strong>
                        <span>4 pillars · 15 reels</span>
                      </div>
                    ) : (
                      <img src={project.image} alt={title} loading="lazy" decoding="async"
                        className={project.id === 'roman-xii' ? 'work-image-cover' : project.id === 'vee-group' ? 'work-image-contain work-image-logo' : 'work-image-contain'} />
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
