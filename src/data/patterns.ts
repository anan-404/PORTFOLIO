import { DesignPattern } from '../types/index.ts';

export const DESIGN_PATTERNS: DesignPattern[] = [
  {
    id: 'double-diamond-divergence',
    title: 'Divergence Before Decision (Double Diamond)',
    category: 'Research',
    principle: 'Never commit to an interface pattern without exploring at least 3 fundamentally divergent conceptual axes (e.g. Pure Tangible, Ambient Minimal, Direct Manipulation).',
    whenToUse: 'Early Phase 01 & 02 when the problem space is still ambiguously defined by client assumptions.',
    iterativeImpact: 'Prevents premature convergence on familiar tropes. 70% of ultimate breakthroughs emerge from syntheses between divergent extremes.',
    caseStudyRefId: 'aura-os'
  },
  {
    id: 'cognitive-load-offloading',
    title: 'Peripheral Awareness & Cognitive Offloading',
    category: 'Cognitive',
    principle: 'High-stakes tools must respect human working memory limits (Miller’s 7±2 law). Critical state should be perceivable in the user’s peripheral vision without requiring focal fixation.',
    whenToUse: 'Acoustic engineering consoles, trading floors, clinical diagnostic cockpits.',
    iterativeImpact: 'Reduces mental fatigue by 35–45% during continuous 8-hour operator shifts.',
    caseStudyRefId: 'aura-os'
  },
  {
    id: 'friction-as-calibration',
    title: 'Intentional Friction for Irreversible Operations',
    category: 'Interaction',
    principle: 'Frictionless design is dangerous in high-consequence domains. High-risk capital transfers or irreversible archival commits require deliberate tactile confirmation mechanics.',
    whenToUse: 'Institutional order execution, database migrations, physical safety stops.',
    iterativeImpact: 'Dramatically drops catastrophic mis-clicks without slowing down routine navigational velocities.',
    caseStudyRefId: 'strata-finance'
  },
  {
    id: 'tabular-numeric-rigor',
    title: 'Monospaced Tabular Numerical Disciplines',
    category: 'Systems',
    principle: 'All quantified values in data interfaces must employ strict tabular figures (tabular-nums), monospaced alignments, and fixed column baselines to prevent ocular wandering.',
    whenToUse: 'Financial ledgers, spatial coordinates, telemetry dashboards, museum accession ledgers.',
    iterativeImpact: 'Accelerates visual scanning speed by 60% and eradicates misread digit alignments.',
    caseStudyRefId: 'strata-finance'
  },
  {
    id: 'dossier-slide-over',
    title: 'Context-Preserving Lateral Dossiers',
    category: 'Interaction',
    principle: 'Secondary metadata, provenance records, and detailed formula breakdowns should expand in lateral non-destructive slide-overs rather than modal overlays or full-page redirects.',
    whenToUse: 'Curatorial essays, archival research repositories, complex multi-variable financial sheets.',
    iterativeImpact: 'Preserves the reader’s flow state and reading coordinates while providing unlimited depth on demand.',
    caseStudyRefId: 'chronos-archive'
  },
  {
    id: 'heuristic-triangulation',
    title: 'Triangulated Usability Heuristic Audits',
    category: 'Research',
    principle: 'Qualitative user feedback must be corroborated with quantitative biomechanical telemetry (gaze diversion, task time, error rates) before initiating layout pivots.',
    whenToUse: 'Usability lab evaluations, physical console ergonomics, beta pilot testing.',
    iterativeImpact: 'Eliminates vanity bias and isolates genuine ergonomic bottlenecks.',
    caseStudyRefId: 'aura-os'
  }
];
