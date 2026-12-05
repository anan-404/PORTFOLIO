import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';
import './portfolio-intro.css';

const seenKey = 'portfolio-type-intro-v1';
const lastPlayKey = 'portfolio-type-intro-last-play';
const cooldown = 24 * 60 * 60 * 1000;
const lines = ['Multidisciplinary Artist.', 'Build Brands that last.', 'Create Art.'];

function shouldPlayIntro() {
  if (window.location.pathname !== '/' || (window.location.hash && window.location.hash !== '#home')) return false;
  if (new URLSearchParams(window.location.search).get('intro') === 'replay') return true;
  try {
    if (sessionStorage.getItem(seenKey) === '1') return false;
    return Date.now() - Number(localStorage.getItem(lastPlayKey) || 0) >= cooldown;
  } catch {
    return false;
  }
}

export function PortfolioIntro({ children }: { children: ReactNode }) {
  const { motionEnabled } = useThemeMotion();
  const [running, setRunning] = useState(() => motionEnabled && shouldPlayIntro());
  const isPlaying = running && motionEnabled;
  const finish = useCallback(() => setRunning(false), []);

  useEffect(() => {
    if (!isPlaying) {
      finish();
      return;
    }
    try { sessionStorage.setItem(seenKey, '1'); localStorage.setItem(lastPlayKey, String(Date.now())); } catch { /* Storage may be disabled. */ }
    const timeout = window.setTimeout(finish, 5100);
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish();
    };
    window.addEventListener('keydown', escape);
    window.addEventListener('wheel', finish, { passive: true });
    document.documentElement.classList.add('portfolio-intro-active');
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('keydown', escape);
      window.removeEventListener('wheel', finish);
      document.documentElement.classList.remove('portfolio-intro-active');
    };
  }, [isPlaying, finish]);

  return (
    <>
      <div inert={isPlaying || undefined}>{children}</div>
      {isPlaying && (
        <div
          className="portfolio-intro"
          aria-label="Portfolio introduction"
          onTouchMove={finish}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && event.animationName === 'portfolio-intro-fade') finish();
          }}
        >
          <div className="portfolio-intro__wash" aria-hidden="true">
            <i /><i /><i />
          </div>
          <div className="portfolio-intro__titles" aria-hidden="true">
            {lines.map((line) => <p key={line}><span>{line}</span></p>)}
          </div>
          <button type="button" className="portfolio-intro__skip" onClick={finish}>Skip intro</button>
        </div>
      )}
    </>
  );
}
