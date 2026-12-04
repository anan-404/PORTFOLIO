import { useLayoutEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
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
  const viewport = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const pan = useRef<{ pointerId: number; x: number; y: number; left: number; top: number } | null>(null);
  const zoomPoint = useRef({ x: .5, y: .5 });
  const suppressClick = useRef(false);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [artwork, setArtwork] = useState({ slug: projects[active].slug, index: 0 });
  const [zoom, setZoom] = useState(false);
  const project = projects[active];
  const index = artwork.slug === project.slug ? artwork.index : 0;
  const image = project.plates[index];
  const count = project.plates.length;
  const scale = Math.min(1, size.width / image.width, size.height / image.height);
  const fittedWidth = Math.round(image.width * scale);
  const fittedHeight = Math.round(image.height * scale);
  const canZoom = scale > 0 && scale < .95;

  useLayoutEffect(() => {
    const element = dialog.current;
    const frame = stage.current;
    if (!element || !frame) return;
    element.showModal();
    back.current?.focus({ preventScroll: true });

    const measure = () => {
      setSize({ width: frame.clientWidth, height: frame.clientHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);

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
        { opacity: 1, offset: .7 },
        { transform: 'none', opacity: 0 },
      ], { duration: 600, easing: 'cubic-bezier(.22, 1, .36, 1)' });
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

  useLayoutEffect(() => {
    const frame = viewport.current;
    if (!frame) return;
    const { x, y } = zoomPoint.current;
    frame.scrollLeft = zoom ? (frame.scrollWidth - image.width) / 2 + image.width * x - frame.clientWidth / 2 : 0;
    frame.scrollTop = zoom ? (frame.scrollHeight - image.height) / 2 + image.height * y - frame.clientHeight / 2 : 0;
  }, [zoom, image.width, image.height, size]);

  function toggleZoom(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail > 0 && suppressClick.current) return;
    if (!zoom) {
      const bounds = event.currentTarget.getBoundingClientRect();
      zoomPoint.current = event.detail === 0 ? { x: .5, y: .5 } : {
        x: (event.clientX - bounds.left) / bounds.width,
        y: (event.clientY - bounds.top) / bounds.height,
      };
    }
    setZoom(!zoom);
  }

  function movePan(event: PointerEvent<HTMLButtonElement>) {
    const start = pan.current;
    if (start?.pointerId !== event.pointerId) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (!suppressClick.current && Math.hypot(x, y) < 5) return;
    suppressClick.current = true;
    viewport.current?.scrollTo(start.left - x, start.top - y);
  }

  function stepArtwork(direction: number) {
    const next = index + direction;
    if (next < 0 || next >= count) return;
    setZoom(false);
    setArtwork({ slug: project.slug, index: next });
  }

  function stepProject(direction: number) {
    const next = active + direction;
    if (!projects[next]) return;
    setZoom(false);
    setArtwork({ slug: projects[next].slug, index: 0 });
    onProjectChange(next);
  }

  const artworkImage = (fittedWidth > 0 || zoom) && (
    <img src={image.src} alt={image.alt} width={image.width} height={image.height} draggable={false}
      srcSet={!zoom && index === 0 && fittedWidth
        ? `${project.cover.src} ${project.cover.width}w, ${image.src} ${image.width}w`
        : undefined}
      sizes={fittedWidth ? `${fittedWidth}px` : undefined}
      style={{ width: zoom ? image.width : fittedWidth, height: zoom ? image.height : fittedHeight }} />
  );

  return (
    <dialog ref={dialog} className="museum-exhibition" data-lenis-prevent aria-labelledby="museum-project-title"
      onCancel={event => {
        event.preventDefault();
        if (zoom) setZoom(false);
        else onClose();
      }}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const direction = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
        if (zoom && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
          event.preventDefault();
          viewport.current?.scrollBy(direction * 48, event.key === 'ArrowUp' ? -48 : event.key === 'ArrowDown' ? 48 : 0);
        } else if (direction && count > 1) {
          event.preventDefault();
          stepArtwork(direction);
        }
      }}>
      <header className="museum-top">
        <button ref={back} type="button" onClick={onClose}><ArrowLeft size={18} aria-hidden="true" /> Back to Archive</button>
      </header>

      <div ref={stage} className="museum-stage">
        <div ref={viewport} className="museum-stage-viewport" data-zoom={zoom}
          onPointerDownCapture={event => {
            if (event.isPrimary) suppressClick.current = false;
          }}
          onTouchStart={event => {
            if (event.touches.length > 1) suppressClick.current = true;
            const touch = event.touches[0];
            swipe.current = !zoom && event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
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
                onClick={toggleZoom}
                onPointerDown={event => {
                  const frame = viewport.current;
                  if (!frame || !zoom || event.pointerType === 'touch' || event.button !== 0) return;
                  pan.current = {
                    pointerId: event.pointerId, x: event.clientX, y: event.clientY,
                    left: frame.scrollLeft, top: frame.scrollTop,
                  };
                  event.currentTarget.setPointerCapture(event.pointerId);
                }}
                onPointerMove={movePan}
                onPointerUp={movePan}
                onLostPointerCapture={() => { pan.current = null; }}>
                {artworkImage}
              </button>
            ) : artworkImage}
          </div>
        </div>
      </div>

      <footer className="museum-bottom">
        <h3 id="museum-project-title">{project.title}</h3>
        {count > 1 && (
          <nav className="museum-artwork-nav" aria-label="Artwork navigation">
            <button type="button" aria-label="Previous artwork" aria-disabled={index === 0}
              onClick={() => stepArtwork(-1)}><ChevronLeft size={21} aria-hidden="true" /></button>
            <span aria-hidden="true">{index + 1} / {count}</span>
            <button type="button" aria-label="Next artwork" aria-disabled={index === count - 1}
              onClick={() => stepArtwork(1)}><ChevronRight size={21} aria-hidden="true" /></button>
          </nav>
        )}
        <nav className="museum-project-nav" aria-label="Project navigation">
          <button type="button" aria-label="Previous project" aria-disabled={active === 0}
            onClick={() => stepProject(-1)}><ArrowLeft size={16} aria-hidden="true" /><span>Previous project</span></button>
          <button type="button" aria-label="Next project" aria-disabled={active === projects.length - 1}
            onClick={() => stepProject(1)}><span>Next project</span><ArrowRight size={16} aria-hidden="true" /></button>
        </nav>
        <span className="sr-only" role="status">{project.title}. Artwork {index + 1} of {count}. {image.alt}</span>
      </footer>
    </dialog>
  );
}
