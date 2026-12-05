import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { DesignSeries } from '../data/design';

export type ExhibitionOrigin = { bounds: DOMRect; src: string } | null;

interface ExhibitionProps {
  projects: DesignSeries[];
  active: number;
  origin: ExhibitionOrigin;
  motionEnabled: boolean;
  onProjectChange: (index: number) => void;
  onClose: () => void;
}

export function MuseumExhibition({ projects, active, origin, motionEnabled, onProjectChange, onClose }: ExhibitionProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const fittedFrame = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const [size, setSize] = useState({ width: 0, height: 0, expandedWidth: 0, expandedHeight: 0 });
  const [artwork, setArtwork] = useState({ slug: projects[active].slug, index: 0 });
  const [zoom, setZoom] = useState(false);
  const project = projects[active];
  const index = artwork.slug === project.slug ? artwork.index : 0;
  const image = project.plates[index];
  const groups = project.artworkGroups;
  const end = groups?.find(candidate => candidate.start > index)?.start ?? project.plates.length;
  const group = groups?.find((candidate, i) => index >= candidate.start && index < (groups[i + 1]?.start ?? project.plates.length));
  const first = group?.start ?? 0;
  const count = end - first;
  const position = index - first + 1;
  const scale = Math.min(1, size.width / image.width, size.height / image.height);
  const expandedScale = Math.min(1.5, size.expandedWidth / image.width, size.expandedHeight / image.height);
  const canZoom = scale > 0 && expandedScale > scale * 1.02;
  const displayScale = zoom ? Math.max(scale, expandedScale) : scale;
  const displayWidth = Math.round(image.width * displayScale);
  const displayHeight = Math.round(image.height * displayScale);

  useLayoutEffect(() => {
    const element = dialog.current;
    const frame = fittedFrame.current;
    const fullFrame = stage.current;
    if (!element || !frame || !fullFrame) return;
    element.showModal();
    back.current?.focus({ preventScroll: true });

    const measure = () => {
      setSize({
        width: frame.clientWidth, height: frame.clientHeight,
        expandedWidth: fullFrame.clientWidth, expandedHeight: fullFrame.clientHeight,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(fullFrame);

    const animate = motionEnabled && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (animate && origin && frame.clientWidth && frame.clientHeight) {
      const plate = projects[active].plates[0];
      const fit = Math.min(1, frame.clientWidth / plate.width, frame.clientHeight / plate.height);
      const targetWidth = Math.round(plate.width * fit);
      const targetHeight = Math.round(plate.height * fit);
      const frameBounds = frame.getBoundingClientRect();
      const left = frameBounds.left + (frameBounds.width - targetWidth) / 2;
      const top = frameBounds.top + (frameBounds.height - targetHeight) / 2;
      const { bounds } = origin;
      const flight = new Image();
      flight.src = origin.src;
      flight.alt = '';
      flight.setAttribute('aria-hidden', 'true');
      flight.className = 'museum-flight';
      Object.assign(flight.style, { left: `${left}px`, top: `${top}px`, width: `${targetWidth}px`, height: `${targetHeight}px` });
      element.append(flight);
      const animation = flight.animate([
        { transform: `translate(${bounds.left - left}px, ${bounds.top - top}px) scale(${bounds.width / targetWidth}, ${bounds.height / targetHeight})` },
        { transform: 'none' },
      ], { duration: 440, easing: 'cubic-bezier(.22, 1, .36, 1)' });
      animation.onfinish = () => flight.remove();

      // Choosing another artwork or project cancels the opening transition.
      const stopFlight = (event: Event) => {
        if (event.type === 'click' || (event instanceof KeyboardEvent && event.key.startsWith('Arrow'))) {
          animation.cancel();
          flight.remove();
        }
      };
      element.addEventListener('click', stopFlight);
      element.addEventListener('keydown', stopFlight);
      return () => {
        observer.disconnect();
        animation.cancel();
        flight.remove();
        element.removeEventListener('click', stopFlight);
        element.removeEventListener('keydown', stopFlight);
        element.close();
      };
    }

    return () => {
      observer.disconnect();
      element.close();
    };
    // Measure and animate only the opening artwork. Adjacent projects stay in the same dialog.
  }, []);

  function toggleZoom(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail > 0 && suppressClick.current) return;
    setZoom(previous => !previous);
  }

  function stepArtwork(direction: number) {
    const next = index + direction;
    if (next < first || next >= end) return;
    setZoom(false);
    setArtwork({ slug: project.slug, index: next });
  }

  function selectGroup(start: number) {
    setZoom(false);
    setArtwork({ slug: project.slug, index: start });
  }

  function stepProject(direction: number) {
    const next = active + direction;
    if (!projects[next]) return;
    setZoom(false);
    setArtwork({ slug: projects[next].slug, index: 0 });
    onProjectChange(next);
  }

  const artworkImage = displayWidth > 0 && (
    <img src={image.src} alt={image.alt} width={image.width} height={image.height} draggable={false}
      style={{ width: displayWidth, height: displayHeight }} />
  );

  return (
    <dialog ref={dialog} className="museum-exhibition" data-lenis-prevent aria-labelledby="museum-project-title"
      onClick={event => {
        if (event.target === event.currentTarget ||
          event.target === viewport.current ||
          (event.target instanceof HTMLElement && event.target.classList.contains('museum-stage-mat'))) onClose();
      }}
      onCancel={event => {
        event.preventDefault();
        if (zoom) setZoom(false);
        else onClose();
      }}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const direction = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
        if (direction && count > 1) {
          event.preventDefault();
          stepArtwork(direction);
        }
      }}>
      <header className="museum-top">
        <button ref={back} type="button" onClick={onClose}><ArrowLeft size={18} aria-hidden="true" /> Back to Archive</button>
        {groups && (
          <div className="museum-artwork-groups" role="group" aria-label="Studio Looks collections">
            {groups.map(collection => (
              <button key={collection.start} type="button" aria-pressed={collection === group}
                onClick={() => { if (collection !== group) selectGroup(collection.start); }}>{collection.title}</button>
            ))}
          </div>
        )}
      </header>

      <div ref={stage} className="museum-stage" style={{ "--art-width": displayWidth + "px" } as CSSProperties}>
        <div ref={fittedFrame} className="museum-stage-fit" aria-hidden="true" />
        <div ref={viewport} className="museum-stage-viewport" data-zoom={zoom}
          onPointerDownCapture={event => {
            if (event.isPrimary) suppressClick.current = false;
          }}
          onTouchStart={event => {
            if (event.touches.length > 1) suppressClick.current = true;
            const touch = event.touches[0];
            swipe.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
          }}
          onTouchCancel={() => { swipe.current = null; }}
          onTouchEnd={event => {
            const start = swipe.current;
            swipe.current = null;
            if (!start || event.touches.length) return;
            const touch = event.changedTouches[0];
            const x = touch.clientX - start.x;
            const y = touch.clientY - start.y;
            if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y) * 1.5) {
              suppressClick.current = true;
              stepArtwork(x < 0 ? 1 : -1);
            }
          }}>
          <div className="museum-stage-mat" key={image.src}>
            {canZoom || zoom ? (
              <button type="button" className="museum-zoom-target" aria-label={zoom ? 'Zoom out of artwork' : 'Zoom in on artwork'}
                onClick={toggleZoom}>
                {artworkImage}
              </button>
            ) : artworkImage}
          </div>
        </div>
        {count > 1 && (
          <nav className="museum-artwork-nav" aria-label="Artwork navigation">
            <button type="button" aria-label="Previous artwork" aria-disabled={index === first}
              onClick={() => stepArtwork(-1)}><ChevronLeft size={21} aria-hidden="true" /></button>
            <button type="button" aria-label="Next artwork" aria-disabled={index === end - 1}
              onClick={() => stepArtwork(1)}><ChevronRight size={21} aria-hidden="true" /></button>
          </nav>
        )}
      </div>

      <footer className="museum-bottom">
        <h3 id="museum-project-title">{project.title}</h3>
        {count > 1 && <span className="museum-artwork-count" aria-hidden="true">{position} / {count}</span>}
        <nav className="museum-project-nav" aria-label="Project navigation">
          <button type="button" aria-label="Previous project" aria-disabled={active === 0}
            onClick={() => stepProject(-1)}><ArrowLeft size={16} aria-hidden="true" /><span>Previous project</span></button>
          <button type="button" aria-label="Next project" aria-disabled={active === projects.length - 1}
            onClick={() => stepProject(1)}><span>Next project</span><ArrowRight size={16} aria-hidden="true" /></button>
        </nav>
        <span className="sr-only" role="status">{project.title}. {group && group.title + ". "}Artwork {position} of {count}. {image.alt}</span>
      </footer>
    </dialog>
  );
}
