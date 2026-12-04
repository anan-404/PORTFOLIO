import React, { useState } from 'react';
import { CURATED_CREDENTIALS, CredentialEntry } from '../data/credentials.ts';
import { CredentialMiniLogo } from './CredentialLogos.tsx';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

interface BentoTileProps {
  item: CredentialEntry;
  index: number;
  variant: 'wide' | 'compact';
  motionEnabled: boolean;
}

/**
 * Mouse-reactive compact Bento credential tile.
 * Reacts visually to pointer tilt & spotlight ONLY (strictly non-clickable).
 */
const BentoCredentialTile: React.FC<BentoTileProps> = ({
  item,
  index,
  variant,
  motionEnabled,
}) => {
  const [pointer, setPointer] = useState({ x: 50, y: 50, rx: 0, ry: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!motionEnabled) {
      setPointer((prev) => (prev.active ? prev : { ...prev, active: true }));
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const ry = ((px - 50) / 50) * 6;
    const rx = -((py - 50) / 50) * 6;
    setPointer({ x: px, y: py, rx, ry, active: true });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 50, y: 50, rx: 0, ry: 0, active: false });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform:
          motionEnabled && pointer.active
            ? `perspective(600px) rotateX(${pointer.rx}deg) rotateY(${pointer.ry}deg) translateY(-3px)`
            : 'perspective(600px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transition: pointer.active
          ? 'transform 90ms ease-out, border-color 200ms ease-out'
          : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1), border-color 200ms ease-out',
      }}
      className={`relative shrink-0 select-none cursor-default border bg-[var(--bg-surface)] px-4 py-3.5 flex flex-col justify-between overflow-hidden ${
        pointer.active ? 'border-[#C9241B]' : 'border-[var(--border-hairline)]'
      } ${
        variant === 'wide'
          ? 'w-[285px] sm:w-[320px] h-[118px]'
          : 'w-[228px] sm:w-[250px] h-[118px]'
      }`}
    >
      {/* Pointer-Reactive Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(150px circle at ${pointer.x}% ${pointer.y}%, rgba(201, 36, 27, 0.13), transparent 72%)`,
        }}
      />

      {/* Top Row: Original Brand Logo + Index */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 border border-[var(--border-hairline)] bg-[var(--bg-gallery)] flex items-center justify-center shrink-0">
            <CredentialMiniLogo type={item.logoType} className="w-4.5 h-4.5" />
          </div>
          <span className="micro-label text-[var(--text-muted)] truncate">
            {item.provider}
          </span>
        </div>

        <span
          className={`font-sans text-[11px] font-bold tracking-[0.1em] shrink-0 transition-colors ${
            pointer.active ? 'text-[#C9241B]' : 'text-[var(--text-muted)]'
          }`}
        >
          {String((index % CURATED_CREDENTIALS.length) + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Bottom Row: Title + Compact Skill Focus */}
      <div className="relative z-10 min-w-0">
        <h3 className="font-display text-xs sm:text-[13px] font-bold tracking-[-0.015em] text-[var(--text-ink)] truncate">
          {item.title}
        </h3>
        {item.description && (
          <p className="font-sans text-[11px] text-[var(--text-muted)] mt-0.5 truncate">
            {item.description}
          </p>
        )}
      </div>
    </div>
  );
};

export const CredentialsSection: React.FC = () => {
  const { motionEnabled } = useThemeMotion();
  const streamItems = [...CURATED_CREDENTIALS, ...CURATED_CREDENTIALS];

  const getVariant = (idx: number): 'wide' | 'compact' =>
    idx % 3 === 0 || idx % 5 === 0 ? 'wide' : 'compact';

  return (
    <section
      id="credentials"
      className="relative z-10 pb-16 md:pb-24 bg-transparent border-b border-[var(--border-hairline)] scroll-mt-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="mt-14 pt-12 border-t border-[var(--border-hairline)] mb-8">
          <h2
            className="font-display font-bold text-[var(--text-ink)]"
            style={{
              fontSize: 'clamp(1.85rem, 3.4vw, 2.8rem)',
              lineHeight: 0.96,
              letterSpacing: '-0.035em',
            }}
          >
            Continued Learning &amp;{' '}
            <em className="font-serif italic font-normal text-[#C9241B]">
              Skilling
            </em>
          </h2>
        </div>
      </div>

      {/* Compact Small-Line Bento Strip Moving Left to Right */}
      <div className="credentials-strip w-full border-y border-[var(--border-hairline)] bg-[var(--bg-bone)]/75 py-4 overflow-hidden">
        <div
          className={
            motionEnabled
              ? 'animate-marquee-ltr flex items-stretch gap-3.5 px-2'
              : 'flex flex-wrap justify-center gap-3.5 max-w-7xl mx-auto px-6'
          }
        >
          {(motionEnabled ? streamItems : CURATED_CREDENTIALS).map((item, index) => (
            <BentoCredentialTile
              key={`${item.id}-${index}`}
              item={item}
              index={index}
              variant={getVariant(index)}
              motionEnabled={motionEnabled}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
