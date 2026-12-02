import React from 'react';
import { VisualDeliverable } from '../data/projects.ts';

interface SmokedGlassAssetCardProps {
  visual: VisualDeliverable;
  index: number;
  onClick: () => void;
}

export const SmokedGlassAssetCard: React.FC<SmokedGlassAssetCardProps> = ({
  visual,
  index,
  onClick,
}) => {
  // Parse title and description from caption
  const rawCaption = visual.caption || '';
  const hasColon = rawCaption.includes(':');
  const title = hasColon
    ? rawCaption.split(':')[0].trim()
    : visual.type === 'carousel'
    ? `Slide ${String(index + 1).padStart(2, '0')}`
    : `Asset ${String(index + 1).padStart(2, '0')}`;
  const description = hasColon ? rawCaption.split(':').slice(1).join(':').trim() : rawCaption;

  const microLabel =
    visual.type === 'carousel'
      ? `${String(index + 1).padStart(2, '0')} / CAROUSEL`
      : `${String(index + 1).padStart(2, '0')} / STATIC`;

  return (
    <article
      onClick={onClick}
      tabIndex={0}
      role="button"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`View full asset: ${title}`}
      className="group relative h-[160px] sm:h-[168px] rounded-[24px] overflow-hidden cursor-pointer transition-all duration-300 ease-out hover:-translate-y-0.5 select-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#9A0002]"
    >
      {/* ==================================================================== */}
      {/* LAYER 1: Ambient Bleed Layer (Back)                                 */}
      {/* Zoomed-in copy of the card's own image softly glowing through glass */}
      {/* ==================================================================== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[24px]" aria-hidden="true">
        <img
          src={visual.mediaUrl}
          alt=""
          className="w-full h-full object-cover scale-150 blur-2xl opacity-30 group-hover:opacity-40 transition-opacity duration-500"
        />
      </div>

      {/* ==================================================================== */}
      {/* LAYER 2: Frosted Smoked Glass Layer (Middle)                         */}
      {/* Rich dark translucent glass with inner specular border & shadow      */}
      {/* ==================================================================== */}
      <div
        className="absolute inset-0 bg-[#121110]/75 dark:bg-[#121110]/80 backdrop-blur-xl backdrop-saturate-150 border border-white/[0.12] rounded-[24px] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_32px_rgba(0,0,0,0.45)] group-hover:border-[#9A0002]/60 transition-colors duration-300 pointer-events-none"
        aria-hidden="true"
      />

      {/* ==================================================================== */}
      {/* LAYER 3: Foreground Content (Front)                                  */}
      {/* Left thumbnail + Right Albert Sans content + View + pill button      */}
      {/* ==================================================================== */}
      <div className="relative z-10 p-3.5 sm:p-4 flex items-center gap-3.5 sm:gap-4 w-full h-full">
        {/* Left: Framed Thumbnail Preview */}
        <div className="w-[88px] sm:w-[94px] h-[112px] sm:h-[118px] rounded-[14px] shrink-0 overflow-hidden border border-white/15 bg-black/50 shadow-md relative flex items-center justify-center">
          <img
            src={visual.mediaUrl}
            alt={visual.altText || title}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Right: Structured Content */}
        <div className="flex flex-col justify-between h-[112px] sm:h-[118px] w-full min-w-0 pr-1">
          <div>
            {/* Top Micro-label */}
            <div className="text-[11px] font-sans tracking-[0.06em] uppercase text-white/55 mb-1 truncate font-medium">
              {microLabel}
            </div>

            {/* Asset Title */}
            <h4 className="font-sans font-semibold text-[14px] sm:text-[15px] text-white/95 leading-snug line-clamp-1 mb-1 group-hover:text-[#F5FFFA] transition-colors">
              {title}
            </h4>

            {/* Description Trimmed */}
            <p className="font-sans text-[12px] sm:text-[13px] text-white/65 leading-snug line-clamp-2 font-light">
              {description}
            </p>
          </div>

          {/* Bottom Sleek Dark Translucent Pill Button */}
          <div className="pt-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-black/50 border border-white/15 px-3 py-1 text-[11px] sm:text-xs font-sans text-white/85 transition-colors duration-200 group-hover:border-white/30 group-hover:bg-black/70 group-hover:text-white shadow-xs">
              <span>View</span>
              <span className="text-[#F5FFFA] font-bold">+</span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
