import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Download, Share2, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectEntry } from '../data/projects.ts';
import { usePortal } from './PortalTransition.tsx';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

interface KonversaCaseStudyViewProps {
  project: ProjectEntry;
  allProjects: ProjectEntry[];
  onBackToWork: () => void;
  onSelectProject: (project: ProjectEntry) => void;
}

const AUDIT_SNAPSHOT = [
  {
    metric: '21 / 24',
    title: 'Posts With Zero Comments',
    detail: 'Cold keyword CTAs failed without human trust or "Show Before You Ask" previews.',
  },
  {
    metric: '20.8K',
    title: 'Peak Organic Reel Views',
    detail: 'Proven non-follower demand on a 361-follower account despite a 75% carousel feed.',
  },
  {
    metric: '0%',
    title: 'Core Offer Visibility',
    detail: 'Two highest-converting website offers (dMAT prep & €0-tuition Paid Ausbildung) never appeared on feed.',
  },
  {
    metric: '17% → 40%',
    title: 'TOFU Discovery Rebalance',
    detail: 'Shifted funnel from 17/46/38 sales-heavy mix to a 40/40/20 organic enquiry engine.',
  },
];

const CONTENT_PILLARS = [
  {
    title: 'Germany Admissions & dMAT Clarity',
    weight: '35%',
    detail: 'Jan 4 deadline alerts, APS mistakes, and CGPA breakdowns.',
  },
  {
    title: 'Real-Life German A1-C2 & Test Prep',
    weight: '25%',
    detail: '35-sec Prof. Sakshi Jain speaking drills & exam comparisons.',
  },
  {
    title: 'Paid Ausbildung Pathways',
    weight: '20%',
    detail: '€0 tuition + €900-€1,450/mo stipends for debt-free seekers.',
  },
  {
    title: 'Student Proof & Honest BTS',
    weight: '20%',
    detail: 'Real admits (OTH Amberg-Weiden, Hochschule Fulda, HDBW) & live class clips.',
  },
];

const SEVEN_DAY_CALENDAR = [
  {
    day: 'Day 01',
    meta: 'Mon • Reel • 70% Value',
    title: '"Telegram Group Bhaiya" vs. Jan 4 dMAT Deadline',
    framework: 'PAS + Pattern Interrupt',
    hook: '"Bro chill, my senior\'s friend went to Germany in 2022—there\'s no extra exam."',
    ctaOrGoal: 'CTA: DMAT',
    gapSolved: 'Fixes 0% dMAT visibility and intercepts peer misinformation before deadlines.',
  },
  {
    day: 'Day 02',
    meta: 'Tue • Carousel • 70% Value',
    title: 'Explaining Paid Ausbildung to a Skeptical Indian Dad',
    framework: 'Objection Dialogue + FAB',
    hook: '"Zero tuition fees AND monthly salary in Germany? Beta, scam toh nahi hai?"',
    ctaOrGoal: 'CTA: TRADE',
    gapSolved: 'Surfaces €0-tuition + stipend pathway for debt-averse families.',
  },
  {
    day: 'Day 03',
    meta: 'Wed • Reel • 70% Value',
    title: '250-Day Owl App Streak vs. Real German Bakery',
    framework: 'BAB + Edutainment',
    hook: '"POV: You hit a 250-day German app streak... and walk into an actual German bakery."',
    ctaOrGoal: 'Goal: Comments & Prof. Sakshi authority',
    gapSolved: 'Breaks zero-comment streak via relatable humor + spoken demo.',
  },
  {
    day: 'Day 04',
    meta: 'Thu • 5-Frame Stories • 20% Connect',
    title: 'The "2 AM Study-Abroad Overthinking Club"',
    framework: 'Micro-Commitment Ladder',
    hook: 'Interactive poll sequence surfacing silent student blockers around APS & CGPA.',
    ctaOrGoal: 'Goal: Convert silent profile watchers into warm 1-on-1 DMs via polls',
    gapSolved: 'Activates lurkers without dropping cold hard-sell registration links.',
  },
  {
    day: 'Day 05',
    meta: 'Fri • Static 4:5 • 70% Value',
    title: 'Two Receipts: ₹35L Loan Pack vs. Germany Smart Pack',
    framework: 'Contrast Principle + Loss Aversion',
    hook: '"Learning German is hard for 6 months. Paying off a ₹35L loan is hard for 10 years."',
    ctaOrGoal: 'Goal: High-save financial contrast asset',
    gapSolved: 'Replaces generic aesthetic slides with shareable ROI contrast.',
  },
  {
    day: 'Day 06',
    meta: 'Sat • Carousel • 70% Value',
    title: '5 Stages of Applying Alone (The 3-Institute Trap)',
    framework: "Hero's Journey + Social Proof",
    hook: 'Why students stall juggling 3 disconnected institutes for APS, language & apps.',
    ctaOrGoal: 'Goal: Turn real student admits into a saveable narrative',
    gapSolved: 'Turns OTH Amberg-Weiden, Fulda & HDBW admits into proof-backed storytelling.',
  },
  {
    day: 'Day 07',
    meta: 'Sun • Pin #1 Reel • 10% Convert',
    title: "Why We'd Make Terrible Study-Abroad Agents",
    framework: 'AIDA + Gary Halbert Anti-Sell',
    hook: '"Honestly? Please don\'t pay us a single rupee today."',
    ctaOrGoal: 'CTA: DEMO',
    gapSolved: 'Anchors Pin #1 with anti-hype credibility before routing to a free demo.',
  },
];

