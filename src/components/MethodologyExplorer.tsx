import React, { useState } from 'react';
import { Compass, GitBranch, ArrowRight, CheckCircle, Search, Layers, Cpu, Eye, ShieldAlert } from 'lucide-react';
import { DESIGN_PATTERNS } from '../data/patterns.ts';
import { CASE_STUDIES } from '../data/caseStudies.ts';
import { CaseStudy } from '../types/index.ts';

interface MethodologyExplorerProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

export const MethodologyExplorer: React.FC<MethodologyExplorerProps> = ({ onSelectCaseStudy }) => {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [patternCategory, setPatternCategory] = useState<string>('all');

  // Stages representing the studio's 5-stage iterative cycle
  const stages = [
    {
      num: '01',
      title: 'Ethnographic Discovery & Cognitive Mapping',
      lead: 'Deconstructing real user behavioral environments before sketching a single screen.',
      activities: [
        'Contextual inquiry and active operator shadowing',
        'Cognitive walkthroughs under simulated high-stress conditions',
        'Biomechanical reach envelopes and eye-gaze tracking',
        'Friction taxonomy and heuristic breakdown documentation'
      ],
      rule: 'Assumption eradication: No hypothesis is valid until observed in live operational practice.',
      quote: 'We observe what users do when software fails them—that is where genuine product architecture begins.'
    },
    {
      num: '02',
      title: 'Problem Framing & Tension Vectors',
      lead: 'Distinguishing superficial symptom requests from systemic structural bottlenecks.',
      activities: [
        'How-Might-We tension matrices across conflicting stakeholder goals',
        'Jobs To Be Done (JTBD) emotional, social, and functional mapping',
        'Boundary condition and fatal-state enumeration',
        'Quantitative baseline telemetry and benchmark definition'
      ],
      rule: 'Root cause isolation: Solving the right problem poorly is salvageable; solving the wrong problem perfectly is waste.',
      quote: 'Framing is the architectural keystone. We do not design solutions for unvalidated problems.'
    },
    {
      num: '03',
      title: 'Divergent Exploration & 3-Axis Prototyping',
      lead: 'Mandatory exploration of at least 3 radically divergent interaction paradigms.',
      activities: [
        'Low-fidelity rapid paper, 3D foam, and cardboard tactile mockups',
        'Divergent conceptual prototypes (e.g. Tangible vs Gestural vs Minimal HUD)',
        'Trade-off scoring matrix across cognitive load, latency, and ergonomics',
        'Interactive Python/Arduino or React sandbox test rigs'
      ],
      rule: 'Zero attachment to initial ideas: If none of the 3 approaches fails during stress testing, you have not diverged far enough.',
      quote: 'Divergence prevents premature convergence on generic UI clichés.'
    },
    {
      num: '04',
      title: 'Usability Lab Stress Testing & Iterative Pivots',
      lead: 'Exposing working prototypes to real domain practitioners under measured constraints.',
      activities: [
        'Formative usability tests with 12–40 domain operators',
        'Biomechanical error logging, misclick rates, and task velocity logging',
        'NASA-TLX cognitive workload evaluations',
        'Documented pivot decisions and failure-mode post-mortems'
      ],
      rule: 'Evidence over opinion: Every layout revision requires substantiated test data or physiological proof.',
      quote: 'A failed prototype is not a mistake; it is the only true source of design intelligence.'
    },
    {
      num: '05',
      title: 'Design Systematics & Production Governance',
      lead: 'Codifying verified patterns into scalable design tokens and high-fidelity specifications.',
      activities: [
        'Semantic design token architectures (spacing, typography, states, motion curves)',
        'Sub-pixel tabular number alignment and contrast audits',
        'Hardware STEP models, firmware state machines, and API handoffs',
        'Longitudinal post-launch adoption and efficiency auditing'
      ],
      rule: 'Systemic endurance: Interfaces must withstand years of daily continuous usage without visual decay.',
      quote: 'Design systems are not component catalogs; they are institutional contracts for quality.'
    }
  ];

  const filteredPatterns = patternCategory === 'all'
    ? DESIGN_PATTERNS
    : DESIGN_PATTERNS.filter((p) => p.category.toLowerCase() === patternCategory.toLowerCase());

  const handlePatternClick = (refId: string) => {
    const matched = CASE_STUDIES.find((c) => c.id === refId);
    if (matched) {
      onSelectCaseStudy(matched);
    }
  };

  return (
    <section id="methodology" className="py-20 md:py-28 border-b border-stone-200 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-3">
            <Compass className="w-4 h-4" />
            <span>Process & Architecture</span>
            <span aria-hidden="true">·</span>
            <span>Iterative Framework</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 dark:text-stone-100 tracking-tight mb-6">
            The 5-Stage Iterative Protocol
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-base sm:text-lg leading-relaxed">
            Great deliverables are never the result of a single brilliant leap. They are the cumulative product of 
            structured divergence, empirical user observation, and ruthless failure audits. Here is the exact methodology 
            underpinning our studio's practice.
          </p>
        </div>

        {/* 5-Stage Interactive Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-24">
          {/* Stage Navigation Column */}
          <div className="lg:col-span-5 space-y-2">
            {stages.map((stage, idx) => {
              const isActive = activeStageIndex === idx;
              return (
                <button
                  key={stage.num}
                  onClick={() => setActiveStageIndex(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-lg border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'border-stone-900 dark:border-stone-100 bg-white dark:bg-stone-900 shadow-xs'
                      : 'border-stone-200/80 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-950/50 hover:bg-white dark:hover:bg-stone-900/60'
                  }`}
                  aria-pressed={isActive}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-xs uppercase tracking-wider text-stone-400 dark:text-stone-500">
                      Phase {stage.num}
                    </span>
                    {isActive && (
                      <span className="font-mono text-[11px] uppercase tracking-wider text-stone-900 dark:text-stone-100">
                        Active Stage
                      </span>
                    )}
                  </div>
                  <div className={`font-display text-base sm:text-lg font-semibold ${
                    isActive ? 'text-stone-900 dark:text-stone-50' : 'text-stone-700 dark:text-stone-300'
                  }`}>
                    {stage.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Deep Dive Display */}
          <div className="lg:col-span-7 border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 rounded-lg p-6 sm:p-10 shadow-xs">
            <div className="flex items-center justify-between text-xs font-mono text-stone-400 dark:text-stone-500 mb-4 pb-4 border-b border-stone-100 dark:border-stone-800">
              <span>Methodology Protocol // Stage {stages[activeStageIndex].num}</span>
              <span>100% Deterministic Standards</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100 mb-4">
              {stages[activeStageIndex].title}
            </h3>

            <p className="text-stone-700 dark:text-stone-300 text-base leading-relaxed mb-8">
              {stages[activeStageIndex].lead}
            </p>

            {/* Core Activities */}
            <div className="mb-8">
              <h4 className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-3">
                Key Execution Activities & Artifacts
              </h4>
              <ul className="space-y-2.5">
                {stages[activeStageIndex].activities.map((act, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-stone-800 dark:text-stone-200">
                    <CheckCircle className="w-4 h-4 text-stone-900 dark:text-stone-100 shrink-0 mt-0.5" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Governed Rule */}
            <div className="p-4 sm:p-5 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg mb-6">
              <div className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                Governing Methodological Rule:
              </div>
              <div className="text-sm font-medium text-stone-900 dark:text-stone-100">
                {stages[activeStageIndex].rule}
              </div>
            </div>

            {/* Curatorial Quote */}
            <blockquote className="italic text-stone-500 dark:text-stone-400 text-sm border-l-2 border-stone-300 dark:border-stone-700 pl-4 py-1">
              "{stages[activeStageIndex].quote}"
            </blockquote>
          </div>
        </div>

        {/* Pattern Codex Sub-section */}
        <div id="patterns" className="pt-16 border-t border-stone-200 dark:border-stone-800">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-2">
                <Layers className="w-4 h-4" />
                <span>Pattern Codex</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100 tracking-tight">
                Design Thinking Architectural Patterns
              </h3>
            </div>

            {/* Interactive Filter Tabs (Buttons with click handlers) */}
            <div className="inline-flex items-center p-1 bg-stone-100 dark:bg-stone-900 rounded-lg border border-stone-200 dark:border-stone-800 self-start md:self-auto">
              {['all', 'Research', 'Interaction', 'Cognitive', 'Systems'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setPatternCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer capitalize ${
                    patternCategory === cat
                      ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Patterns Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPatterns.map((pat) => (
              <div
                key={pat.id}
                className="flex flex-col justify-between p-6 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-lg hover:border-stone-400 dark:hover:border-stone-600 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-stone-400 dark:text-stone-500 mb-3">
                    <span className="uppercase tracking-wider">{pat.category} Pattern</span>
                  </div>

                  <h4 className="font-display text-lg font-semibold text-stone-900 dark:text-stone-100 mb-3">
                    {pat.title}
                  </h4>

                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed mb-4">
                    {pat.principle}
                  </p>

                  <div className="pt-3 border-t border-stone-100 dark:border-stone-800/80 text-xs space-y-2">
                    <div>
                      <span className="font-mono text-stone-400 dark:text-stone-500 uppercase tracking-wider text-[10px] block">
                        When Applied:
                      </span>
                      <span className="text-stone-700 dark:text-stone-300">{pat.whenToUse}</span>
                    </div>
                    <div>
                      <span className="font-mono text-stone-400 dark:text-stone-500 uppercase tracking-wider text-[10px] block">
                        Measured Iterative Impact:
                      </span>
                      <span className="text-stone-700 dark:text-stone-300">{pat.iterativeImpact}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800">
                  <button
                    onClick={() => handlePatternClick(pat.caseStudyRefId)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-stone-900 dark:text-stone-100 hover:opacity-75 transition-opacity cursor-pointer"
                  >
                    <span>Inspect Case Study Reference</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
