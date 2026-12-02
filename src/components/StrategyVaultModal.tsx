import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Download,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export type PlaybookId = 'bookipi' | 'yws' | 'konversa';

interface StrategyVaultModalProps {
  activePlaybook: PlaybookId | null;
  onClose: () => void;
}

// ============================================================================
// BOOKIPI DATA
// ============================================================================
const BOOKIPI_SNAPSHOT = [
  {
    metric: '10.1K',
    title: 'Audited Global Baseline',
    detail:
      '609 posts; 2 of 3 pins pushed AI tools including a $199.99/mo AI Receptionist unavailable in India.',
  },
  {
    metric: '1.84%',
    title: 'Share-to-View Proof',
    detail:
      'Consequence-led hooks earned 96 shares on 5,210 views vs. buried invoicing highlights sitting 6th of 14.',
  },
  {
    metric: '2 Wedges',
    title: 'India Market Adaptation',
    detail:
      'Skipped GST price wars to target non-GST soloists + cross-border export freelancers billing US/UK/AU.',
  },
  {
    metric: '7-Day Cohort',
    title: 'Activation North Star',
    detail:
      'Measured on First Invoice Sent via UTM + matched-pair Operator vs. Product Reel tests.',
  },
];

const BOOKIPI_TRAPS = [
  {
    trap: 'No "Tradies" Slang',
    fix: 'Replaced AU tradesperson idioms with Indian soloist & digital freelancer context.',
  },
  {
    trap: 'No Unavailable Tap to Pay',
    fix: 'Removed US/AU-only hardware promos that break trust for Indian downloaders.',
  },
  {
    trap: 'Unpin Geo-Locked AI Receptionist',
    fix: 'Replaced $199.99/mo AI pin with core zero-friction invoicing & export billing proof.',
  },
  {
    trap: 'Skip Halloween Puns',
    fix: 'Replaced seasonal Western calendar hooks with local cashflow & client-chasing moments.',
  },
];

const BOOKIPI_SCRIPTS = [
  {
    number: 'Script 01',
    title: '"₹10,000 Received. What Is Still Due?"',
    meta: '23s • PAS + Micro-Cliffhanger',
    context: 'Wedding photographer advance tracking',
    hook: 'Partial payments get messy fast in WhatsApp threads—until one clean invoice ledger tracks every rupee still due.',
  },
  {
    number: 'Script 02',
    title: '"London Approved the Work. Who Approves the Invoice?"',
    meta: '28s • BAB + Cross-Border Proof',
    context: 'Export designer GBP invoice',
    hook: 'Built for Indian export freelancers billing US, UK, and AU clients in GBP/USD without enterprise friction.',
  },
  {
    number: 'Script 03',
    title: '"Sent an Invoice With a Typo? Stop Panicking."',
    meta: '25s • QPA + Friction Reversal',
    context: 'Turns #1 comment complaint into YT Short',
    hook: 'Turns the #1 user support comment into a calm 25-second quick-fix Reel and searchable YouTube Short.',
  },
];

// ============================================================================
// YOUNG WEB SOLUTIONS DATA
// ============================================================================
const YWS_SNAPSHOT = [
  {
    metric: '63.6%',
    title: 'Single-Day Grid Dump',
    detail:
      '14 of 22 posts uploaded on 6 Feb 2024; 183 followers despite 600K+ client followers grown.',
  },
  {
    metric: '3.9 / 10',
    title: 'Storefront Conversion Score',
    detail:
      'Generic service bio hid 200+ global projects, Wix Legend status, and in-house SaaS tools.',
  },
  {
    metric: '45 / 30 / 25',
    title: 'Buyer-First Split',
    detail:
      'Growth Founders 45%, Maxed-Out Agencies 30%, Busy Operators 25%.',
  },
  {
    metric: '3–6 Audits',
    title: 'Month-1 Pipeline Target',
    detail:
      'Productized Redesign Friday into capped 3-Point Mobile Friction Audits + Lead Flow DM automation.',
  },
];

