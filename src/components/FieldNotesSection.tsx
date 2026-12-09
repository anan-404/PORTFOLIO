import React, { lazy, Suspense } from 'react';
const VoiceArchive = lazy(() => import('./VoiceArchive.tsx').then(({ VoiceArchive }) => ({ default: VoiceArchive })));
import { FIELD_NOTES_ARTICLES, type Article } from '../data/articles.ts';
import { WRITING_SECTIONS, type WritingSection } from '../data/writingSections.ts';
import { navigationClickOrigin, type NavOrigin } from './useNavigationInk.ts';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

interface FieldNotesSectionProps {
  onOpenArticle: (article: Article, origin: NavOrigin) => void;
  onNavigateWriting: (path: string, label: string, origin: NavOrigin, keyboard: boolean) => void;
  articles?: Article[];
  section?: WritingSection;
  standalone?: boolean;
}

const rowClass = 'writing-hover-row flex w-full min-w-0 items-center justify-between gap-4 px-3 py-5 text-left text-[var(--text-ink)] sm:px-4 sm:py-6';
const titleClass = 'min-w-0 font-display text-lg sm:text-xl font-bold tracking-[-0.025em] leading-tight';
const actionClass = 'micro-label shrink-0';

export const FieldNotesSection: React.FC<FieldNotesSectionProps> = ({
  onOpenArticle,
  onNavigateWriting,
  articles = FIELD_NOTES_ARTICLES,
  section,
  standalone = false,
}) => {
  const { motionEnabled } = useThemeMotion();
  const Heading = standalone ? 'h1' : 'h2';

  const openWritingPage = (event: React.MouseEvent<HTMLAnchorElement>, path: string, label: string) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigateWriting(path, label, navigationClickOrigin(event), event.detail === 0);
  };

  const renderArticle = (article: Article) => (
    <button
      key={article.id}
      type="button"
      onClick={(event) => onOpenArticle(article, navigationClickOrigin(event))}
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
      data-motion={motionEnabled ? 'on' : 'off'}
      className={`relative min-h-[55vh] bg-[var(--bg-gallery)] border-b border-[var(--border-hairline)] ${section?.id === 'writing-selected' ? 'pt-3 sm:pt-4 pb-16 md:pb-24' : 'py-16 md:py-24'}`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {section && (
          <a href="#writing" onClick={(event) => openWritingPage(event, '/#writing', 'Writing')} className="micro-label mb-6 inline-flex min-h-11 items-center hover:text-[#C9241B]">
            <span aria-hidden="true">←&nbsp;</span> All writing
          </a>
        )}
        <div className={section?.id === 'writing-selected' ? 'pb-3' : 'pb-6 border-b border-[var(--border-hairline)]'}>
          <Heading
            id="writing-title"
            className="font-display-black font-normal text-[#C9241B]"
            style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4rem)', lineHeight: 0.94, letterSpacing: '-0.035em' }}
          >
            {section?.id === 'writing-selected' ? 'Personal Brand and Brand Voice' : section?.label ?? 'Writing'}
          </Heading>
          {section && <p className="mt-3 text-sm text-[var(--text-muted)]">{section.description}</p>}
        </div>

        {!section ? (
          <nav aria-label="Writing sections" className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
            {WRITING_SECTIONS.map(({ id, label, description }) => (
              <a key={id} href={`#${id}`} onClick={(event) => openWritingPage(event, `/#${id}`, label)} className={rowClass}>
                <span className="min-w-0">
                  <span className={titleClass + ' block'}>{label}</span>
                  <span className="writing-row-muted mt-1 block text-sm text-[var(--text-muted)]">{description}</span>
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        ) : section.id === 'writing-selected' ? (
          <Suspense fallback={<p role="status" className="py-6 text-sm text-[var(--text-muted)]">Loading case studies…</p>}><VoiceArchive /></Suspense>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
            {section.id === 'writing-article' && (
              <a href="https://thetraceindia.substack.com/" className={rowClass}>
                <span className="min-w-0">
                  <span className={titleClass + ' block'}>The Trace</span>
                  <span className="writing-row-muted mt-1 block text-sm text-[var(--text-muted)]">Field narratives based on firsthand accounts.</span>
                </span>
                <span className={actionClass} aria-hidden="true">SUBSTACK ↗</span>
              </a>
            )}
            {articles.filter((article) => article.status === 'PUBLISHED').map(renderArticle)}
          </div>
        )}
      </div>
    </section>
  );
};
