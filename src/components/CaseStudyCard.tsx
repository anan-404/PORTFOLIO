import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, Clock } from 'lucide-react';
import { CaseStudy } from '../types/index.ts';

interface CaseStudyCardProps {
  study: CaseStudy;
  index: number;
  onSelect: (study: CaseStudy) => void;
}

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ study, index, onSelect }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <article
      onClick={() => onSelect(study)}
      className="group cursor-pointer flex flex-col justify-between border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 rounded-lg overflow-hidden transition-all duration-300 hover:border-stone-400 dark:hover:border-stone-600 hover:shadow-md"
      tabIndex={0}
      role="button"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(study);
        }
      }}
      aria-label={`Read case study: ${study.title}`}
    >
      <div>
        {/* Media Container with Lazy-Loading Blur Backdrop */}
        <div className="relative aspect-[16/10] overflow-hidden bg-stone-100 dark:bg-stone-800">
          <img
            src={study.heroImage}
            alt={study.heroImageAlt}
            className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
              imageLoaded ? 'opacity-100 filter-none' : 'opacity-0 blur-sm'
            }`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setImageLoaded(true)}
          />

          {/* Fallback container if image fails or before load */}
          {!imageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-stone-100 dark:bg-stone-800 text-stone-400 text-xs font-mono">
              Loading documentation...
            </div>
          )}

          {/* Floating Subtle Chapter Indicator */}
          <div className="absolute top-3 left-3 bg-stone-950/70 backdrop-blur-xs text-stone-200 font-mono text-xs px-2.5 py-1 rounded-sm">
            Case No. 0{index + 1}
          </div>

          <div className="absolute top-3 right-3 bg-stone-950/70 backdrop-blur-xs text-stone-200 p-1.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8">
          {/* Clean Unboxed Metadata with Typographic Separator */}
          <div className="flex items-center gap-2 text-xs font-mono text-stone-500 dark:text-stone-400 mb-3">
            <span>{study.discipline}</span>
            <span aria-hidden="true">·</span>
            <span>{study.year}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3 inline" />
              {study.readingTimeMinutes} min read
            </span>
          </div>

          {/* Title */}
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-stone-900 dark:text-stone-100 group-hover:text-stone-700 dark:group-hover:text-stone-300 transition-colors leading-snug mb-3">
            {study.title}
          </h3>

          {/* Summary */}
          <p className="text-stone-600 dark:text-stone-300 text-sm leading-relaxed mb-6 line-clamp-3">
            {study.summary}
          </p>

          {/* Iterative Deliverables Highlight */}
          <div className="pt-4 border-t border-stone-100 dark:border-stone-800/80">
            <div className="text-[11px] font-mono uppercase tracking-wider text-stone-400 dark:text-stone-500 mb-2">
              Key Methodology Pivots
            </div>
            <div className="text-xs text-stone-700 dark:text-stone-300 italic">
              "{study.designThinkingStages[0]?.pivotDecision}"
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer / CTA */}
      <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-0 flex items-center justify-between text-xs font-mono">
        <span className="text-stone-500 dark:text-stone-400">
          Client: {study.client.split(',')[0]}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-stone-900 dark:text-stone-100 group-hover:translate-x-0.5 transition-transform">
          Deep Dive <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </article>
  );
};
