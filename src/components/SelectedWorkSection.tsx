import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SELECTED_PROJECTS, ProjectEntry } from '../data/projects.ts';
import { SOCIAL_LINKS } from '../config/social.ts';
import { SubstackIcon } from './SocialIcons.tsx';

interface SelectedWorkSectionProps {
  onSelectProject: (project: ProjectEntry) => void;
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({ onSelectProject }) => {
  return (
    <section id="work" className="py-14 md:py-20 border-b border-[#D8D2C7] dark:border-[#383632] scroll-mt-20">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-5 border-b border-[#D8D2C7] dark:border-[#383632]"
        >
          <div>
            <h2 className="font-spartan text-4xl sm:text-5xl md:text-6xl font-black text-[#242421] dark:text-[#F5F2EB] tracking-tight uppercase leading-none">
              SELECTED WORK
            </h2>
          </div>
          <p className="text-sm font-sans text-[#77766F] dark:text-[#9E9C94] max-w-md font-light leading-relaxed">
            Outcome-driven content systems, brand positioning, and editorial strategy developed for publications, enterprises, and independent brands.
          </p>
        </motion.div>

        {/* Sticky-Scroll Editorial Projects Layout */}
        <div className="divide-y divide-[#D8D2C7]/70 dark:divide-[#383632]/70">
          {SELECTED_PROJECTS.map((project) => {
            const hasSubstack =
              project.externalLink?.type === 'substack' &&
              SOCIAL_LINKS.substack &&
              SOCIAL_LINKS.substack.trim().length > 0;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => onSelectProject(project)}
                className="group cursor-pointer py-10 md:py-14 first:pt-4 last:pb-2 transition-colors"
                tabIndex={0}
                role="button"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                aria-label={`Open case study: ${project.title}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
                  {/* Column 1: Sticky Editorial Metadata + Impact Metrics Preview */}
                  <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col justify-between space-y-5">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest text-[#77766F] dark:text-[#9E9C94] mb-1.5 font-semibold">
                        {project.category}
                      </div>

                      <h3 className="font-spartan text-3xl sm:text-4xl lg:text-5xl font-black text-[#242421] dark:text-[#F5F2EB] group-hover:opacity-80 transition-opacity tracking-tight leading-none mb-1.5 uppercase">
                        {project.title}
                      </h3>

                      {project.subtitle && (
                        <div className="font-spartan font-bold text-base sm:text-lg text-[#242421]/75 dark:text-[#F5F2EB]/75 mb-3">
                          {project.subtitle}
                        </div>
                      )}

                      <p className="font-sans text-base text-[#242421]/85 dark:text-[#F5F2EB]/85 leading-relaxed font-light mb-5">
                        {project.description}
                      </p>

                      {/* 3 Impact Metrics Strip on Card */}
                      {project.metrics && project.metrics.length > 0 && (
                        <div className="grid grid-cols-3 gap-3 py-4 border-y border-[#D8D2C7]/80 dark:border-[#383632]/80">
                          {project.metrics.map((metric, mIdx) => (
                            <div key={mIdx} className="flex flex-col">
                              <div className="flex items-baseline gap-1">
                                <span className="font-spartan font-black text-2xl sm:text-3xl text-[#242421] dark:text-[#F5F2EB] leading-none">
                                  {metric.value}
                                </span>
                                <span className="font-mono text-xs font-bold text-[#242421] dark:text-[#F5F2EB]">
                                  {metric.trend}
                                </span>
                              </div>
                              <span className="font-sans text-[11px] text-[#77766F] dark:text-[#9E9C94] mt-1 font-medium">
                                {metric.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-1 flex flex-wrap items-center gap-4 text-xs font-mono">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#242421] text-[#F5F2EB] dark:bg-[#F5F2EB] dark:text-[#242421] font-spartan font-bold uppercase tracking-wider rounded-xs group-hover:opacity-90 transition-opacity">
                        <span>Read Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>

                      {hasSubstack && (
                        <a
                          href={SOCIAL_LINKS.substack}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#242421] dark:border-[#F5F2EB] hover:bg-[#242421] hover:text-[#F5F2EB] dark:hover:bg-[#F5F2EB] dark:hover:text-[#242421] text-[#242421] dark:text-[#F5F2EB] font-spartan font-bold uppercase tracking-wider rounded-xs transition-colors"
                          aria-label="Read The Trace on Substack (opens in new tab)"
                        >
                          <SubstackIcon className="w-3.5 h-3.5" />
                          <span>Read on Substack</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Column 2: Scrolling Media Container with Proper Aspect Alignment */}
                  <div className="lg:col-span-7 flex justify-center lg:justify-end">
                    <div
                      className={`w-full overflow-hidden bg-[#242421]/5 dark:bg-[#F5F2EB]/5 border border-[#D8D2C7] dark:border-[#383632] relative group rounded-xs ${
                        project.aspectRatio === 'portrait'
                          ? 'max-w-lg'
                          : project.aspectRatio === 'monograph' || project.aspectRatio === 'square'
                          ? 'max-w-md'
                          : 'w-full'
                      }`}
                    >
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className={`w-full object-cover object-top filter contrast-105 transition-all duration-700 ease-out group-hover:scale-[1.02] ${
                            project.aspectRatio === 'portrait'
                              ? 'aspect-[4/5]'
                              : project.aspectRatio === 'monograph' || project.aspectRatio === 'square'
                              ? 'aspect-square'
                              : 'aspect-[16/9]'
                          }`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="aspect-[16/9] flex items-center justify-center text-xs font-mono text-[#77766F] dark:text-[#9E9C94]">
                          [Curated Project Monograph]
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