const CREATOR_SCRIPTS = [
  {
    number: 'Script 01',
    title: 'The "English-Only Lie"',
    format: 'Comedy POV • 50-55s',
    framework: 'PAS + Native Skit Pivot',
    hook: '"Who told you guys you don\'t need German in Germany because your Master\'s is in English?"',
    keyword: 'GERMAN',
  },
  {
    number: 'Script 02',
    title: 'First Winter Walk-and-Talk',
    format: 'Story • 60-70s',
    framework: 'BAB + Anti-Hype Trust',
    hook: '"My loneliest day here wasn\'t the winter—it was standing in a pharmacy unable to explain a headache."',
    keyword: 'HOME',
  },
  {
    number: 'Script 03',
    title: 'Real-World Germany Challenge',
    format: 'Street Vlog • 55-60s',
    framework: 'Value-Stack + Soft AIDA',
    hook: '"3 everyday moments in Germany where knowing real German literally puts extra euros in your pocket."',
    keyword: 'DEMO',
  },
];

const EXECUTION_PLAYBOOK_PILLS = [
  'Sell the Free Demo, Not the Paid Course',
  '30-Day UTM Attribution',
  'Beat Sheet Over Teleprompter',
  '24-Hr Story Poll Follow-Up',
];

type TabKey = 'audit' | 'calendar' | 'creators';

