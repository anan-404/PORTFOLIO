export type Discipline = 'Spatial Systems' | 'Fintech & Data Systems' | 'Archival & Editorial' | 'Design Systems';

export interface DesignArtifact {
  id: string;
  title: string;
  phase: string;
  description: string;
  type: 'sketch' | 'wireframe' | 'data-model' | 'prototype' | 'spec';
  keyTakeaway: string;
}

export interface IterationPhase {
  stageNumber: string;
  stageName: string;
  objective: string;
  divergentApproaches: string[];
  findingsAndFailures: string;
  pivotDecision: string;
  deliverableSnippet: string;
  metrics: { label: string; value: string; context: string }[];
}

export interface BeforeAfterEvolution {
  initialTitle: string;
  initialDescription: string;
  initialDefects: string[];
  refinedTitle: string;
  refinedDescription: string;
  refinedBenefits: string[];
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  headline: string;
  client: string;
  year: string;
  discipline: Discipline;
  readingTimeMinutes: number;
  heroImage: string;
  heroImageAlt: string;
  summary: string;
  challenge: string;
  solutionOverview: string;
  designThinkingStages: IterationPhase[];
  evolution: BeforeAfterEvolution;
  artifacts: DesignArtifact[];
  outcomes: { metric: string; label: string; context: string }[];
  clientQuote: { quote: string; author: string; title: string };
  tags: string[];
}

export interface DesignPattern {
  id: string;
  title: string;
  category: 'Research' | 'Interaction' | 'Cognitive' | 'Systems';
  principle: string;
  whenToUse: string;
  iterativeImpact: string;
  caseStudyRefId: string;
}

export interface ContactFormData {
  inquiryType: 'Product Design' | 'Design System' | 'Methodology Audit' | 'Advisory';
  name: string;
  email: string;
  organization: string;
  timeline: 'Immediate (1-2 mo)' | 'Quarterly (3-6 mo)' | 'Flexible';
  budgetTier: '$25k – $50k' | '$50k – $100k' | '$100k+';
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}
