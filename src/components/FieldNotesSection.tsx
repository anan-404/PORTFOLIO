import React from 'react';
import { FIELD_NOTES_ARTICLES, Article } from '../data/articles.ts';
import { usePortal } from './PortalTransition.tsx';

interface FieldNotesSectionProps {
  onSelectArticle: (article: Article) => void;
  articles?: Article[];
}

export const FieldNotesSection: React.FC<FieldNotesSectionProps> = ({
  onSelectArticle,
  articles = FIELD_NOTES_ARTICLES,
}) => {
  const { triggerPortal } = usePortal();
  const publishedArticles = articles.filter((a) => a.status === 'PUBLISHED');

  const featured = publishedArticles[0];
  const recents = publishedArticles.slice(1);

  const handleOpenArticle = (article: Article) => {
    triggerPortal(article.headline, () => onSelectArticle(article), 'ESSAY');
  };

  return (
    <section
      id="writing"
      className="relative z-10 py-20 md:py-28 bg-[var(--bg-gallery)] border-b border-[var(--border-hairline)] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Clean Section Header */}
        <div className="pb-6 mb-12 border-b border-[var(--border-hairline)]">
          <h2
            className="font-display font-bold text-[var(--text-ink)]"
            style={{
              fontSize: 'clamp(2.4rem, 4.8vw, 4rem)',
              lineHeight: 0.94,
              letterSpacing: '-0.035em',
            }}
          >
            <em className="font-serif italic font-normal text-[#C9241B]">
              Writing
            </em>
          </h2>
        </div>

        {/* Featured Essay Block (0px Surface with Left 3px Crimson Accent Edge) */}
        {featured && (
          <div className="mb-14">
            <div className="micro-label text-[var(--text-muted)] mb-3">
              FEATURED ESSAY
            </div>
            <article
              onClick={() => handleOpenArticle(featured)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenArticle(featured);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Read featured essay: ${featured.title}`}
              className="group cursor-pointer bg-[var(--bg-surface)] border border-[var(--border-hairline)] border-l-[3px] border-l-[#C9241B] p-7 sm:p-10 hover:border-[var(--text-ink)] hover:border-l-[#C9241B] transition-colors focus-visible:outline-2 focus-visible:outline-[#C9241B]"
            >
              <div className="flex flex-wrap items-center gap-3 micro-label text-[var(--text-muted)] mb-4">
                <span className="text-[#C9241B]">{featured.category}</span>
                <span>/</span>
                <span>{featured.readingTimeMinutes} MIN READ</span>
                <span>/</span>
                <span>BY {featured.author.toUpperCase()}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[var(--text-ink)] group-hover:text-[#C9241B] transition-colors leading-[1.04] mb-4 max-w-4xl">
                {featured.headline}
              </h3>

              <p className="font-sans text-base sm:text-lg text-[var(--text-muted)] leading-relaxed mb-6 max-w-3xl">
                {featured.subtitle}
              </p>

              {featured.pullQuote && (
                <blockquote className="p-5 mb-6 border-l-2 border-[#C9241B] bg-[var(--bg-gallery)] font-serif italic text-lg sm:text-xl text-[var(--text-ink)]">
                  &ldquo;{featured.pullQuote}&rdquo;
                </blockquote>
              )}

              <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between micro-label">
                <span className="text-[var(--text-muted)]">{featured.publishedAt}</span>
                <span className="text-[var(--text-ink)] group-hover:text-[#C9241B] transition-colors">
                  READ FULL ESSAY ↗
                </span>
              </div>
            </article>
          </div>
        )}

        {/* Remaining Essays in Clean Full-Width Hairline Rows */}
        {recents.length > 0 && (
          <div>
            <div className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
              {recents.map((article) => (
                <article
                  key={article.id}
                  onClick={() => handleOpenArticle(article)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenArticle(article);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Read article: ${article.title}`}
                  className="py-7 group cursor-pointer flex flex-col md:flex-row md:items-end justify-between gap-4 focus-visible:outline-2 focus-visible:outline-[#C9241B]"
                >
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-3 micro-label text-[var(--text-muted)] mb-2">
                      <span className="text-[#C9241B]">{article.category}</span>
                      <span>/</span>
                      <span>{article.readingTimeMinutes} MIN READ</span>
                    </div>

                    <h4 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[var(--text-ink)] group-hover:text-[#C9241B] transition-colors leading-tight mb-1.5">
                      {article.title}
                    </h4>

                    <p className="font-sans text-sm sm:text-base text-[var(--text-muted)]">
                      {article.subtitle}
                    </p>
                  </div>

                  <div className="shrink-0 micro-label text-[var(--text-ink)] group-hover:text-[#C9241B] transition-colors">
                    READ ↗
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
