import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { designCategories, designSeries, type DesignSeries } from '../data/design';
import { useThemeMotion } from '../context/ThemeMotionContext';
import { MuseumExhibition, type ExhibitionOrigin } from './MuseumExhibition';
import './museum.css';

const filters = ['Highlights', ...designCategories] as const;
const modes = ['Gallery', 'Index'] as const;
const preferenceKey = 'design-archive-view';

function readView() {
  try {
    return localStorage.getItem(preferenceKey) === 'Index' ? 'Index' : 'Gallery';
  } catch {
    return 'Gallery';
  }
}

function readExhibition() {
  const match = window.location.hash.match(/^#design\/([^/]+)$/);
  const slug = match?.[1];
  const canonicalSlug = slug === 'acid-lettering' || slug === 'legacy' ? 't-shirt-designs' : slug;
  return designSeries.find(project => project.slug === canonicalSlug) ?? null;
}

function exhibitionFilter(project: DesignSeries): (typeof filters)[number] {
  const saved = window.history.state?.designExhibition?.filter;
  if (saved === project.category || (saved === 'Highlights' && project.featured)) return saved;
  return project.category;
}

export function DesignGallery() {
  const { motionEnabled } = useThemeMotion();
  const [mode, setMode] = useState<(typeof modes)[number]>(readView);
  const [filter, setFilter] = useState<(typeof filters)[number]>(() => {
    const project = readExhibition();
    return project ? exhibitionFilter(project) : 'Highlights';
  });
  const [preview, setPreview] = useState<DesignSeries | null>(null);
  const [activeSlug, setActiveSlug] = useState(() => readExhibition()?.slug ?? null);
  const section = useRef<HTMLElement>(null);
  const firstIndexProject = useRef<HTMLButtonElement>(null);
  const backPending = useRef(false);
  const directReturn = useRef(false);
  const origin = useRef<ExhibitionOrigin>(null);
  const opener = useRef<{ button: HTMLButtonElement; scroll: number } | null>(null);
  const selection = designSeries.filter(series =>
    filter === 'Highlights' ? series.featured : series.category === filter
  );

  const active = selection.findIndex(project => project.slug === activeSlug);

  useEffect(() => {
    const syncRoute = () => {
      const project = readExhibition();
      const state = window.history.state?.designExhibition;
      if (project && state && !opener.current) {
        const button = section.current?.querySelector<HTMLButtonElement>(
          `[data-project="${state.originSlug}"] button`
        );
        if (button) opener.current = { button, scroll: state.scroll };
      }
      origin.current = null;
      backPending.current = false;
      if (project) setFilter(exhibitionFilter(project));
      setActiveSlug(project?.slug ?? null);
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useLayoutEffect(() => {
    if (activeSlug !== null) return;
    if (directReturn.current) {
      directReturn.current = false;
      section.current?.scrollIntoView({ behavior: 'instant' });
      section.current?.querySelector('h2')?.focus({ preventScroll: true });
    }
    if (!opener.current) return;
    const { button, scroll } = opener.current;
    opener.current = null;
    if (window.scrollY !== scroll) window.scrollTo({ top: scroll, behavior: 'instant' });
    button.focus({ preventScroll: true });
  }, [activeSlug]);

  function changeMode(next: typeof mode) {
    setPreview(null);
    setMode(next);
    try {
      localStorage.setItem(preferenceKey, next);
    } catch {
      // The current session can still switch views when storage is unavailable.
    }
  }

  function openProject(button: HTMLButtonElement, index: number) {
    const image = button.querySelector('img');
    const bounds = image?.getBoundingClientRect();
    origin.current = image?.complete && image.naturalWidth && bounds?.width
      ? { bounds, src: image.currentSrc }
      : null;
    opener.current = { button, scroll: window.scrollY };
    setPreview(null);
    const project = selection[index];
    const archiveState = { ...window.history.state, designArchiveReturn: true };
    window.history.replaceState(archiveState, '');
    window.history.pushState({
      designExhibition: { filter, originSlug: project.slug, scroll: window.scrollY },
    }, '', `#design/${project.slug}`);
    setActiveSlug(project.slug);
  }

  function closeProject() {
    if (window.history.state?.designExhibition) {
      if (!backPending.current) {
        backPending.current = true;
        window.history.back();
      }
      return;
    }
    window.history.replaceState(null, '', '#design');
    directReturn.current = true;
    setActiveSlug(null);
  }

  function changeProject(index: number) {
    const project = selection[index];
    window.history.replaceState(window.history.state, '', `#design/${project.slug}`);
    setActiveSlug(project.slug);
  }

  return (
    <section ref={section} id="design" className="museum" aria-labelledby="design-title" data-motion={motionEnabled ? 'on' : 'off'}>
      <div className="museum-shell">
        <header className="museum-header">
          <h2 id="design-title" tabIndex={-1}>Design <span>Archive</span></h2>
          <div className="museum-controls">
            <div className="museum-modes" role="group" aria-label="Archive view">
              {modes.map(name => (
                <button type="button" key={name} aria-pressed={mode === name} aria-controls="design-selection"
                  onClick={() => changeMode(name)}>{name}</button>
              ))}
            </div>
            <div className="museum-filters" role="group" aria-label="Filter design projects">
              {filters.map(name => (
                <button type="button" key={name} aria-pressed={filter === name} aria-controls="design-selection"
                  onClick={() => { setPreview(null); setFilter(name); }}>{name}</button>
              ))}
            </div>
          </div>
        </header>

        <div id="design-selection">
          {mode === 'Index' && selection.length > 0 && (
            <div className="museum-index-lead">
              <button type="button" onClick={() => {
                const first = firstIndexProject.current;
                const animate = motionEnabled && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                first?.focus({ preventScroll: true });
                first?.scrollIntoView({ block: 'start', behavior: animate ? 'smooth' : 'instant' });
              }}>
                Explore Projects <span aria-hidden="true">↓</span>
              </button>
            </div>
          )}
          <div key={mode} className={mode === 'Gallery' ? 'museum-gallery museum-layout' : 'museum-index museum-layout'}>
            <ul className="museum-projects" aria-label={filter}>
              {selection.map((series, index) => {
                const { cover, plates } = series;
                return (
                  <li key={series.slug} className="museum-project" data-project={series.slug}
                    data-exhibition-source={activeSlug && window.history.state?.designExhibition?.originSlug === series.slug ? true : undefined}>
                    <button ref={mode === 'Index' && index === 0 ? firstIndexProject : undefined}
                      type="button" className="museum-entry" data-cursor={mode === 'Gallery' ? 'view' : undefined} aria-haspopup="dialog"
                      aria-label={series.title} aria-describedby={mode === 'Gallery' ? `art-${series.slug}` : undefined}
                      onClick={event => openProject(event.currentTarget, index)}
                      onPointerEnter={event => {
                        if (mode === 'Index' && event.pointerType === 'mouse' &&
                          window.matchMedia('(min-width: 1050px) and (hover: hover) and (pointer: fine)').matches) {
                          setPreview(series);
                        }
                      }}
                      onPointerLeave={() => { if (mode === 'Index') setPreview(null); }}>
                      <span className="museum-cover">
                        <img id={`art-${series.slug}`} src={cover.src} alt={cover.alt} width={cover.width} height={cover.height}
                          srcSet={mode === 'Gallery' ? `${cover.src} ${cover.width}w, ${plates[0].src} ${plates[0].width}w` : undefined}
                          sizes={mode === 'Gallery' ? '(max-width: 599px) 90vw, (max-width: 1049px) 45vw, (max-width: 1530px) 37vw, 520px' : undefined}
                          loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
                      </span>
                      <span className="museum-name">{series.title}</span>
                      {mode === 'Index' && <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />}
                    </button>
                  </li>
                );
              })}
            </ul>
            {mode === 'Index' && (
              <div className="museum-preview" aria-hidden="true">
                {preview && <img src={preview.cover.src} alt="" width={preview.cover.width} height={preview.cover.height} />}
              </div>
            )}
          </div>
        </div>
      </div>

      {active >= 0 && (
        <MuseumExhibition projects={selection} active={active} origin={origin.current} motionEnabled={motionEnabled}
          onProjectChange={changeProject} onClose={closeProject} />
      )}
    </section>
  );
}
