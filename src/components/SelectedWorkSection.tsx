import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { SELECTED_PROJECTS, type ProjectEntry } from '../data/projects.ts';
import { usePortal } from './PortalTransition.tsx';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

interface SelectedWorkSectionProps {
  onSelectProject: (project: ProjectEntry) => void;
}

const DISPLAY_TITLES: Record<string, string> = {
  'vee-group': 'Vee Group',
  'the-trace': 'The Trace India',
  'roman-xii': 'Roman XII',
  'shree-girl-economics': 'Shree — Girl Economics',
  'digital-experiences': 'Digital Experiences',
  'personal-brand-systems': 'Personal Brand Systems',
};

export function SelectedWorkSection({ onSelectProject }: SelectedWorkSectionProps) {
  const { triggerPortal } = usePortal();
  const { motionEnabled } = useThemeMotion();

  function openProject(event: MouseEvent<HTMLAnchorElement>, project: ProjectEntry, title: string) {
    if (event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) {
      onSelectProject(project);
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    triggerPortal(title, () => onSelectProject(project), undefined, 'crimson');
  }

  return (
    <section id="work" className="relative z-10 py-16 md:py-20 scroll-mt-16"
      aria-labelledby="selected-work-title" data-motion={motionEnabled ? 'on' : 'off'}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <h2 id="selected-work-title"
          className="mb-6 md:mb-8 font-display font-extrabold tracking-[-0.035em] text-[clamp(2.4rem,4.8vw,4rem)] leading-none">
          Selected <em className="font-serif font-normal text-[var(--accent-crimson)]">Work</em>
        </h2>

        <ol className="work-index" role="list">
          {SELECTED_PROJECTS.map(project => {
            const title = DISPLAY_TITLES[project.id] ?? project.title;
            const isShree = project.id === 'shree-girl-economics';
            const service = isShree ? project.subtitle : project.id === 'vee-group' ? 'Founder content'
              : project.id === 'roman-xii' ? project.roles[1] : project.roles[0];
            // Shree's views and reach describe the baseline used for the strategy.
            const metric = isShree ? undefined : project.metrics[0];
            return (
              <li key={project.id}>
                <a href={`#work/${project.slug}`} className="work-row" data-cursor="crimson"
                  aria-labelledby={`work-title-${project.slug} work-action-${project.slug}`}
                  onPointerEnter={event => {
                    if (event.pointerType === 'mouse') event.currentTarget.dataset.mouseHover = 'true';
                  }}
                  onPointerLeave={event => {
                    if (event.pointerType === 'mouse') delete event.currentTarget.dataset.mouseHover;
                  }}
                  onClick={event => openProject(event, project, title)}>
                  <span className="work-number" aria-hidden="true">{project.number}</span>
                  <div className="work-copy">
                    <h3 id={`work-title-${project.slug}`}>{title}</h3>
                    <div className="work-details">
                      <p>{project.clientType ?? project.categoryTag}{service && <> <span aria-hidden="true">/</span> {service}</>}</p>
                      {metric && <p className="work-metric"><strong>{metric.value}</strong> {metric.label}</p>}
                    </div>
                  </div>
                  {(project.image || isShree) && (
                    <div className="work-artwork" aria-hidden="true">
                      {isShree ? (
                        <div className="work-shree-cover"><span>Girl<br /><em>Economics</em></span></div>
                      ) : (
                        <img src={project.image} alt="" loading="lazy" decoding="async" />
                      )}
                    </div>
                  )}
                  <span className="work-action">
                    <span id={`work-action-${project.slug}`}>Case study</span>
                    <ArrowRight size={20} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