const YWS_SCRIPTS = [
  {
    number: 'Script 01',
    title: '"The Failed Clothing Brand That Made Us Build Software"',
    meta: '40s • BAB + Open-Loop',
    context: "Founder origin to Bee's Hive POS",
    hook: "How operational scars from launching a clothing brand led directly to shipping Bee's Hive POS in-house.",
  },
  {
    number: 'Script 02',
    title: '"Redesign Friday 2.0: 3 Mobile Leaks Costing Leads"',
    meta: '32s • PAS + Capped Scarcity',
    context: 'Replaces peer-bait polls with DM AUDIT',
    hook: 'Replaced low-intent designer polls with capped 3-Point Mobile Friction Audits triggered via DM AUDIT.',
  },
  {
    number: 'Script 03',
    title: '"Inside Our Figma-to-Handover Pipeline (+ Live Lead Flow Demo)"',
    meta: '35s • AIDA + PLG Proof',
    context: '4-sec live DM automation demo',
    hook: 'Walks agency partners through QA-ready Figma handovers before showing a 4-second live Lead Flow DM demo.',
  },
];

// ============================================================================
// KONVERSA GLOBAL DATA
// ============================================================================
const KONVERSA_SNAPSHOT = [
  {
    metric: '21 / 24',
    title: 'Posts With Zero Comments',
    detail:
      'Cold keyword CTAs failed without human trust or "Show Before You Ask" previews.',
  },
  {
    metric: '20.8K',
    title: 'Peak Organic Reel Views',
    detail:
      'Proven non-follower demand on a 361-follower account despite a 75% carousel feed.',
  },
  {
    metric: '0%',
    title: 'Core Offer Visibility',
    detail:
      'Two highest-converting website offers (dMAT prep & €0-tuition Paid Ausbildung) never appeared on feed.',
  },
  {
    metric: '17% → 40%',
    title: 'TOFU Discovery Rebalance',
    detail:
      'Shifted funnel from 17/46/38 sales-heavy mix to a 40/40/20 organic enquiry engine.',
  },
];