export const KonversaCaseStudyView: React.FC<KonversaCaseStudyViewProps> = ({
  project,
  allProjects,
  onBackToWork,
  onSelectProject,
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('audit');
  const [expandedDayIndex, setExpandedDayIndex] = useState<number | null>(0);
  const { triggerPortal, isTransitioning } = usePortal();
  const { motionEnabled } = useThemeMotion();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        triggerPortal('Selected Work', onBackToWork, 'PORTFOLIO');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onBackToWork, triggerPortal]);

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIndex > 0 ? allProjects[currentIndex - 1] : allProjects[allProjects.length - 1];
  const nextProject =
    currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : allProjects[0];

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs: { key: TabKey; num: string; label: string }[] = [
    { key: 'audit', num: '01', label: 'Audit & Strategy' },
    { key: 'calendar', num: '02', label: '7-Day Content System (70/20/10)' },
    { key: 'creators', num: '03', label: 'Commission Creator Playbook' },
  ];

  const baseDelay = isTransitioning ? 0.24 : 0.04;

  return (
    <article className="relative z-10 min-h-screen bg-[var(--bg-gallery)] text-[var(--text-ink)] pb-24">
      {/* Ultra-Clean Sticky Bar */}
      <div className="sticky top-16 z-30 h-14 bg-[var(--bg-surface)]/92 backdrop-blur-md border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto h-full px-6 sm:px-8 md:px-12 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => triggerPortal('Selected Work', onBackToWork)}
            className="inline-flex items-center gap-2 micro-label text-[var(--text-ink)] hover:text-[#C9241B] cursor-pointer transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK</span>
          </button>

          <div className="hidden md:block micro-label text-[var(--text-muted)] truncate">
            Konversa Global (@konversa.in)
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 micro-label text-[var(--text-muted)] hover:text-[#C9241B] cursor-pointer transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#C9241B]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'COPIED' : 'SHARE'}</span>
            </button>

            <button
              type="button"
              onClick={() => triggerPortal('Selected Work', onBackToWork)}
              className="micro-label text-[var(--text-ink)] hover:text-[#C9241B] cursor-pointer transition-colors"
            >
              CLOSE ×
            </button>
          </div>
        </div>
      </div>

      {/* Main Case Study Surface */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-10">
        <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-6 sm:p-10 md:p-14 space-y-12">
          <motion.header
            initial={motionEnabled ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: baseDelay, ease: [0.16, 1, 0.3, 1] }}
            className="pb-8 border-b border-[var(--border-hairline)] flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div>
              <div className="micro-label text-[#C9241B] mb-2">
                03
              </div>
              <h1
                className="font-display font-bold text-[var(--text-ink)] mb-4"
                style={{
                  fontSize: 'clamp(2.1rem, 4.4vw, 3.6rem)',
                  lineHeight: 0.94,
                  letterSpacing: '-0.035em',
                }}
              >
                Konversa Global —{' '}
                <em className="font-serif italic font-normal text-[#C9241B]">
                  Organic Growth &amp; Creator Playbook
                </em>
              </h1>
              <p className="font-sans text-sm sm:text-base text-[var(--text-muted)] max-w-2xl">
                Instagram audit, funnel rebuild, 7-day calendar &amp; creator scripting across a 32-page strategy deck.
              </p>
            </div>

            <a
              href="/assets/Konversa_Global_Instagram_Strategy.pdf"
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--border-hairline)] hover:border-[#C9241B] text-[var(--text-ink)] hover:text-[#C9241B] micro-label transition-colors shrink-0 self-start lg:self-auto"
            >
              <Download className="w-3.5 h-3.5 text-[#C9241B]" />
              <span>DOWNLOAD 32-PAGE DECK (PDF)</span>
            </a>
          </motion.header>

          <motion.div
            initial={motionEnabled ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: baseDelay + 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-12"
          >
            <section aria-label="Audit Snapshot">
              <div className="micro-label text-[var(--text-muted)] mb-4">
                AUDIT SNAPSHOT
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {AUDIT_SNAPSHOT.map((card, idx) => (
                  <div
                    key={idx}
                    className="p-5 border border-[var(--border-hairline)] bg-[var(--bg-gallery)]"
                  >
                    <div className="font-display text-2xl sm:text-3xl font-bold text-[#C9241B] mb-1.5">
                      {card.metric}
                    </div>
                    <h2 className="font-display text-sm font-bold text-[var(--text-ink)] mb-1.5">
                      {card.title}
                    </h2>
                    <p className="font-sans text-xs text-[var(--text-muted)] leading-relaxed">
                      {card.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-8">
              <div
                className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--border-hairline)]"
                role="tablist"
              >
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.key)}
                      className={`px-4 py-3.5 text-left border-b sm:border-b-0 sm:border-r last:border-b-0 sm:last:border-r-0 border-[var(--border-hairline)] transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#111111] text-[#FAFAFA]'
                          : 'bg-[var(--bg-gallery)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                      }`}
                    >
                      <span className="micro-label text-[#C9241B] mr-2">
                        {tab.num}
                      </span>
                      <span className="font-sans text-xs sm:text-sm font-bold">
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeTab === 'audit' && (
                <div className="space-y-8">
                  <div className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                      <div>
                        <div className="micro-label text-[#C9241B] mb-1">
                          FUNNEL SHIFT
                        </div>
                        <h3 className="font-display text-xl font-bold text-[var(--text-ink)]">
                          Before vs. Rebuilt Funnel Comparison
                        </h3>
                      </div>
                      <span className="micro-label text-[var(--text-muted)] border border-[var(--border-hairline)] px-3 py-1">
                        4–5 POSTS/WEEK
                      </span>
                    </div>

                    <div className="space-y-5">
                      <div>
                        <div className="flex justify-between micro-label text-[var(--text-muted)] mb-2">
                          <span>CURRENT BASELINE (17% TOFU / 46% MOFU / 38% BOFU)</span>
                          <span className="text-[#C9241B]">+ 23-DAY SILENT GAP</span>
                        </div>
                        <div className="w-full h-5 border border-[var(--border-hairline)] flex overflow-hidden">
                          <div className="h-full bg-[#E4E3DF] text-[#111111] flex items-center justify-center micro-label" style={{ width: '17%' }}>
                            17%
                          </div>
                          <div className="h-full bg-[#555555] text-[#FAFAFA] flex items-center justify-center micro-label" style={{ width: '46%' }}>
                            46%
                          </div>
                          <div className="h-full bg-[#111111] text-[#FAFAFA] flex items-center justify-center micro-label" style={{ width: '37%' }}>
                            38%
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between micro-label text-[var(--text-ink)] mb-2">
                          <span>TARGET ENGINE (40% DISCOVERY / 40% TRUST / 20% CONVERT)</span>
                          <span className="text-[#C9241B]">+23% TOFU LIFT</span>
                        </div>
                        <div className="w-full h-6 border border-[#C9241B] flex overflow-hidden">
                          <div className="h-full bg-[#C9241B] text-[#FAFAFA] flex items-center justify-center micro-label" style={{ width: '40%' }}>
                            40% DISCOVERY
                          </div>
                          <div className="h-full bg-[#111111] text-[#FAFAFA] flex items-center justify-center micro-label" style={{ width: '40%' }}>
                            40% TRUST
                          </div>
                          <div className="h-full bg-[#4E0000] text-[#FAFAFA] flex items-center justify-center micro-label" style={{ width: '20%' }}>
                            20% CONVERT
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {CONTENT_PILLARS.map((pillar, idx) => (
                      <div key={idx} className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className="font-display text-base font-bold text-[var(--text-ink)]">
                            {pillar.title}
                          </h4>
                          <span className="micro-label text-[#FAFAFA] bg-[#C9241B] px-2 py-0.5 shrink-0">
                            {pillar.weight}
                          </span>
                        </div>
                        <p className="font-sans text-sm text-[var(--text-muted)]">
                          {pillar.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'calendar' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                    <h3 className="font-display text-xl font-bold text-[var(--text-ink)]">
                      7-Day Content System (70/20/10)
                    </h3>
                    <span className="micro-label text-[#C9241B]">
                      RULE: ENTERTAINMENT OPENS THE DOOR; VALUE EARNS THE TRUST.
                    </span>
                  </div>

                  <div className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                    {SEVEN_DAY_CALENDAR.map((item, idx) => {
                      const isOpen = expandedDayIndex === idx;
                      return (
                        <div key={item.day} className="bg-[var(--bg-gallery)]">
                          <button
                            type="button"
                            onClick={() => setExpandedDayIndex(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="w-full px-4 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[var(--bg-surface)] transition-colors"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 min-w-0">
                              <span className="micro-label text-[#C9241B] shrink-0">
                                {item.day}
                              </span>
                              <span className="micro-label text-[var(--text-muted)] shrink-0">
                                {item.meta}
                              </span>
                              <span className="font-display text-sm sm:text-base font-bold text-[var(--text-ink)]">
                                {item.title}
                              </span>
                            </div>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-[#C9241B] shrink-0" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                            )}
                          </button>

                          {isOpen && (
                            <div className="px-4 pb-5 pt-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div>
                                <div className="micro-label text-[var(--text-muted)] mb-1">
                                  OPENING HOOK
                                </div>
                                <p className="font-serif italic text-sm sm:text-base text-[var(--text-ink)]">
                                  {item.hook}
                                </p>
                              </div>
                              <div>
                                <div className="micro-label text-[var(--text-muted)] mb-1">
                                  FRAMEWORK &amp; ACTION
                                </div>
                                <p className="micro-label text-[#C9241B] mb-1">
                                  {item.framework}
                                </p>
                                <p className="font-sans text-xs text-[var(--text-muted)]">
                                  {item.ctaOrGoal}
                                </p>
                              </div>
                              <div>
                                <div className="micro-label text-[var(--text-muted)] mb-1">
                                  AUDIT GAP SOLVED
                                </div>
                                <p className="font-sans text-sm text-[var(--text-muted)]">
                                  {item.gapSolved}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'creators' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {CREATOR_SCRIPTS.map((script) => (
                      <div key={script.number} className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="micro-label text-[#C9241B]">{script.number}</span>
                            <span className="micro-label text-[var(--text-muted)]">{script.format}</span>
                          </div>
                          <h4 className="font-display text-lg font-bold text-[var(--text-ink)] mb-1.5">
                            {script.title}
                          </h4>
                          <div className="micro-label text-[#C9241B] mb-3">{script.framework}</div>
                          <p className="font-sans text-sm text-[var(--text-muted)] leading-relaxed mb-4">
                            {script.hook}
                          </p>
                        </div>
                        <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between micro-label">
                          <span className="text-[var(--text-muted)]">DM KEYWORD:</span>
                          <span className="px-2.5 py-0.5 bg-[#111111] text-[#FAFAFA]">
                            {script.keyword}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {EXECUTION_PLAYBOOK_PILLS.map((pill) => (
                      <span key={pill} className="micro-label px-3 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-gallery)] text-[var(--text-ink)]">
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </motion.div>

          {/* Bottom Prev / Next Navigation */}
          <div className="pt-8 border-t border-[var(--border-hairline)] grid grid-cols-1 sm:grid-cols-2 gap-6">
            <button
              type="button"
              onClick={() =>
                triggerPortal(prevProject.title, () => onSelectProject(prevProject), `CASE STUDY ${prevProject.number}`)
              }
              className="p-6 text-left border border-[var(--border-hairline)] bg-[var(--bg-gallery)] hover:border-[#C9241B] transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-2 micro-label text-[var(--text-muted)] mb-2">
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                <span>PREVIOUS CASE STUDY</span>
              </div>
              <div className="font-display font-bold text-xl tracking-[-0.025em] text-[var(--text-ink)] group-hover:text-[#C9241B] transition-colors">
                {prevProject.title}
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                triggerPortal(nextProject.title, () => onSelectProject(nextProject), `CASE STUDY ${nextProject.number}`)
              }
              className="p-6 text-right border border-[var(--border-hairline)] bg-[var(--bg-gallery)] hover:border-[#C9241B] transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-end gap-2 micro-label text-[var(--text-muted)] mb-2">
                <span>NEXT CASE STUDY</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="font-display font-bold text-xl tracking-[-0.025em] text-[var(--text-ink)] group-hover:text-[#C9241B] transition-colors">
                {nextProject.title}
              </div>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
