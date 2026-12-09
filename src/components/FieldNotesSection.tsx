import React from 'react';
import { FIELD_NOTES_ARTICLES, type Article } from '../data/articles.ts';
import { getArticleSection, WRITING_SECTIONS, type WritingSection } from '../data/writingSections.ts';
import { usePortal } from './PortalTransition.tsx';

interface FieldNotesSectionProps {
  onSelectArticle: (article: Article) => void;
  articles?: Article[];
  section?: WritingSection;
  standalone?: boolean;
}

const rowClass = 'group flex w-full min-w-0 items-center justify-between gap-4 py-5 sm:py-6 text-left text-[var(--text-ink)] hover:text-[#C9241B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9241B]';
const titleClass = 'min-w-0 font-display text-lg sm:text-xl font-bold tracking-[-0.025em] leading-tight';
const actionClass = 'micro-label shrink-0';

export const FieldNotesSection: React.FC<FieldNotesSectionProps> = ({
  onSelectArticle,
  articles = FIELD_NOTES_ARTICLES,
  section,
  standalone = false,
}) => {
  const { triggerPortal } = usePortal();
  const Heading = standalone ? 'h1' : 'h2';
  const entries = section && articles.filter(
    (article) => article.status === 'PUBLISHED' && getArticleSection(article).id === section.id,
  );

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
      id={standalone ? 'writing-page' : 'writing-preview'}
      aria-labelledby="writing-title"
      className="relative py-16 md:py-24 min-h-[55vh] bg-[var(--bg-gallery)] border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {section && (
          <a href="#writing" className="micro-label mb-6 inline-flex min-h-11 items-center hover:text-[#C9241B]">
            <span aria-hidden="true">←&nbsp;</span> All writing
          </a>
        )}
        <div className="pb-6 border-b border-[var(--border-hairline)]">
          <Heading
            id="writing-title"
            className="font-display-black font-normal text-[#C9241B]"
            style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4rem)', lineHeight: 0.94, letterSpacing: '-0.035em' }}
          >
            {section?.label ?? 'Writing'}
          </Heading>
          {section && <p className="mt-3 text-sm text-[var(--text-muted)]">{section.description}</p>}
        </div>

        {!section ? (
          <nav aria-label="Writing sections" className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
            {WRITING_SECTIONS.map(({ id, label, description }) => (
              <a key={id} href={`#${id}`} className={rowClass}>
                <span className="min-w-0">
                  <span className={titleClass + ' block'}>{label}</span>
                  <span className="mt-1 block text-sm text-[var(--text-muted)]">{description}</span>
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
            {entries && entries.length > 0 && entries.map(renderArticle)}
            {section.id === 'writing-article' && (
              <a href="https://thetraceindia.substack.com/" className={rowClass}>
                <span className="min-w-0">
                  <span className={titleClass + ' block'}>The Trace</span>
                  <span className="mt-1 block text-sm text-[var(--text-muted)]">Field narratives based on firsthand accounts.</span>
                </span>
                <span className={actionClass} aria-hidden="true">SUBSTACK ↗</span>
              </a>
            )}
            {section.id === 'writing-selected' && (
              <>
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
              </>
            )}
            {section.id === 'writing-journal' && !entries?.length && (
              <p className="py-6 text-sm text-[var(--text-muted)]">No journal entries published yet.</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
