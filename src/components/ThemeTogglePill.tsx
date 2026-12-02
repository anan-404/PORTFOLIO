import React from 'react';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

export const ThemeTogglePill: React.FC = () => {
  const { theme, toggleTheme } = useThemeMotion();
  const isStudio = theme === 'studio';

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    toggleTheme(centerX, centerY);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Toggle dark and light theme"
      aria-pressed={isStudio}
      title={isStudio ? 'Switch to Light Paper Mode' : 'Switch to Dark Studio Mode'}
      className={`swiss-pill fixed bottom-6 right-6 z-40 w-[56px] h-[30px] p-[3px] flex items-center cursor-pointer transition-all duration-300 ${
        isStudio
          ? 'bg-[#141416] border border-white/20 shadow-[inset_0_2px_6px_rgba(0,0,0,0.85)]'
          : 'bg-[#141414] border border-black/15 shadow-sm'
      }`}
    >
      <span
        aria-hidden="true"
        className={`swiss-pill-thumb block w-[22px] h-[22px] bg-[#FAFAFA] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isStudio
            ? 'translate-x-[26px] shadow-[0_0_12px_rgba(201,36,27,0.55)] ring-1 ring-[#C9241B]/60'
            : 'translate-x-0'
        }`}
      />
    </button>
  );
};
