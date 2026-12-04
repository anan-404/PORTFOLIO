import React, { useEffect, useRef } from 'react';
import { bindWeatherToggle } from './weather-toggle-gesture.js';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';
import './theme-toggle-weather.css';

const artwork = (mode: string) => `${import.meta.env.BASE_URL}assets/theme-toggle/${mode}.webp`;

const Scene = ({ night = false }: { night?: boolean }) => {
  const mode = night ? 'night' : 'day';
  const src = artwork(mode);
  return (
    <span className={`weather-toggle__scene weather-toggle__scene--${mode}`}>
      <img className="weather-toggle__image" src={src} alt="" draggable={false} />
      <span className="weather-toggle__mask weather-toggle__mask--orb">
        <img className="weather-toggle__image weather-toggle__orb" src={src} alt="" draggable={false} />
      </span>
      {night && (
        <span className="weather-toggle__mask weather-toggle__mask--bolt">
          <img className="weather-toggle__image" src={src} alt="" draggable={false} />
        </span>
      )}
    </span>
  );
};

export const ThemeTogglePill: React.FC = () => {
  const { theme, toggleTheme, motionEnabled } = useThemeMotion();
  const isStudio = theme === 'studio';
  const button = useRef<HTMLButtonElement>(null);
  const latestToggle = useRef(toggleTheme);
  latestToggle.current = toggleTheme;
  useEffect(() => {
    if (!button.current) return;
    return bindWeatherToggle(button.current, (x: number, y: number) => latestToggle.current(x, y));
  }, []);

  return (
    <button
      type="button"
      className="swiss-pill weather-toggle"
      data-mode={isStudio ? 'night' : 'day'}
      data-motion={motionEnabled ? 'on' : 'off'}
      aria-label="Dark theme"
      aria-pressed={isStudio}
      title={isStudio ? 'Switch to Light Paper Mode' : 'Switch to Dark Studio Mode'}
      ref={button}
    >
      <span className="weather-toggle__art" aria-hidden="true">
        <Scene />
        <Scene night />
      </span>
    </button>
  );
};
