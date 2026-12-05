import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';
import './theme-toggle-glass.css';

const distance = 41;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

export function ThemeTogglePill() {
  const { theme, toggleTheme, motionEnabled } = useThemeMotion();
  const dark = theme === 'studio';
  const end = dark ? 1 : 0;
  const drag = useRef<{ id: number; x: number; from: number; moved: boolean } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const suppressClick = useRef(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  useEffect(() => {
    window.clearTimeout(timer.current);
    timer.current = undefined;
    setProgress(null);
    return () => window.clearTimeout(timer.current);
  }, [theme]);

  function commit(button: HTMLButtonElement) {
    if (timer.current !== undefined) return;
    const box = button.getBoundingClientRect();
    const swap = () => toggleTheme(box.left + box.width / 2, box.top + box.height / 2);
    if (!motionEnabled) return swap();
    setProgress(1 - end);
    timer.current = window.setTimeout(() => {
      timer.current = undefined;
      swap();
    }, 285);
  }
  function down(e: PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || e.button !== 0 || timer.current !== undefined) return;
    suppressClick.current = false;
    drag.current = { id: e.pointerId, x: e.clientX, from: end, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) < 4) return;
    d.moved = true;
    setDragging(true);
    if (motionEnabled) setProgress(clamp(d.from + dx / distance));
  }
  function finish(e: PointerEvent<HTMLButtonElement>, canceled: boolean) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    setDragging(false);
    if (!d.moved) return;
    suppressClick.current = true;
    const p = clamp(d.from + (e.clientX - d.x) / distance);
    if (!canceled && (d.from === 0 ? p >= .5 : p <= .5)) commit(e.currentTarget);
    else setProgress(null);
  }
  const style = { '--glass-travel': distance + 'px', '--glass-position': progress ?? end } as CSSProperties;
  return (
    <button type="button" className="swiss-pill theme-glass" style={style}
      aria-label="Dark theme" aria-pressed={dark}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      data-dragging={dragging} data-motion={motionEnabled ? 'on' : 'off'}
      onPointerDown={down} onPointerMove={move}
      onPointerUp={e => finish(e, false)} onPointerCancel={e => finish(e, true)}
      onLostPointerCapture={e => finish(e, true)}
      onClick={e => {
        if (e.detail > 0 && suppressClick.current) { suppressClick.current = false; return; }
        commit(e.currentTarget);
      }}>
      <span className="theme-glass__track" aria-hidden="true">
        <span className="theme-glass__label theme-glass__label--light">Light</span>
        <span className="theme-glass__label theme-glass__label--dark">Dark</span>
        <span className="theme-glass__lens">
          <Sun className="theme-glass__sun" />
          <Moon className="theme-glass__moon" />
        </span>
      </span>
    </button>
  );
}
