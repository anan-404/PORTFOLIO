import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, RefreshCw, GitCommit } from 'lucide-react';
import { BeforeAfterEvolution } from '../types/index.ts';

interface InteractiveBeforeAfterProps {
  evolution: BeforeAfterEvolution;
}

export const InteractiveBeforeAfter: React.FC<InteractiveBeforeAfterProps> = ({ evolution }) => {
  const [activeTab, setActiveTab] = useState<'comparison' | 'initial' | 'refined'>('comparison');

  return (
    <div className="my-10 border border-stone-200 dark:border-stone-800 rounded-lg bg-stone-50/50 dark:bg-stone-900/50 overflow-hidden">
      {/* Header & View Switcher */}
      <div className="p-5 sm:p-6 border-b border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-1">
            <GitCommit className="w-3.5 h-3.5" />
            <span>Iterative Evolution Audit</span>
          </div>
          <h4 className="font-display text-lg sm:text-xl font-semibold text-stone-900 dark:text-stone-100">
            Formative Prototype vs. Shipped Architecture
          </h4>
        </div>

        {/* View Switcher Button Group */}
        <div className="inline-flex items-center p-1 bg-stone-200/70 dark:bg-stone-800/80 rounded-md self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('comparison')}
            className={`px-3 py-1 text-xs font-medium rounded-sm transition-all cursor-pointer ${
              activeTab === 'comparison'
                ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
            }`}
          >
            Side-by-Side
          </button>
          <button
            onClick={() => setActiveTab('initial')}
            className={`px-3 py-1 text-xs font-medium rounded-sm transition-all cursor-pointer ${
              activeTab === 'initial'
                ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
            }`}
          >
            Early Concept
          </button>
          <button
            onClick={() => setActiveTab('refined')}
            className={`px-3 py-1 text-xs font-medium rounded-sm transition-all cursor-pointer ${
              activeTab === 'refined'
                ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
            }`}
          >
            Final Architecture
          </button>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="p-6 sm:p-8">
        {(activeTab === 'comparison' || activeTab === 'initial') && (
          <div
            className={`border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 rounded-lg p-6 mb-6 ${
              activeTab === 'comparison' ? 'lg:mb-0' : ''
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-mono text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-stone-400 dark:bg-stone-600" />
              <span>Phase 02 / Early Exploration</span>
            </div>

            <h5 className="font-display text-lg font-semibold text-stone-900 dark:text-stone-100 mb-2">
              {evolution.initialTitle}
            </h5>

            <p className="text-sm text-stone-600 dark:text-stone-400 mb-4 leading-relaxed">
              {evolution.initialDescription}
            </p>

            <div className="pt-4 border-t border-stone-100 dark:border-stone-800">
              <div className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">
                Friction Points & Failure Insights Identified:
              </div>
              <ul className="space-y-2">
                {evolution.initialDefects.map((defect, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-stone-700 dark:text-stone-300">
                    <AlertCircle className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                    <span>{defect}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Separator / Connector for side-by-side */}
        {activeTab === 'comparison' && (
          <div className="my-6 flex items-center justify-center">
            <div className="h-px bg-stone-200 dark:border-stone-800 flex-1" />
            <div className="px-4 py-1.5 rounded-full bg-stone-100 dark:bg-stone-800 text-[11px] font-mono uppercase tracking-widest text-stone-600 dark:text-stone-300 flex items-center gap-1.5">
              <RefreshCw className="w-3 h-3" />
              <span>Iterative Pivot Based on 42 Usability Hours</span>
            </div>
            <div className="h-px bg-stone-200 dark:border-stone-800 flex-1" />
          </div>
        )}

        {(activeTab === 'comparison' || activeTab === 'refined') && (
          <div className="border border-stone-400/80 dark:border-stone-600 bg-white dark:bg-stone-950 rounded-lg p-6 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-mono text-stone-800 dark:text-stone-200 uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-stone-900 dark:bg-stone-100" />
              <span>Phase 05 / Production Shipped Artifact</span>
            </div>

            <h5 className="font-display text-lg font-semibold text-stone-900 dark:text-stone-100 mb-2">
              {evolution.refinedTitle}
            </h5>

            <p className="text-sm text-stone-600 dark:text-stone-400 mb-4 leading-relaxed">
              {evolution.refinedDescription}
            </p>

            <div className="pt-4 border-t border-stone-100 dark:border-stone-800">
              <div className="text-xs font-mono uppercase tracking-wider text-stone-800 dark:text-stone-200 font-semibold mb-2">
                Validated Human-Factors Outcomes:
              </div>
              <ul className="space-y-2">
                {evolution.refinedBenefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-stone-800 dark:text-stone-200">
                    <CheckCircle2 className="w-4 h-4 text-stone-900 dark:text-stone-100 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
