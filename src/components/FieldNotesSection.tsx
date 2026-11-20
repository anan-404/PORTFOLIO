import React from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { FIELD_NOTES_ARTICLES, Article } from '../data/articles.ts';

interface FieldNotesSectionProps {
  onSelectArticle: (article: Article) => void;
  articles?: Article[];
}

export const FieldNotesSection: React.FC<FieldNotesSectionProps> = ({
  onSelectArticle,
  articles = FIELD_NOTES_ARTICLES,
}) => {
  // Filter out any drafts and the jargony article requested for removal
  const publishedArticles = articles.filter(
    (a) => a.status === 'PUBLISHED' && a.id !== 'narrative-scaffolding-human-rights-journalism'
  );

  const featured = publishedArticles[0];
  const recents = publishedArticles.slice(1);

  return (
    <section id="writing" className="py-14 md:py-20 border-b border-[#D8D2C7] dark:border-[#383632] scroll-mt-20">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <h2 className="font-spartan text-4xl sm:text-5xl md:text-6xl font-black text-[#242421] dark:text-[#F5F2EB] tracking-tight uppercase leading-none">
            ARTICLE
          </h2>
        </motion.div>

        {/* Featured Article Spotlight */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12"
          >
            <div className="text-xs font-mono uppercase tracking-widest text-[#242421] dark:text-[#F5F2EB] mb-2.5 font-bold">
              Featured Inscription
            </div>
            <article
              onClick={() => onSelectArticle(featured)}
              className="p-7 sm:p-10 border border-[#D8D2C7] dark:border-[#383632] bg-white/40 dark:bg-[#242421]/30 hover:border-[#242421] dark:hover:border-[#F5F2EB] transition-colors cursor-pointer group"
              tabIndex={0}
              role="button"
              onKeyDown={(e) => {
                if (e.key === 'Enter') onSelectArticle(featured);
              }}
              aria-label={`Read featured essay: ${featured.title}`}
            >
              <div className="flex items-center gap-3 text-xs font-mono text-[#77766F] dark:text-[#9E9C94] mb-3">
                <span>{featured.category}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {featured.readingTimeMinutes} min read
                </span>
              </div>

              <h3 className="font-spartan text-3xl sm:text-4xl md:text-5xl font-bold text-[#242421] dark:text-[#F5F2EB] group-hover:opacity-80 transition-opacity tracking-tight leading-tight mb-3 uppercase">
                {featured.headline}
              </h3>

              <p className="font-sans text-base sm:text-lg text-[#242421]/80 dark:text-[#F5F2EB]/80 leading-relaxed font-light mb-6 max-w-3xl">
                {featured.subtitle}
              </p>

              {featured.pullQuote && (
                <div className="p-5 mb-6 border-l-2 border-[#242421] dark:border-[#F5F2EB] bg-[#242421]/5 dark:bg-[#F5F2EB]/5 font-serif italic text-base sm:text-lg text-[#242421] dark:text-[#F5F2EB]">
                  &ldquo;{featured.pullQuote}&rdquo;
                </div>
              )}

              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#77766F] dark:text-[#9E9C94]">Author: {featured.author}</span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#242421] dark:text-[#F5F2EB] group-hover:translate-x-1 transition-transform">
                  <span>Read Full Essay</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          </motion.div>
        )}

        {/* Recent Articles Grid */}
        <div className="space-y-4">
          <div className="text-xs font-mono uppercase tracking-widest text-[#77766F] dark:text-[#9E9C94] mb-4">
            Recent Inquiries & Archive ({recents.length})
          </div>

          <div className="divide-y divide-[#D8D2C7]/60 dark:divide-[#383632]/60 border-y border-[#D8D2C7] dark:border-[#383632]">
            {recents.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => onSelectArticle(article)}
                className="py-6 group cursor-pointer flex flex-col md:flex-row md:items-baseline justify-between gap-4"
                tabIndex={0}
                role="button"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onSelectArticle(article);
                }}
                aria-label={`Read article: ${article.title}`}
              >
                <div className="max-w-3xl">
                  <div className="flex items-center gap-3 text-xs font-mono text-[#77766F] dark:text-[#9E9C94] mb-1.5">
                    <span className="font-semibold text-[#242421] dark:text-[#F5F2EB]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readingTimeMinutes} min</span>
                  </div>

                  <h4 className="font-spartan text-2xl sm:text-3xl font-bold text-[#242421] dark:text-[#F5F2EB] group-hover:opacity-80 transition-opacity tracking-tight leading-snug mb-1.5 uppercase">
                    {article.title}
                  </h4>

                  <p className="font-sans text-sm sm:text-base text-[#242421]/75 dark:text-[#F5F2EB]/75 font-light leading-relaxed line-clamp-2">
                    {article.subtitle}
                  </p>
                </div>

                <div className="shrink-0 text-xs font-mono text-[#242421] dark:text-[#F5F2EB] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Read</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
