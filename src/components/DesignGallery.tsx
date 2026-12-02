import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { designCategories, designSeries, type DesignSeries } from '../data/design';

const filters = ['Highlights', ...designCategories] as const;
const imageRoot = '/assets/design';

function SeriesViewer({ series, onClose }: { series: DesignSeries; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const count = series.plates.length;
  const step = (direction: number) => setIndex(i => (i + direction + count) % count);
  const close = () => {
    dialog.current?.close();
    onClose();
  };

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} className="design-viewer" data-lenis-prevent
      aria-labelledby="design-viewer-title" onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}
      onKeyDown={event => {
        if (count > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
          event.preventDefault();
          step(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <div className="design-viewer-sheet">
        <header className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm text-[var(--text-muted)]">{series.format}</p>
            <h3 id="design-viewer-title" className="font-display font-bold text-2xl sm:text-3xl">{series.title}</h3>
          </div>
          <button type="button" autoFocus onClick={close} className="design-viewer-button" aria-label="Close artwork"><X size={21} /></button>
        </header>
        <div className="design-viewer-image" style={{ backgroundColor: series.mat }}>
          <img src={`${imageRoot}/${series.slug}-${index + 1}.webp`} alt={series.plates[index]} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="max-w-prose flex-1 basis-64 text-base leading-snug">{series.note}</p>
          {count > 1 && (
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => step(-1)} className="design-viewer-button" aria-label="Previous image"><ChevronLeft size={20} /></button>
              <span className="min-w-10 text-center text-sm tabular-nums" aria-live="polite" aria-atomic="true">{index + 1} / {count}</span>
              <button type="button" onClick={() => step(1)} className="design-viewer-button" aria-label="Next image"><ChevronRight size={20} /></button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

export function DesignGallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Highlights');
  const [active, setActive] = useState<DesignSeries | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const selection = designSeries.filter(series => filter === 'Highlights' ? series.featured : series.category === filter);

  return (
    <section id="design" aria-labelledby="design-title" className="scroll-mt-16 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-4 mb-7">
          <h2 id="design-title" className="font-display font-bold text-[clamp(2.4rem,4.8vw,4rem)] tracking-[-0.035em] leading-none">
            Design <em className="font-serif font-normal text-[var(--accent-crimson)]">Archive</em>
          </h2>
          <div role="group" aria-label="Filter design collections" className="flex flex-wrap gap-x-5 gap-y-1">
            {filters.map(name => (
              <button type="button" key={name} aria-pressed={filter === name} aria-controls="design-selection"
                className="design-filter" onClick={() => setFilter(name)}>{name}</button>
            ))}
          </div>
        </div>
        <div id="design-selection" className="grid grid-cols-1 sm:grid-cols-3 gap-x-5 lg:gap-x-8 gap-y-8 items-start">
          {selection.map(series => (
            <button type="button" key={series.slug} onClick={event => {
              opener.current = event.currentTarget;
              setActive(series);
            }} aria-haspopup="dialog"
              aria-label={`View ${series.title}`} className="design-entry group text-left">
              <span className="design-mount" style={{ aspectRatio: series.coverRatio, backgroundColor: series.mat }}>
                <img src={`${imageRoot}/${series.slug}-cover.webp`} alt={series.plates[0]} loading="lazy" decoding="async" />
              </span>
              <span className="mt-3 flex justify-between items-center gap-2">
                <span className="font-display font-bold text-xl lg:text-2xl tracking-tight">{series.title}</span>
                <Maximize2 size={16} aria-hidden="true" className="text-[var(--text-muted)] shrink-0" />
              </span>
              <span className="block text-sm text-[var(--text-muted)]">{series.format} · {series.plates.length} {series.plates.length === 1 ? 'image' : 'images'}</span>
            </button>
          ))}
        </div>
      </div>
      {active && <SeriesViewer series={active} onClose={() => {
        setActive(null);
        opener.current?.focus({ preventScroll: true });
      }} />}
    </section>
  );
}
