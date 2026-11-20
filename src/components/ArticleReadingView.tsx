import React, { useEffect } from 'react';
import { ArrowLeft, Clock, Calendar, Share2, Check } from 'lucide-react';
import { Article } from '../data/articles.ts';

interface ArticleReadingViewProps {
  article: Article;
  onBackToWriting: () => void;
}

export const ArticleReadingView: React.FC<ArticleReadingViewProps> = ({
  article,
  onBackToWriting,
}) => {
  const [copied, setCopied] = React.useState(false);
  const [scrollProgress, setScrollProgress] = React.useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setScrollProgress(0);

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const current = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setScrollProgress(current);
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.id]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Inline formatter for **bold** and *italic* markdown spans
  const renderInlineFormatting = (text: string) => {
    const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return tokens.map((token, idx) => {
      if (token.startsWith('**') && token.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold text-[#242421] dark:text-[#F5F2EB]">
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

  // Simple, clean prose formatter for Markdown content
  const renderFormattedBody = (content: string) => {
    const lines = content.split('\n\n');
    return lines.map((block, i) => {
      const trimmed = block.trim();
      if (!trimmed) return null;

      if (trimmed.startsWith('### ')) {
        return (
          <h3
            key={i}
            className="font-serif text-2xl sm:text-3xl font-normal text-[#242421] dark:text-[#F5F2EB] mt-12 mb-4 tracking-tight"
          >
            {trimmed.replace('### ', '')}
          </h3>
        );
      }

      if (trimmed.startsWith('## ')) {
        return (
          <h2
            key={i}
            className="font-serif text-3xl sm:text-4xl font-normal text-[#242421] dark:text-[#F5F2EB] mt-16 mb-6 tracking-tight"
          >
            {trimmed.replace('## ', '')}
          </h2>
        );
      }

      if (trimmed.startsWith('1. ') || trimmed.startsWith('- ')) {
        const items = trimmed.split('\n');
        return (
          <ul key={i} className="my-6 space-y-3 pl-4 border-l border-[#D8D2C7] dark:border-[#383632]">
            {items.map((item, idx) => {
              const cleanText = item.replace(/^(\d+\.|\-)\s+/, '');
              return (
                <li key={idx} className="text-base sm:text-lg text-[#242421]/85 dark:text-[#F5F2EB]/85 leading-relaxed font-light">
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
          className="text-base sm:text-lg text-[#242421]/85 dark:text-[#F5F2EB]/85 leading-relaxed font-light my-6"
        >
          {renderInlineFormatting(trimmed)}
        </p>
      );
    });
  };

  return (
    <>
      {/* Subtle High-End Editorial Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 w-full h-[2.5px] bg-[#D8D2C7]/30 dark:bg-[#383632]/40 z-[60] pointer-events-none"
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Reading progress: ${Math.round(scrollProgress)}%`}
      >
        <div
          className="h-full bg-[#A34D3E] dark:bg-[#C76654] transition-[width] duration-100 ease-out shadow-[0_0_8px_rgba(163,77,62,0.4)]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <article className="pt-28 md:pt-36 pb-32 transition-opacity animate-in fade-in duration-200">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
        {/* Top Breadcrumb Navigation */}
        <div className="flex items-center justify-between pb-6 border-b border-[#D8D2C7] dark:border-[#383632] mb-12">
          <button
            onClick={onBackToWriting}
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#77766F] dark:text-[#9E9C94] hover:text-[#242421] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Articles</span>
          </button>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#77766F] dark:text-[#9E9C94] hover:text-[#242421] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied' : 'Share'}</span>
          </button>
        </div>

        {/* Article Metadata */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#77766F] dark:text-[#9E9C94] mb-4">
          <span className="text-[#A34D3E] dark:text-[#C76654] font-medium uppercase tracking-wider">
            {article.category}
          </span>
          <span aria-hidden="true">·</span>
          <span>{article.publishedAt}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {article.readingTimeMinutes} min read
          </span>
        </div>

        {/* Display Headline (Newsreader) */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[#242421] dark:text-[#F5F2EB] tracking-tight leading-[1.08] mb-8 text-balance">
          {article.headline}
        </h1>

        {/* Subtitle / Introduction */}
        <p className="font-serif italic text-xl sm:text-2xl text-[#242421]/90 dark:text-[#F5F2EB]/90 leading-relaxed font-light mb-10">
          {article.subtitle}
        </p>

        {/* Author Ribbon */}
        <div className="py-4 border-y border-[#D8D2C7] dark:border-[#383632] flex items-center justify-between text-xs font-mono text-[#77766F] dark:text-[#9E9C94] mb-12">
          <span>By {article.author}</span>
        </div>

        {/* Pull Quote */}
        {article.pullQuote && (
          <div className="my-10 p-8 border-l-2 border-[#A34D3E] dark:border-[#C76654] bg-[#242421]/5 dark:bg-[#F5F2EB]/5 font-serif italic text-xl sm:text-2xl text-[#242421] dark:text-[#F5F2EB] leading-relaxed">
            "{article.pullQuote}"
          </div>
        )}

        {/* Rich Article Body */}
        <div className="prose prose-stone dark:prose-invert max-w-none text-base sm:text-lg leading-relaxed font-light">
          {renderFormattedBody(article.body)}
        </div>

        {/* Article Footer & Return */}
        <div className="mt-20 pt-8 border-t border-[#D8D2C7] dark:border-[#383632] flex items-center justify-between">
          <button
            onClick={onBackToWriting}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#242421] dark:text-[#F5F2EB] hover:text-[#A34D3E] dark:hover:text-[#C76654] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Articles</span>
          </button>

          <span className="text-xs font-mono text-[#77766F] dark:text-[#9E9C94]">
            © Anand. All rights reserved.
          </span>
        </div>
      </div>
    </article>
    </>
  );
};
