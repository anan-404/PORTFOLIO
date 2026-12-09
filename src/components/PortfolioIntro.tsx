import { useCallback, useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';
import { isWritingPage } from '../data/writingSections.ts';
import './portfolio-intro.css';

const lines = ['Multidisciplinary Artist.', 'Build Brands that last.', 'Create Art.'];

function allowsIntroMotion() { return !window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

function isDirectDetailVisit() {
  const { pathname, hash } = window.location;
  return /^\/(?:writing|work)\//.test(pathname)
    || /^#\/?(?:writing|work)\//.test(hash)
    || isWritingPage('/' + hash);
}

export function PortfolioIntro({ children }: { children: ReactNode }) {
  const { motionEnabled } = useThemeMotion();
  const [running, setRunning] = useState(() => motionEnabled && allowsIntroMotion() && !isDirectDetailVisit());
  const [playId, setPlayId] = useState(0);

  // A restored document bypasses React's initial mount. Hash navigation does not trigger pageshow.
  useEffect(() => {
    const replayOnRestore = (event: PageTransitionEvent) => {
      if (!event.persisted || !motionEnabled || !allowsIntroMotion() || isDirectDetailVisit()) return;
      setPlayId(id => id + 1);
      setRunning(true);
    };
    window.addEventListener('pageshow', replayOnRestore);
    return () => window.removeEventListener('pageshow', replayOnRestore);
  }, [motionEnabled]);
  const isPlaying = running && motionEnabled;
  const finish = useCallback(() => setRunning(false), []);

  useLayoutEffect(() => {
    if (!isPlaying) {
      finish();
      return;
    }
    const timeout = window.setTimeout(finish, 5100);
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish();
    };
    window.addEventListener('keydown', escape);
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const respectReducedMotion = (event: MediaQueryListEvent) => { if (event.matches) finish(); };
    motionPreference.addEventListener('change', respectReducedMotion);
    document.documentElement.classList.add('portfolio-intro-active');
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('keydown', escape);
      motionPreference.removeEventListener('change', respectReducedMotion);
      document.documentElement.classList.remove('portfolio-intro-active');
    };
  }, [isPlaying, finish, playId]);

  return (
    <>
      <div inert={isPlaying || undefined}>{children}</div>
      {isPlaying && (
        <div
          className="portfolio-intro"
          aria-label="Portfolio introduction"
          key={playId}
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
