import { useCallback, useEffect, useRef } from 'react';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';
import './navigation-ink.css';

export type NavOrigin = { x: number; y: number };

export function navigationClickOrigin(event: {
  detail: number;
  currentTarget: HTMLElement;
  clientX: number;
  clientY: number;
}): NavOrigin {
  if (event.detail !== 0) return { x: event.clientX, y: event.clientY };
  const rect = event.currentTarget.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

const COVER = 365;
const HOLD = 95;
const REVEAL = 415;
const TAU = Math.PI * 2;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

// The same number of Bézier segments persists as the six arms soften into ink.
// The reveal uses a different silhouette and opens a hole in the overlay.
function contour(x: number, y: number, radius: number, time: number, opening: boolean) {
  const soft = ease(clamp(time * 1.55));
  const points = Array.from({ length: 12 }, (_, i) => {
    const angle = i * TAU / 12 - Math.PI / 2 + (opening ? 0.29 : -0.10) * soft;
    const ink = 0.94 + 0.091 * Math.sin(i * 2.17 + time * 2.9 + (opening ? 2 : 0))
      + 0.054 * Math.cos(i * 1.05 - time * 3.2);
    const r = radius * mix(i % 2 ? (opening ? 0.55 : 0.32) : 1, ink, soft);
    return [x + Math.cos(angle) * r, y + Math.sin(angle) * r];
  });
  const pair = (a: number, b: number) => a.toFixed(2) + ',' + b.toFixed(2);
  let path = 'M' + pair(points[0][0], points[0][1]);
  for (let i = 0; i < 12; i += 1) {
    const [a, b, c, d] = [-1, 0, 1, 2].map((offset) => points[(i + offset + 12) % 12]);
    const softness = mix(0.055, 0.1667, soft);
    path += 'C' + pair(b[0] + (c[0] - a[0]) * softness, b[1] + (c[1] - a[1]) * softness)
      + ' ' + pair(c[0] - (d[0] - b[0]) * softness, c[1] - (d[1] - b[1]) * softness)
      + ' ' + pair(c[0], c[1]);
  }
  return path + 'Z';
}

const NS = 'http://www.w3.org/2000/svg';

export function useNavigationInk() {
  const { theme, motionEnabled } = useThemeMotion();
  const cleanup = useRef<(() => void) | null>(null);
  useEffect(() => {
    return () => { cleanup.current?.(); };
  }, [motionEnabled, theme]);

  return useCallback((label: string, origin: NavOrigin, swap: () => void) => {
    if (cleanup.current) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!motionEnabled || preference.matches || document.hidden) {
      swap();
      return;
    }

    const svg = document.createElementNS(NS, 'svg');
    const clip = document.createElementNS(NS, 'clipPath');
    const cover = document.createElementNS(NS, 'path');
    const field = document.createElementNS(NS, 'path');
    const title = document.createElementNS(NS, 'text');
    const group = document.createElementNS(NS, 'g');
    svg.classList.add('navigation-ink');
    if (theme === 'studio') svg.classList.add('navigation-ink--studio');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    clip.id = 'navigation-ink-cover';
    clip.append(cover);
    group.setAttribute('clip-path', 'url(#navigation-ink-cover)');
    field.setAttribute('fill-rule', 'evenodd');
    title.setAttribute('text-anchor', 'middle');
    title.setAttribute('dominant-baseline', 'central');
    title.textContent = label;
    group.append(title);
    svg.append(clip, field, group);
    document.body.append(svg);

    let width = 1;
    let height = 1;
    let x = 0;
    let y = 0;
    let maxRadius = 0;
    let rectangle = '';
    const measure = () => {
      width = svg.clientWidth || window.innerWidth;
      height = svg.clientHeight || window.innerHeight;
      x = Math.min(width, Math.max(0, origin.x));
      y = Math.min(height, Math.max(0, origin.y));
      // 1.47 leaves room for the shortest lobe and the curvature between lobes.
      maxRadius = 1.47 * Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
      rectangle = 'M0 0H' + width + 'V' + height + 'H0Z';
      svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
      title.setAttribute('x', String(width / 2));
      title.setAttribute('y', String(height / 2));
    };
    measure();

    let frame = 0;
    let watchdog = 0;
    let swapped = false;
    const finish = () => {
      if (cleanup.current !== finish) return;
      cleanup.current = null;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(watchdog);
      window.removeEventListener('resize', measure);
      window.removeEventListener('popstate', finish);
      window.removeEventListener('hashchange', finish);
      window.removeEventListener('keydown', onEscape);
      svg.removeEventListener('wheel', blockWheel);
      document.removeEventListener('visibilitychange', onHidden);
      preference.removeEventListener('change', onReduce);
      svg.remove();
    };
    const commit = () => {
      if (swapped) return;
      swapped = true;
      try { swap(); }
      catch (error) { finish(); console.error('Could not complete portfolio navigation:', error); }
    };
    const blockWheel = (event: WheelEvent) => event.preventDefault();
    const onEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') finish(); };
    const onHidden = () => { if (document.hidden) { commit(); finish(); } };
    const onReduce = () => { if (preference.matches) { commit(); finish(); } };
    cleanup.current = finish;
    window.addEventListener('resize', measure);
    window.addEventListener('popstate', finish);
    window.addEventListener('hashchange', finish);
    window.addEventListener('keydown', onEscape);
    svg.addEventListener('wheel', blockWheel, { passive: false });
    document.addEventListener('visibilitychange', onHidden);
    preference.addEventListener('change', onReduce);
    watchdog = window.setTimeout(() => { commit(); finish(); }, 1750);

    const start = performance.now();
    let coveredAt: number | undefined;
    let committedAt: number | undefined;
    const draw = (now: number) => {
      if (!cleanup.current) return;
      const elapsed = Math.max(0, now - start);
      if (elapsed < COVER) {
        const p = elapsed / COVER;
        const shape = contour(x, y, mix(13, maxRadius, ease(p)), p, false);
        field.setAttribute('d', shape);
        cover.setAttribute('d', shape);
        title.setAttribute('opacity', String(ease(clamp((elapsed - 130) / 250))));
      } else if (coveredAt === undefined) {
        field.setAttribute('d', rectangle);
        cover.setAttribute('d', rectangle);
        title.setAttribute('opacity', '1');
        coveredAt = now;
        // Yield a frame with full coverage before changing the underlying page.
      } else {
        if (committedAt === undefined) {
          commit();
          if (!cleanup.current) return;
          committedAt = performance.now();
        }
        const holdElapsed = Math.max(0, now - committedAt);
        if (holdElapsed < HOLD) {
          title.setAttribute('opacity', String(1 - ease(clamp((holdElapsed - 30) / 65))));
        }
        if (holdElapsed >= HOLD) {
          const p = clamp((holdElapsed - HOLD) / REVEAL);
          if (p === 1) { finish(); return; }
          if (title.getAttribute('opacity') !== '0') title.setAttribute('opacity', '0');
          field.setAttribute('d', rectangle + contour(x, y, mix(2, maxRadius, ease(p)), p, true));
        }
      }
      frame = window.requestAnimationFrame(draw);
    };
    draw(start);
  }, [motionEnabled, theme]);
}
