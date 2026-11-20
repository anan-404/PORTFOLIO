import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Share2, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectEntry } from '../data/projects.ts';
import { SOCIAL_LINKS } from '../config/social.ts';
import { SubstackIcon } from './SocialIcons.tsx';

interface ProjectCaseStudyViewProps {
  project: ProjectEntry;
  allProjects: ProjectEntry[];
  onBackToWork: () => void;
  onSelectProject: (project: ProjectEntry) => void;
}

export const ProjectCaseStudyView: React.FC<ProjectCaseStudyViewProps> = ({
  project,
  allProjects,
  onBackToWork,
  onSelectProject,
}) => {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [project.id]);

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

  const cs = project.caseStudy;
  const hasSubstack =
    project.externalLink?.type === 'substack' &&
    SOCIAL_LINKS.substack &&
    SOCIAL_LINKS.substack.trim().length > 0;

  return (
    <article className="pt-24 md:pt-32 pb-24 transition-opacity animate-in fade-in duration-200">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 md:px-14 lg:px-20">
        {/* Top Breadcrumb: Back to Case Studies */}
        <div className="flex items-center justify-between pb-5 border-b border-[#D8D2C7] dark:border-[#383632] mb-10">
          <button
            onClick={onBackToWork}
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#77766F] dark:text-[#9E9C94] hover:text-[#242421] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Case Studies</span>
          </button>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#77766F] dark:text-[#9E9C94] hover:text-[#242421] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied' : 'Share'}</span>
          </button>
        </div>

        {/* Header: Category, Title, Subtitle, Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <div className="text-xs font-mono uppercase tracking-widest text-[#77766F] dark:text-[#9E9C94] mb-2 font-semibold">
            {project.category}
          </div>

          <h1 className="font-spartan font-black text-4xl sm:text-5xl md:text-6xl text-[#242421] dark:text-[#F5F2EB] tracking-tight uppercase leading-[0.95] mb-2">
            {project.title}
          </h1>

          {project.subtitle && (
            <div className="font-spartan font-bold text-xl sm:text-2xl text-[#242421]/80 dark:text-[#F5F2EB]/80 tracking-tight mb-5">
              {project.subtitle}
            </div>
          )}

          <p className="font-sans text-lg sm:text-xl text-[#242421]/85 dark:text-[#F5F2EB]/85 leading-relaxed font-light max-w-3xl">
            {project.description}
          </p>

          {hasSubstack && (
            <div className="mt-6">
              <a
                href={SOCIAL_LINKS.substack}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#242421] text-[#F5F2EB] hover:bg-[#242421]/85 dark:bg-[#F5F2EB] dark:text-[#242421] dark:hover:bg-[#F5F2EB]/85 text-xs font-spartan font-bold uppercase tracking-wider rounded-xs transition-colors"
              >
                <SubstackIcon className="w-4 h-4" />
                <span>Read on Substack</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </motion.div>

        {/* 3 Key Impact Metrics Strip */}
        {project.metrics && project.metrics.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-12"
          >
            {project.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="p-6 border border-[#D8D2C7] dark:border-[#383632] bg-white/50 dark:bg-[#242421]/40 rounded-xs flex flex-col justify-between"
              >
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <span className="font-spartan font-black text-4xl sm:text-5xl text-[#242421] dark:text-[#F5F2EB] tracking-tight leading-none">
                    {metric.value}
                  </span>
                  <span
                    className="font-mono text-sm font-bold text-[#242421] dark:text-[#F5F2EB]"
                    aria-hidden="true"
                  >
                    {metric.trend}
                  </span>
                </div>
                <div className="font-sans text-xs sm:text-sm font-medium uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94]">
                  {metric.label}
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Core 4-Part Case Study Architecture: Context, Strategy, Execution, Impact */}
        {cs && (
          <div className="space-y-10 border-t border-[#D8D2C7] dark:border-[#383632] pt-10 mb-14">
            {/* Context */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
              <div className="md:col-span-3">
                <h2 className="font-spartan font-bold text-xl sm:text-2xl uppercase tracking-tight text-[#242421] dark:text-[#F5F2EB]">
                  Context
                </h2>
              </div>
              <div className="md:col-span-9">
                <p className="font-sans text-base sm:text-lg text-[#242421]/85 dark:text-[#F5F2EB]/85 leading-relaxed font-light">
                  {cs.context}
                </p>
              </div>
            </div>

            {/* Strategy */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start pt-8 border-t border-[#D8D2C7]/60 dark:border-[#383632]/60">
              <div className="md:col-span-3">
                <h2 className="font-spartan font-bold text-xl sm:text-2xl uppercase tracking-tight text-[#242421] dark:text-[#F5F2EB]">
                  Strategy
                </h2>
              </div>
              <div className="md:col-span-9">
                <p className="font-sans text-base sm:text-lg text-[#242421]/85 dark:text-[#F5F2EB]/85 leading-relaxed font-light">
                  {cs.strategy}
                </p>
              </div>
            </div>

            {/* Execution */}
            {cs.execution && cs.execution.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start pt-8 border-t border-[#D8D2C7]/60 dark:border-[#383632]/60">
                <div className="md:col-span-3">
                  <h2 className="font-spartan font-bold text-xl sm:text-2xl uppercase tracking-tight text-[#242421] dark:text-[#F5F2EB]">
                    Execution
                  </h2>
                </div>
                <div className="md:col-span-9">
                  <ul className="space-y-3">
                    {cs.execution.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 font-sans text-base sm:text-lg text-[#242421]/85 dark:text-[#F5F2EB]/85 leading-relaxed font-light"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#242421] dark:bg-[#F5F2EB] mt-2.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Impact */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start pt-8 border-t border-[#D8D2C7]/60 dark:border-[#383632]/60">
              <div className="md:col-span-3">
                <h2 className="font-spartan font-bold text-xl sm:text-2xl uppercase tracking-tight text-[#242421] dark:text-[#F5F2EB]">
                  Impact
                </h2>
              </div>
              <div className="md:col-span-9">
                <div className="p-6 border-l-2 border-[#242421] dark:border-[#F5F2EB] bg-white/50 dark:bg-[#242421]/40">
                  <p className="font-sans text-base sm:text-lg font-medium text-[#242421] dark:text-[#F5F2EB] leading-relaxed">
                    {cs.impact}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Featured Visual / Cover Banner */}
        {project.image && (
          <figure className="mb-14 border border-[#D8D2C7] dark:border-[#383632] overflow-hidden bg-[#242421]/5 rounded-xs">
            <img
              src={
                project.id === 'the-trace'
                  ? '/public/assets/aistudio/Untitled_32bd9e84.png'
                  : project.image
              }
              alt={project.title}
              className="w-full max-h-[620px] object-cover"
              loading="lazy"
              decoding="async"
            />
          </figure>
        )}

        {/* Campaign & Editorial Gallery Grid */}
        {project.galleryImages && project.galleryImages.length > 0 && (
          <div className="mb-16 space-y-5">
            <div className="text-xs font-mono uppercase tracking-widest text-[#77766F] dark:text-[#9E9C94]">
              Campaign & Editorial Visual Assets ({project.galleryImages.length})
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.galleryImages.map((imgSrc, idx) => (
                <div
                  key={idx}
                  className="border border-[#D8D2C7] dark:border-[#383632] bg-white/40 dark:bg-[#242421]/30 p-2 rounded-xs overflow-hidden group"
                >
                  <img
                    src={imgSrc}
                    alt={`${project.title} asset ${idx + 1}`}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Previous / Next Case Study Navigation Footer */}
        <div className="mt-16 pt-8 border-t border-[#D8D2C7] dark:border-[#383632] grid grid-cols-1 sm:grid-cols-2 gap-6">
          <button
            onClick={() => onSelectProject(prevProject)}
            className="p-5 text-left border border-[#D8D2C7] dark:border-[#383632] hover:border-[#242421] dark:hover:border-[#F5F2EB] transition-colors cursor-pointer group rounded-xs"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-[#77766F] dark:text-[#9E9C94] uppercase mb-1.5">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              <span>Previous Case Study</span>
            </div>
            <div className="font-spartan font-bold text-xl uppercase text-[#242421] dark:text-[#F5F2EB] truncate">
              {prevProject.title}
            </div>
          </button>

          <button
            onClick={() => onSelectProject(nextProject)}
            className="p-5 text-right border border-[#D8D2C7] dark:border-[#383632] hover:border-[#242421] dark:hover:border-[#F5F2EB] transition-colors cursor-pointer group rounded-xs"
          >
            <div className="flex items-center justify-end gap-2 text-xs font-mono text-[#77766F] dark:text-[#9E9C94] uppercase mb-1.5">
              <span>Next Case Study</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
            <div className="font-spartan font-bold text-xl uppercase text-[#242421] dark:text-[#F5F2EB] truncate">
              {nextProject.title}
            </div>
          </button>
        </div>
      </div>
    </article>
  );
};