const KONVERSA_PILLARS = [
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

const KONVERSA_CALENDAR = [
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

const KONVERSA_CREATOR_SCRIPTS = [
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

export const StrategyVaultModal: React.FC<StrategyVaultModalProps> = ({
  activePlaybook,
  onClose,
}) => {
  const [mounted, setMounted] = useState(false);
  const [tabIdx, setTabIdx] = useState<0 | 1 | 2>(0);
  const [expandedDay, setExpandedDay] = useState<number | null>(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!activePlaybook) return;
    setTabIdx(0);
    setExpandedDay(0);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activePlaybook, onClose]);

  if (!mounted || typeof document === 'undefined' || !activePlaybook) return null;

  const metaByPlaybook = {
    bookipi: {
      badge: 'GLOBAL SAAS • AU → INDIA TRANSCREATION',
      brand: 'Bookipi',
      handle: '@bookipi',
      title: 'Bookipi — AU → India Transcreation & Activation Playbook',
      pdfHref: '/assets/Bookipi_International_Instagram_Growth_Playbook.pdf',
      pdfLabel: 'Download Full Playbook (PDF)',
      snapshot: BOOKIPI_SNAPSHOT,
      tabs: [
        '01 • Audit & AU→India Transcreation',
        '02 • 30-Day Pilot & Pillars',
        '03 • 3 Editor-Ready Scripts',
      ],
    },
    yws: {
      badge: 'B2B AGENCY • INBOUND PIPELINE',
      brand: 'Young Web Solutions',
      handle: '@youngwebsolutions.agency',
      title: 'Young Web Solutions — Storefront & Inbound Pipeline Playbook',
      pdfHref: '/assets/Young_Web_Solutions_Instagram_Growth_Playbook.pdf',
      pdfLabel: 'Download Full Playbook (PDF)',
      snapshot: YWS_SNAPSHOT,
      tabs: [
        '01 • Diagnosis & Storefront Fix',
        '02 • 3-Pillar System & Lead Flow',
        '03 • 3 Editor-Ready Scripts',
      ],
    },
    konversa: {
      badge: 'EDTECH • ORGANIC ENQUIRY ENGINE',
      brand: 'Konversa Global',
      handle: '@konversa.in',
      title: 'Konversa Global — Organic Growth & Creator Playbook',
      pdfHref: '/assets/Konversa_Global_Instagram_Strategy.pdf',
      pdfLabel: 'Download Full 32-Page Deck (PDF)',
      snapshot: KONVERSA_SNAPSHOT,
      tabs: [
        '01 • Audit & Strategy',
        '02 • 7-Day Content System (70/20/10)',
        '03 • Commission Creator Playbook',
      ],
    },
  };

  const current = metaByPlaybook[activePlaybook];

  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-[#0B0B0C]/85 backdrop-blur-sm cursor-pointer" />

      {/* Swiss Gallery Sheet Modal Shell */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-ink)]"
      >
        {/* Ultra-Clean Sticky Utility Bar */}
        <div className="sticky top-0 z-20 bg-[var(--bg-surface)]/92 backdrop-blur-md border-b border-[var(--border-hairline)] px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="micro-label text-[var(--text-ink)] hover:text-[#C9241B] cursor-pointer transition-colors shrink-0"
          >
            ← BACK
          </button>

          <span className="micro-label text-[var(--text-muted)] truncate">
            {current.brand} ({current.handle})
          </span>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 micro-label text-[var(--text-ink)] hover:text-[#C9241B] cursor-pointer transition-colors shrink-0"
            aria-label="Close playbook modal"
          >
            <span>CLOSE</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-5 sm:p-8 md:p-10 space-y-8">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[var(--border-hairline)]">
            <div>
              <div className="micro-label text-[#C9241B] mb-2">
                {current.badge}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--text-ink)] leading-tight">
                {current.title}
              </h2>
            </div>

            <a
              href={current.pdfHref}
              download
              className="dot-cta shrink-0 self-start lg:self-auto"
            >
              <span className="corner-dot corner-dot-tl" aria-hidden="true" />
              <span className="corner-dot corner-dot-tr" aria-hidden="true" />
              <span className="corner-dot corner-dot-bl" aria-hidden="true" />
              <span className="corner-dot corner-dot-br" aria-hidden="true" />
              <Download className="w-3.5 h-3.5 text-[#C9241B]" />
              <span>{current.pdfLabel}</span>
            </a>
          </div>

          {/* 4-Card Diagnostic Snapshot */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {current.snapshot.map((card, i) => (
              <div
                key={i}
                className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5"
              >
                <div className="font-mono text-2xl font-bold text-[#C9241B] mb-1">
                  {card.metric}
                </div>
                <h3 className="font-sans text-sm font-bold uppercase text-[var(--text-ink)] mb-1.5">
                  {card.title}
                </h3>
                <p className="font-sans text-xs text-[var(--text-muted)] leading-relaxed">
                  {card.detail}
                </p>
              </div>
            ))}
          </div>

          {/* 3-Tab Switcher */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--border-hairline)]" role="tablist">
            {current.tabs.map((label, idx) => {
              const isActive = tabIdx === idx;
              return (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setTabIdx(idx as 0 | 1 | 2)}
                  className={`px-4 py-3 text-left border-b sm:border-b-0 sm:border-r last:border-b-0 sm:last:border-r-0 border-[var(--border-hairline)] micro-label font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#111111] text-[#FAFAFA]'
                      : 'bg-[var(--bg-gallery)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Tab Content: BOOKIPI */}
          {activePlaybook === 'bookipi' && tabIdx === 0 && (
            <div className="space-y-6">
              <div>
                <h4 className="micro-label text-[#C9241B] font-bold mb-3">
                  4 AU → INDIA REPLICATION TRAPS AVOIDED
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BOOKIPI_TRAPS.map((t, i) => (
                    <div key={i} className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-4">
                      <div className="font-sans text-sm font-bold text-[#C9241B] mb-1">
                        {t.trap}
                      </div>
                      <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                        {t.fix}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5">
                <h4 className="micro-label text-[#C9241B] font-bold mb-3">
                  3-STEP COMMENT TRIAGE SOP
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans text-xs sm:text-sm text-[var(--text-muted)]">
                  <div className="p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                    <span className="micro-label text-[#C9241B] font-bold block mb-1">01 • 4-HR PUBLIC REPLY</span>
                    Resolve public friction fast in comments so lurking prospects see active support.
                  </div>
                  <div className="p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                    <span className="micro-label text-[#C9241B] font-bold block mb-1">02 • TARGETED DM</span>
                    Send direct walkthrough or setup link without gating behind repetitive forms.
                  </div>
                  <div className="p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                    <span className="micro-label text-[#C9241B] font-bold block mb-1">03 • INVOICE HELP STORY</span>
                    Recycle recurring comment complaints into pinned Story FAQ &amp; YouTube Shorts.
                  </div>
                </div>
              </div>
            </div>
          )}

          {activePlaybook === 'bookipi' && tabIdx === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5">
                  <span className="micro-label text-[#C9241B] font-bold block mb-1">TOFU PILLAR</span>
                  <h4 className="font-sans text-base font-bold text-[var(--text-ink)] mb-2">
                    Real-World Billing Moments
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)]">
                    High-relatability freelancer cashflow scenarios, advance tracking, and client-chasing reels.
                  </p>
                </div>
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5">
                  <span className="micro-label text-[#C9241B] font-bold block mb-1">MOFU PILLAR</span>
                  <h4 className="font-sans text-base font-bold text-[var(--text-ink)] mb-2">
                    Pre-Project Checklists &amp; Invoice Help
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)]">
                    Saveable templates, payment terms breakdowns, and cross-border currency workflows.
                  </p>
                </div>
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5">
                  <span className="micro-label text-[#C9241B] font-bold block mb-1">BOFU PILLAR</span>
                  <h4 className="font-sans text-base font-bold text-[var(--text-ink)] mb-2">
                    First-Invoice Activation
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)]">
                    Guided 60-second setup prompts driving 7-day First Invoice Sent via UTM attribution.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-[var(--border-hairline)] border-l-[3px] border-l-[#C9241B] bg-[var(--bg-gallery)] p-5">
                  <h4 className="font-sans text-sm font-bold text-[var(--text-ink)] mb-1.5">
                    YouTube Shorts Search Mirror
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)]">
                    Repurposes top-performing Instagram QPA Reels directly into intent-indexed YouTube Shorts targeting Indian invoice &amp; export billing queries.
                  </p>
                </div>
                <div className="border border-[var(--border-hairline)] border-l-[3px] border-l-[#C9241B] bg-[var(--bg-gallery)] p-5">
                  <h4 className="font-sans text-sm font-bold text-[var(--text-ink)] mb-1.5">
                    WhatsApp Dark-Social Slide 5 Loop
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)]">
                    Designs Slide 5 of educational carousels as a standalone forwardable cheat-sheet built for freelancer WhatsApp groups.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activePlaybook === 'bookipi' && tabIdx === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {BOOKIPI_SCRIPTS.map((s) => (
                <div key={s.number} className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="micro-label font-bold text-[#C9241B]">{s.number}</span>
                      <span className="micro-label text-[var(--text-muted)]">{s.meta}</span>
                    </div>
                    <h4 className="font-sans text-base font-bold text-[var(--text-ink)] mb-2">{s.title}</h4>
                    <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-4">{s.hook}</p>
                  </div>
                  <div className="pt-3 border-t border-[var(--border-hairline)] micro-label text-[var(--text-muted)]">
                    CONTEXT: <span className="text-[var(--text-ink)] font-bold">{s.context}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab Content: YWS */}
          {activePlaybook === 'yws' && tabIdx === 0 && (
            <div className="space-y-6">
              <div className="border border-[var(--border-hairline)] border-l-[3px] border-l-[#C9241B] bg-[var(--bg-gallery)] p-6">
                <span className="micro-label text-[#C9241B] font-bold block mb-1">
                  CORE BRAND REPOSITIONING
                </span>
                <p className="font-sans text-lg sm:text-xl font-bold text-[var(--text-ink)]">
                  &ldquo;From building websites to building businesses.&rdquo;
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5">
                  <h4 className="font-sans text-sm font-bold text-[var(--text-ink)] mb-2">
                    3-Path Bio Router
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)]">
                    Rebuilt bio to route Growth Founders (<span className="text-[#C9241B] font-bold">AUDIT</span>), Maxed-Out Agencies (<span className="text-[#C9241B] font-bold">PARTNER</span>), and Busy Operators (<span className="text-[#C9241B] font-bold">SOFTWARE</span>).
                  </p>
                </div>
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5">
                  <h4 className="font-sans text-sm font-bold text-[var(--text-ink)] mb-2">
                    3 Pinned Anchors
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)]">
                    Surfaced 200+ global builds, Wix Legend status, and in-house SaaS engineering right at the top of the grid.
                  </p>
                </div>
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5">
                  <h4 className="font-sans text-sm font-bold text-[var(--text-ink)] mb-2">
                    15-Min Daily Cold-Start Outbound Ritual
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)]">
                    Targeted daily founder &amp; agency engagement pairing high-signal comments with capped friction audits.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activePlaybook === 'yws' && tabIdx === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5">
                  <span className="micro-label text-[#C9241B] font-bold block mb-1">30% TOFU</span>
                  <h4 className="font-sans text-base font-bold text-[var(--text-ink)] mb-2">Friction Files</h4>
                  <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)]">
                    Teardowns of real mobile UX leaks, slow landing flows, and conversion bottlenecks costing founders leads.
                  </p>
                </div>
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5">
                  <span className="micro-label text-[#C9241B] font-bold block mb-1">35% MOFU</span>
                  <h4 className="font-sans text-base font-bold text-[var(--text-ink)] mb-2">Build in Public</h4>
                  <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)]">
                    Behind-the-scenes product builds across Bee&apos;s Hive POS &amp; Field Deck tools.
                  </p>
                </div>
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5">
                  <span className="micro-label text-[#C9241B] font-bold block mb-1">35% BOFU</span>
                  <h4 className="font-sans text-base font-bold text-[var(--text-ink)] mb-2">Proof of Work</h4>
                  <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)]">
                    Wild Yoga Norfolk transformation, white-label agency QA pipelines, and live Lead Flow demos.
                  </p>
                </div>
              </div>

              <div className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-sans text-sm font-bold text-[var(--text-ink)] mb-1">
                    Manual-to-Lead Flow DM Keywords
                  </h4>
                  <p className="font-sans text-xs text-[var(--text-muted)]">
                    Automated qualification triggers routing prospects straight into their matched service pipeline.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  {['AUDIT', 'PARTNER', 'SOFTWARE'].map((kw) => (
                    <span key={kw} className="micro-label px-3 py-1 bg-[#111111] text-[#FAFAFA] font-bold">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activePlaybook === 'yws' && tabIdx === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {YWS_SCRIPTS.map((s) => (
                <div key={s.number} className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="micro-label font-bold text-[#C9241B]">{s.number}</span>
                      <span className="micro-label text-[var(--text-muted)]">{s.meta}</span>
                    </div>
                    <h4 className="font-sans text-base font-bold text-[var(--text-ink)] mb-2">{s.title}</h4>
                    <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-4">{s.hook}</p>
                  </div>
                  <div className="pt-3 border-t border-[var(--border-hairline)] micro-label text-[var(--text-muted)]">
                    FOCUS: <span className="text-[var(--text-ink)] font-bold">{s.context}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab Content: KONVERSA */}
          {activePlaybook === 'konversa' && tabIdx === 0 && (
            <div className="space-y-6">
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-sans text-base sm:text-lg font-bold uppercase text-[var(--text-ink)]">
                    Before vs. Rebuilt Funnel Comparison
                  </h4>
                  <span className="micro-label border border-[var(--border-hairline)] px-3 py-1 text-[var(--text-muted)]">
                    4–5 POSTS/WEEK
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between micro-label text-[var(--text-muted)] mb-1.5">
                      <span>CURRENT (17% TOFU / 46% MOFU / 38% BOFU)</span>
                      <span className="text-[#C9241B] font-bold">+ 23-DAY SILENT GAP</span>
                    </div>
                    <div className="w-full h-4 border border-[var(--border-hairline)] flex overflow-hidden">
                      <div className="h-full bg-[#E4E3DF]" style={{ width: '17%' }} />
                      <div className="h-full bg-[#555555]" style={{ width: '46%' }} />
                      <div className="h-full bg-[#111111]" style={{ width: '37%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between micro-label text-[var(--text-ink)] font-bold mb-1.5">
                      <span>TARGET (40% DISCOVERY / 40% TRUST / 20% CONVERSION)</span>
                      <span className="text-[#C9241B]">17% → 40% TOFU LIFT</span>
                    </div>
                    <div className="w-full h-4 border border-[#C9241B] flex overflow-hidden">
                      <div className="h-full bg-[#C9241B]" style={{ width: '40%' }} />
                      <div className="h-full bg-[#111111]" style={{ width: '40%' }} />
                      <div className="h-full bg-[#4E0000]" style={{ width: '20%' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {KONVERSA_PILLARS.map((p, i) => (
                  <div key={i} className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h4 className="font-sans text-sm sm:text-base font-bold text-[var(--text-ink)]">
                        {p.title}
                      </h4>
                      <span className="micro-label font-bold px-2 py-0.5 bg-[#C9241B] text-[#FAFAFA]">
                        {p.weight}
                      </span>
                    </div>
                    <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)]">
                      {p.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activePlaybook === 'konversa' && tabIdx === 1 && (
            <div className="space-y-3">
              <div className="micro-label text-[#C9241B] font-bold pb-2">
                RULE: ENTERTAINMENT OPENS THE DOOR; VALUE EARNS THE TRUST.
              </div>
              <div className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                {KONVERSA_CALENDAR.map((item, idx) => {
                  const isOpen = expandedDay === idx;
                  return (
                    <div key={item.day} className="bg-[var(--bg-gallery)]">
                      <button
                        type="button"
                        onClick={() => setExpandedDay(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-4 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[var(--bg-surface)]"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 min-w-0">
                          <span className="micro-label font-bold text-[#C9241B] shrink-0">{item.day}</span>
                          <span className="micro-label text-[var(--text-muted)] shrink-0">{item.meta}</span>
                          <span className="font-sans text-sm font-bold text-[var(--text-ink)] truncate">{item.title}</span>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#C9241B] shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-4 pt-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                          <div>
                            <span className="micro-label text-[var(--text-muted)] block mb-1">OPENING HOOK</span>
                            <p className="font-sans font-medium text-[var(--text-ink)]">{item.hook}</p>
                          </div>
                          <div>
                            <span className="micro-label text-[var(--text-muted)] block mb-1">FRAMEWORK &amp; ACTION</span>
                            <p className="font-mono text-xs font-bold text-[#C9241B]">{item.framework}</p>
                            <p className="font-sans text-xs text-[var(--text-muted)] mt-0.5">{item.ctaOrGoal}</p>
                          </div>
                          <div>
                            <span className="micro-label text-[var(--text-muted)] block mb-1">AUDIT GAP SOLVED</span>
                            <p className="font-sans text-[var(--text-muted)]">{item.gapSolved}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activePlaybook === 'konversa' && tabIdx === 2 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {KONVERSA_CREATOR_SCRIPTS.map((s) => (
                  <div key={s.number} className="border border-[var(--border-hairline)] bg-[var(--bg-gallery)] p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="micro-label font-bold text-[#C9241B]">{s.number}</span>
                        <span className="micro-label text-[var(--text-muted)]">{s.format}</span>
                      </div>
                      <h4 className="font-sans text-base font-bold text-[var(--text-ink)] mb-1.5">{s.title}</h4>
                      <div className="micro-label text-[#C9241B] mb-2.5">{s.framework}</div>
                      <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-4">{s.hook}</p>
                    </div>
                    <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between micro-label">
                      <span className="text-[var(--text-muted)]">KEYWORD:</span>
                      <span className="px-2.5 py-0.5 bg-[#111111] text-[#FAFAFA] font-bold">{s.keyword}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
