import React, { useEffect, useState, useRef } from 'react';
import { ArrowLeft, ArrowRight, Clock, Calendar, Briefcase, Share2, ZoomIn, Check, Info } from 'lucide-react';
import { CaseStudy, DesignArtifact } from '../types/index.ts';
import { InteractiveBeforeAfter } from './InteractiveBeforeAfter.tsx';
import { MediaViewerModal } from './MediaViewerModal.tsx';

interface CaseStudyDetailProps {
  study: CaseStudy;
  allStudies: CaseStudy[];
  onBack: () => void;
  onSelectStudy: (study: CaseStudy) => void;
}

export const CaseStudyDetail: React.FC<CaseStudyDetailProps> = ({
  study,
  allStudies,
  onBack,
  onSelectStudy,
}) => {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [selectedArtifact, setSelectedArtifact] = useState<DesignArtifact | null>(null);
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Find index for next/previous navigation
  const currentIndex = allStudies.findIndex((s) => s.id === study.id);
  const prevStudy = currentIndex > 0 ? allStudies[currentIndex - 1] : allStudies[allStudies.length - 1];
  const nextStudy = currentIndex < allStudies.length - 1 ? allStudies[currentIndex + 1] : allStudies[0];

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [study.id]);

  // Track active section for table of contents
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['overview', 'methodology', 'evolution', 'artifacts', 'outcomes'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="pt-24 md:pt-32 pb-24 transition-opacity animate-in fade-in duration-300">
      {/* Top Breadcrumb & Metadata Header */}
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 mb-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Return to Portfolio Index</span>
          </button>

          <div className="flex items-center gap-4 text-xs font-mono text-stone-500 dark:text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {study.readingTimeMinutes} Min In-Depth Read
            </span>
            <span aria-hidden="true">·</span>
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Link Copied' : 'Share Case Study'}</span>
            </button>
          </div>
        </div>

        {/* Monograph Title Block */}
        <div className="max-w-4xl mt-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-4">
            <span>{study.discipline}</span>
            <span aria-hidden="true">·</span>
            <span>Archival Dossier // {study.year}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold text-stone-900 dark:text-stone-50 tracking-tight leading-[1.12] mb-6 text-balance">
            {study.title}
          </h1>

          <p className="text-stone-600 dark:text-stone-300 text-lg sm:text-xl leading-relaxed font-normal">
            {study.headline}
          </p>
        </div>

        {/* Project Metadata Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 mt-10 border-y border-stone-200 dark:border-stone-800 text-xs font-mono">
          <div>
            <div className="text-stone-400 dark:text-stone-500 uppercase tracking-wider mb-1">Client / Partner</div>
            <div className="text-stone-800 dark:text-stone-200 font-medium">{study.client}</div>
          </div>
          <div>
            <div className="text-stone-400 dark:text-stone-500 uppercase tracking-wider mb-1">Timeline</div>
            <div className="text-stone-800 dark:text-stone-200 font-medium">{study.year} · 9 Months Duration</div>
          </div>
          <div>
            <div className="text-stone-400 dark:text-stone-500 uppercase tracking-wider mb-1">Discipline</div>
            <div className="text-stone-800 dark:text-stone-200 font-medium">{study.discipline}</div>
          </div>
          <div>
            <div className="text-stone-400 dark:text-stone-500 uppercase tracking-wider mb-1">Role & Responsibility</div>
            <div className="text-stone-800 dark:text-stone-200 font-medium">Principal Product Architect</div>
          </div>
        </div>
      </div>

      {/* Main Reading Canvas with Sticky Editorial Table of Contents */}
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Sticky Table of Contents Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-28 self-start">
          <div className="p-5 border border-stone-200 dark:border-stone-800 rounded-lg bg-stone-50/60 dark:bg-stone-900/40">
            <div className="text-[11px] font-mono uppercase tracking-widest text-stone-400 dark:text-stone-500 mb-4">
              Table of Contents
            </div>
            <nav className="space-y-2 text-xs font-mono" aria-label="Case study navigation">
              {[
                { id: 'overview', label: '01. Executive Overview & Problem' },
                { id: 'methodology', label: '02. 5-Stage Iterative Protocol' },
                { id: 'evolution', label: '03. Concept Evolution (Before/After)' },
                { id: 'artifacts', label: '04. Visual Documentation' },
                { id: 'outcomes', label: '05. Verified Outcomes & Impact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`block w-full text-left py-1.5 transition-colors cursor-pointer truncate ${
                    activeSection === item.id
                      ? 'text-stone-900 dark:text-stone-100 font-semibold translate-x-1'
                      : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-8 pt-6 border-t border-stone-200 dark:border-stone-800 text-[11px] text-stone-500 dark:text-stone-400 font-mono">
              <div>Document ID: {study.id}</div>
              <div>Revision: 4.2-Verified</div>
            </div>
          </div>
        </aside>

        {/* Monograph Body Content */}
        <div className="lg:col-span-9 space-y-16">
          {/* Hero Media Figure */}
          <figure className="relative group overflow-hidden rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900">
            <img
              src={study.heroImage}
              alt={study.heroImageAlt}
              className="w-full h-auto max-h-[560px] object-cover"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <button
              onClick={() => setSelectedImage({ src: study.heroImage, alt: study.heroImageAlt })}
              className="absolute top-4 right-4 p-2 bg-stone-950/70 backdrop-blur-xs text-stone-100 rounded opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              aria-label="Inspect high resolution image"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <figcaption className="p-4 bg-stone-100 dark:bg-stone-950 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between text-xs font-mono text-stone-500 dark:text-stone-400">
              <span>Figure 01: {study.heroImageAlt}</span>
              <span>Photographed under calibrated studio conditions</span>
            </figcaption>
          </figure>

          {/* Section 01: Overview & Problem */}
          <section id="overview" className="scroll-mt-28 space-y-6">
            <div className="text-xs font-mono uppercase tracking-widest text-stone-400 dark:text-stone-500">
              01 // The Problem Space & Tension Vectors
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100">
              The Operational Challenge
            </h2>
            <p className="text-stone-700 dark:text-stone-300 text-base sm:text-lg leading-relaxed">
              {study.challenge}
            </p>
            <p className="text-stone-700 dark:text-stone-300 text-base sm:text-lg leading-relaxed">
              {study.solutionOverview}
            </p>
          </section>

          {/* Section 02: 5-Stage Iterative Protocol */}
          <section id="methodology" className="scroll-mt-28 space-y-8 pt-8 border-t border-stone-200 dark:border-stone-800">
            <div className="text-xs font-mono uppercase tracking-widest text-stone-400 dark:text-stone-500">
              02 // The Iterative Design Thinking Protocol
            </div>
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100 mb-3">
                Methodology in Practice
              </h2>
              <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
                Every phase of this project generated transparent evidence. Below are the exact divergence experiments, 
                failure analyses, and pivot decisions across the 5 project stages.
              </p>
            </div>

            <div className="space-y-6">
              {study.designThinkingStages.map((phase) => (
                <div
                  key={phase.stageNumber}
                  className="border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900/30 rounded-lg p-6 sm:p-8"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-stone-200/80 dark:border-stone-800">
                    <span className="font-mono text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                      Stage {phase.stageNumber} · {phase.stageName}
                    </span>
                    <span className="text-xs font-mono text-stone-400 dark:text-stone-500">
                      Objective: {phase.objective}
                    </span>
                  </div>

                  {/* Divergent Approaches Explored */}
                  <div className="mb-4">
                    <div className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">
                      Divergent Approaches Evaluated:
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {phase.divergentApproaches.map((app, i) => (
                        <li
                          key={i}
                          className="p-3 text-xs bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded text-stone-700 dark:text-stone-300 leading-normal"
                        >
                          {app}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Failure Insights & Pivot */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-stone-200/60 dark:border-stone-800/60 text-xs">
                    <div className="p-3 bg-stone-100/70 dark:bg-stone-950/70 rounded">
                      <span className="font-mono uppercase text-stone-500 dark:text-stone-400 block mb-1 font-semibold">
                        Formative Failure Insight:
                      </span>
                      <span className="text-stone-700 dark:text-stone-300 leading-relaxed">
                        {phase.findingsAndFailures}
                      </span>
                    </div>

                    <div className="p-3 bg-stone-100/70 dark:bg-stone-950/70 rounded border border-stone-300 dark:border-stone-700">
                      <span className="font-mono uppercase text-stone-900 dark:text-stone-100 block mb-1 font-semibold">
                        Evidence-Based Pivot:
                      </span>
                      <span className="text-stone-800 dark:text-stone-200 leading-relaxed font-medium">
                        {phase.pivotDecision}
                      </span>
                    </div>
                  </div>

                  {/* Stage Metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-4 border-t border-stone-200/80 dark:border-stone-800 font-mono text-xs">
                    {phase.metrics.map((m, idx) => (
                      <div key={idx}>
                        <div className="text-base font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-stone-400 dark:text-stone-500 uppercase">{m.label}</div>
                        <div className="text-[11px] text-stone-600 dark:text-stone-400 mt-0.5">{m.context}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 03: Before vs After Evolution */}
          <section id="evolution" className="scroll-mt-28 space-y-4 pt-8 border-t border-stone-200 dark:border-stone-800">
            <div className="text-xs font-mono uppercase tracking-widest text-stone-400 dark:text-stone-500">
              03 // Formative Prototype Evolution
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100">
              Tracing the Iterative Delta
            </h2>
            <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
              Compare the initial naive prototype that failed early usability hurdles against the refined architecture 
              that shipped to production.
            </p>

            <InteractiveBeforeAfter evolution={study.evolution} />
          </section>

          {/* Section 04: Visual Documentation & Artifacts */}
          <section id="artifacts" className="scroll-mt-28 space-y-6 pt-8 border-t border-stone-200 dark:border-stone-800">
            <div className="text-xs font-mono uppercase tracking-widest text-stone-400 dark:text-stone-500">
              04 // Visual Documentation & Primary Artifacts
            </div>
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100 mb-2">
                Curated Project Artifacts
              </h2>
              <p className="text-stone-600 dark:text-stone-300 text-sm leading-relaxed">
                Click any specimen below to inspect high-resolution schematics, calculations, and design tokens.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {study.artifacts.map((art) => (
                <div
                  key={art.id}
                  onClick={() => setSelectedArtifact(art)}
                  className="p-5 border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 rounded-lg hover:border-stone-400 dark:hover:border-stone-600 transition-colors cursor-pointer group flex flex-col justify-between"
                  tabIndex={0}
                  role="button"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') setSelectedArtifact(art);
                  }}
                  aria-label={`Inspect artifact: ${art.title}`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-stone-400 dark:text-stone-500 mb-2">
                      <span className="uppercase tracking-wider">Phase: {art.phase}</span>
                      <ZoomIn className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h3 className="font-serif text-base font-semibold text-stone-900 dark:text-stone-100 mb-2 group-hover:text-stone-700 dark:group-hover:text-stone-300 transition-colors">
                      {art.title}
                    </h3>
                    <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-3">
                      {art.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 text-[11px] font-mono text-stone-700 dark:text-stone-300">
                    <span className="text-stone-400 dark:text-stone-500 block">Takeaway:</span>
                    <span className="line-clamp-2">{art.keyTakeaway}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 05: Verified Outcomes & Testimonial */}
          <section id="outcomes" className="scroll-mt-28 space-y-8 pt-8 border-t border-stone-200 dark:border-stone-800">
            <div className="text-xs font-mono uppercase tracking-widest text-stone-400 dark:text-stone-500">
              05 // Verified Quantitative Proof & Stakeholder Reflection
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {study.outcomes.map((out, idx) => (
                <div
                  key={idx}
                  className="p-6 border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 rounded-lg"
                >
                  <div className="font-mono text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 tabular-nums mb-1">
                    {out.metric}
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-stone-800 dark:text-stone-200 font-semibold mb-2">
                    {out.label}
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                    {out.context}
                  </div>
                </div>
              ))}
            </div>

            {/* Client Testimonial */}
            <div className="p-8 border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/60 rounded-lg">
              <blockquote className="font-serif text-lg sm:text-xl italic text-stone-800 dark:text-stone-200 leading-relaxed mb-6">
                "{study.clientQuote.quote}"
              </blockquote>
              <div className="flex items-center gap-3 text-xs font-mono">
                <div className="w-8 h-8 rounded-full bg-stone-300 dark:bg-stone-700 flex items-center justify-center font-serif font-bold text-stone-800 dark:text-stone-200">
                  {study.clientQuote.author[0]}
                </div>
                <div>
                  <div className="font-semibold text-stone-900 dark:text-stone-100">
                    {study.clientQuote.author}
                  </div>
                  <div className="text-stone-500 dark:text-stone-400">
                    {study.clientQuote.title}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Next / Previous Project Navigation */}
          <div className="pt-12 border-t border-stone-200 dark:border-stone-800 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <button
              onClick={() => onSelectStudy(prevStudy)}
              className="p-6 text-left border border-stone-200 dark:border-stone-800 rounded-lg hover:border-stone-400 dark:hover:border-stone-600 transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-2 text-xs font-mono text-stone-400 dark:text-stone-500 uppercase mb-2">
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                <span>Previous Case Study</span>
              </div>
              <div className="font-serif text-lg font-semibold text-stone-900 dark:text-stone-100 truncate">
                {prevStudy.title}
              </div>
            </button>

            <button
              onClick={() => onSelectStudy(nextStudy)}
              className="p-6 text-right border border-stone-200 dark:border-stone-800 rounded-lg hover:border-stone-400 dark:hover:border-stone-600 transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-end gap-2 text-xs font-mono text-stone-400 dark:text-stone-500 uppercase mb-2">
                <span>Next Case Study</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
              <div className="font-serif text-lg font-semibold text-stone-900 dark:text-stone-100 truncate">
                {nextStudy.title}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Artifact Lightbox Modal */}
      <MediaViewerModal
        artifact={selectedArtifact}
        imageSrc={selectedImage?.src}
        imageAlt={selectedImage?.alt}
        onClose={() => {
          setSelectedArtifact(null);
          setSelectedImage(null);
        }}
      />
    </article>
  );
};
