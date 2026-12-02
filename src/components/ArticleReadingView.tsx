import React, { useEffect, useState } from 'react';
import { ArrowLeft, Share2, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Article } from '../data/articles.ts';
import { usePortal } from './PortalTransition.tsx';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

interface ArticleReadingViewProps {
  article: Article;
  onBackToWriting: () => void;
}

export const ArticleReadingView: React.FC<ArticleReadingViewProps> = ({
  article,
  onBackToWriting,
}) => {
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { triggerPortal, isTransitioning } = usePortal();
  const { motionEnabled } = useThemeMotion();

  useEffect(() => {
    setScrollProgress(0);

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100)));
      } else {
        setScrollProgress(0);
      }
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        triggerPortal('Writing', onBackToWriting, 'WRITING');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKey);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKey);
    };
  }, [article.id, onBackToWriting, triggerPortal]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderInlineFormatting = (text: string) => {
    const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return tokens.map((token, idx) => {
      if (token.startsWith('**') && token.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold text-[var(--text-ink)]">
            {token.slice(2, -2)}
          </strong>
        );
      }
      if (token.startsWith('*') && token.endsWith('*')) {
        return (
          <em key={idx} className="italic">
            {token.slice(1, -1)}
          </em>
        );
      }
      return <React.Fragment key={idx}>{token}</React.Fragment>;
    });
  };

  const renderFormattedBody = (content: string) => {
    const lines = content.split('\n\n');
    return lines.map((block, i) => {
      const trimmed = block.trim();
      if (!trimmed) return null;

      if (trimmed.startsWith('### ')) {
        return (
          <h3
            key={i}
            className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[var(--text-ink)] mt-12 mb-4"
          >
            {trimmed.replace('### ', '')}
          </h3>
        );
      }

      if (trimmed.startsWith('## ')) {
        return (
          <h2
            key={i}
            className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--text-ink)] mt-14 mb-5 pt-6 border-t border-[var(--border-hairline)]"
          >
            {trimmed.replace('## ', '')}
          </h2>
        );
      }

      if (trimmed.startsWith('1. ') || trimmed.startsWith('- ')) {
        const items = trimmed.split('\n');
        return (
          <ul key={i} className="my-6 space-y-3 pl-5 border-l-2 border-[#C9241B]">
            {items.map((item, idx) => {
              const cleanText = item.replace(/^(\d+\.|\-)\s+/, '');
              return (
                <li
                  key={idx}
                  className="font-serif text-lg sm:text-[19px] text-[var(--text-ink)]/90 leading-[1.68]"
                >
                  {renderInlineFormatting(cleanText)}
                </li>
              );
            })}
          </ul>
        );
      }

      return (
        <p
          key={i}
          className="font-serif text-lg sm:text-[19px] text-[var(--text-ink)]/90 leading-[1.72] my-6"
        >
          {renderInlineFormatting(trimmed)}
        </p>
      );
    });
  };

  const baseDelay = isTransitioning ? 0.24 : 0.04;

  return (
    <article className="relative z-10 min-h-screen bg-[var(--bg-gallery)] text-[var(--text-ink)] pb-28">
      {/* Top 2px Crimson Reading Progress Bar */}
      <div
        className="fixed top-16 left-0 right-0 h-[2px] bg-[var(--border-hairline)] z-40 pointer-events-none"
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Reading progress: ${Math.round(scrollProgress)}%`}
      >
        <div
          className="h-full bg-[#C9241B] transition-[width] duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Ultra-Clean Sticky Bar */}
      <div className="sticky top-16 z-30 h-14 bg-[var(--bg-surface)]/92 backdrop-blur-md border-b border-[var(--border-hairline)]">
        <div className="max-w-4xl mx-auto h-full px-6 sm:px-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => triggerPortal('Writing', onBackToWriting)}
            className="inline-flex items-center gap-2 micro-label text-[var(--text-ink)] hover:text-[#C9241B] transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK</span>
          </button>

          <div className="hidden sm:block micro-label text-[var(--text-muted)] truncate max-w-md">
            {article.title}
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 micro-label text-[var(--text-muted)] hover:text-[#C9241B] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#C9241B]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'COPIED' : 'SHARE'}</span>
            </button>

            <button
              type="button"
              onClick={() => triggerPortal('Writing', onBackToWriting)}
              className="micro-label text-[var(--text-ink)] hover:text-[#C9241B] cursor-pointer transition-colors"
            >
              CLOSE ×
            </button>
          </div>
        </div>
      </div>

      {/* Main Swiss Essay Monograph Surface (65ch Measure) */}
      <div className="max-w-4xl mx-auto px-6 sm:px-8 pt-12">
        <motion.div
          initial={motionEnabled ? { opacity: 0, y: 20 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: baseDelay, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-6 sm:p-12"
        >
          <header className="max-w-[65ch] mx-auto pb-10 border-b border-[var(--border-hairline)]">
            <div className="flex flex-wrap items-center gap-3 micro-label text-[var(--text-muted)] mb-4">
              <span className="text-[#C9241B]">{article.category}</span>
              <span>/</span>
              <span>{article.publishedAt}</span>
              <span>/</span>
              <span>{article.readingTimeMinutes} MIN READ</span>
            </div>

            <h1
              className="font-display font-bold text-[var(--text-ink)] mb-6"
              style={{
                fontSize: 'clamp(2.1rem, 4.4vw, 3.4rem)',
                lineHeight: 0.96,
                letterSpacing: '-0.035em',
              }}
            >
              {article.headline}
            </h1>

            <p className="font-serif italic text-xl sm:text-2xl text-[var(--text-muted)] leading-relaxed mb-6">
              {article.subtitle}
            </p>

            <div className="micro-label text-[var(--text-ink)] pt-4 border-t border-[var(--border-hairline)]">
              BY {article.author.toUpperCase()}
            </div>
          </header>

          <div className="max-w-[65ch] mx-auto pt-4">
            {article.pullQuote && (
              <blockquote className="my-8 p-6 border-l-[3px] border-l-[#C9241B] border border-[var(--border-hairline)] bg-[var(--bg-bone)] font-serif italic text-xl sm:text-2xl text-[var(--text-ink)] leading-snug">
                &ldquo;{article.pullQuote}&rdquo;
              </blockquote>
            )}

            <div>{renderFormattedBody(article.body)}</div>

            <footer className="mt-16 pt-8 border-t border-[var(--border-hairline)] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => triggerPortal('Writing', onBackToWriting, 'WRITING')}
                className="inline-flex items-center gap-2 micro-label text-[var(--text-ink)] hover:text-[#C9241B] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>RETURN TO WRITING</span>
              </button>

              <span className="micro-label text-[var(--text-muted)]">
                © ANAND GUPTA
              </span>
            </footer>
          </div>
        </motion.div>
      </div>
    </article>
  );
};
