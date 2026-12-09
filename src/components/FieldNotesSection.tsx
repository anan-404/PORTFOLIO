import React from 'react';
import { FIELD_NOTES_ARTICLES, type Article } from '../data/articles.ts';
import { usePortal } from './PortalTransition.tsx';

interface FieldNotesSectionProps {
  onSelectArticle: (article: Article) => void;
  articles?: Article[];
}

const journalIds = new Set(['what-is-branding-in-2026', 'fallacy-of-frictionless-brand-strategy']);

const sectionLinks = [
  { id: 'writing-article', label: 'Article' },
  { id: 'writing-selected', label: 'Writing' },
  { id: 'writing-journal', label: 'Journal' },
];

const headingClass = 'font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] leading-tight text-[var(--text-ink)]';
const rowClass = 'group flex w-full min-w-0 items-center justify-between gap-4 py-5 sm:py-6 text-left text-[var(--text-ink)] hover:text-[#C9241B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9241B]';
const titleClass = 'min-w-0 font-display text-lg sm:text-xl font-bold tracking-[-0.025em] leading-tight';
const actionClass = 'micro-label shrink-0';

export const FieldNotesSection: React.FC<FieldNotesSectionProps> = ({
  onSelectArticle,
  articles = FIELD_NOTES_ARTICLES,
}) => {
  const { triggerPortal } = usePortal();
  const published = articles.filter((article) => article.status === 'PUBLISHED');
  const articleEntries = published.filter((article) => !journalIds.has(article.id));
  const journalEntries = published.filter((article) => journalIds.has(article.id));

  const renderArticle = (article: Article) => (
    <button
      key={article.id}
      type="button"
      onClick={() => triggerPortal(article.headline, () => onSelectArticle(article), 'ESSAY')}
      className={rowClass + ' cursor-pointer'}
    >
      <span className={titleClass}>{article.title}</span>
      <span className={actionClass} aria-hidden="true">READ ↗</span>
    </button>
  );

  return (
    <section
      id="writing"
      aria-labelledby="writing-title"
      className="relative z-10 py-20 md:py-28 bg-[var(--bg-gallery)] border-b border-[var(--border-hairline)] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="pb-6 border-b border-[var(--border-hairline)]">
          <h2
            id="writing-title"
            className="font-display-black font-normal text-[#C9241B]"
            style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4rem)', lineHeight: 0.94, letterSpacing: '-0.035em' }}
          >
            Writing
          </h2>
        </div>

        <nav aria-label="Writing sections" className="my-7 sm:my-9 flex flex-wrap gap-x-7 gap-y-1">
          {sectionLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="micro-label inline-flex min-h-11 items-center gap-2 text-[var(--text-ink)] hover:text-[#C9241B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9241B]"
            >
              {label}<span aria-hidden="true">↓</span>
            </a>
          ))}
        </nav>

        <div className="space-y-10 sm:space-y-14">
          <section id="writing-article" aria-labelledby="writing-article-title" className="scroll-mt-20">
            <h3 id="writing-article-title" className={headingClass + ' mb-3'}>Article</h3>
            <div className="border-y border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
              {articleEntries.map(renderArticle)}
              <a href="https://thetraceindia.substack.com/" className={rowClass}>
                <span className="min-w-0">
                  <span className={titleClass + ' block'}>The Trace</span>
                  <span className="mt-1 block text-sm text-[var(--text-muted)]">Field narratives based on firsthand accounts.</span>
                </span>
                <span className={actionClass} aria-hidden="true">SUBSTACK ↗</span>
              </a>
            </div>
          </section>

          <section id="writing-selected" aria-labelledby="writing-selected-title" className="scroll-mt-20">
            <h3 id="writing-selected-title" className={headingClass + ' mb-3'}>Writing</h3>
            <div className="border-y border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
              <a href="#work/vee-group" className={rowClass}>
                <span className="min-w-0">
                  <span className={titleClass + ' block'}>Vee Group</span>
                  <span className="mt-1 block text-sm text-[var(--text-muted)]">Website copy and founder-facing content.</span>
                </span>
                <span className={actionClass} aria-hidden="true">CASE STUDY ↗</span>
              </a>
              <a href="#work/roman-xii" className={rowClass}>
                <span className="min-w-0">
                  <span className={titleClass + ' block'}>Roman XII</span>
                  <span className="mt-1 block text-sm text-[var(--text-muted)]">Website copy and product storytelling.</span>
                </span>
                <span className={actionClass} aria-hidden="true">CASE STUDY ↗</span>
              </a>
            </div>
          </section>

          <section id="writing-journal" aria-labelledby="writing-journal-title" className="scroll-mt-20">
            <h3 id="writing-journal-title" className={headingClass + ' mb-3'}>Journal</h3>
            {journalEntries.length > 0 ? (
              <div className="border-y border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                {journalEntries.map(renderArticle)}
              </div>
            ) : <p className="text-sm text-[var(--text-muted)]">No journal entries published yet.</p>}
          </section>
        </div>
      </div>
    </section>
  );
};
