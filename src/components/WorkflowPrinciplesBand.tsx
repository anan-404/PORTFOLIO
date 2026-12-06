import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import './how-i-think.css';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

const WORKFLOW_STEPS = [
  {
    index: '01',
    title: 'AUDIT',
    description: 'Pinpoint where tone, identity, and messaging are leaking trust.',
  },
  {
    index: '02',
    title: 'ALIGN',
    description: 'Connect brand guidelines directly to clear content pillars and formats.',
  },
  {
    index: '03',
    title: 'EXECUTE',
    description: 'Deliver strategy, post designs, short-form scripts, and articles together.',
  },
];

const EDITORIAL_PRINCIPLES = [
  {
    index: '01',
    title: 'Good ideas beat loud noise.',
    description:
      'Brands that chase 10-second algorithmic trends usually burn out fast. Good content earns genuine authority by respecting the reader’s intelligence and offering something smart to chew on.',
  },
  {
    index: '02',
    title: 'Simple words, clear thinking.',
    description:
      'Corporate jargon is usually a disguise for having nothing to say. If an idea cannot be explained in plain, punchy English over coffee, it is not ready to publish.',
  },
  {
    index: '03',
    title: 'Give people a reason to care.',
    description:
      'Every piece of content should have a purpose, a personality, and an honest point of view. If it feels like homework to read, nobody is going to remember it.',
  },
];

const EDITORIAL_LEDE = 'Good content is not an accident. It comes from genuine empathy, sharp questions, and a refusal to be boring.';

const READING_BEAT = 3;
const readingCopy: Array<{ lead?: string; text: string }> = [
  { text: EDITORIAL_LEDE },
  ...EDITORIAL_PRINCIPLES.map(({ title, description }) => ({ lead: title, text: description })),
];
const wordsIn = (text: string) => text.trim().split(/\s+/);
const readingScore = readingCopy.reduce<Array<{ lead?: string; text: string; start: number; end: number }>>(
  (score, paragraph) => {
    const start = score.length ? score[score.length - 1].end + READING_BEAT : 0;
    const count = wordsIn(paragraph.text).length + (paragraph.lead ? wordsIn(paragraph.lead).length : 0);
    score.push({ ...paragraph, start, end: start + count });
    return score;
  }, [],
);
const readingLength = readingScore[readingScore.length - 1].end;

function ReadingParagraph({ text, lead, start, className }: {
  text: string;
  lead?: string;
  start: number;
  className?: string;
}) {
  const leadingWords = lead ? wordsIn(lead) : [];
  const renderWords = (items: string[], offset: number) => items.map((word, index) => (
    <React.Fragment key={index}>
      {offset + index > 0 ? ' ' : null}
      <span className="how-i-think__word"
        style={{ '--word-start': (start + offset + index) / readingLength } as React.CSSProperties}>
        {word}
      </span>
    </React.Fragment>
  ));
  return (
    <p className={className}>
      {lead && <strong>{renderWords(leadingWords, 0)}</strong>}
      {renderWords(wordsIn(text), leadingWords.length)}
    </p>
  );
}

function ThinkHeading({ enabled }: { enabled: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const element = heading.current;
    if (!element || !enabled || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          element.dataset.thinkSpark = 'waiting';
        } else if (entry.intersectionRatio >= .65 && element.dataset.thinkSpark !== 'lit') {
          element.dataset.thinkSpark = 'lit';
        }
      }
    }, { threshold: [0, .65] });
    element.dataset.thinkSpark = 'waiting';
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.thinkSpark;
    };
  }, [enabled]);

  return (
    <h2 ref={heading} id="how-i-think-title" className="how-i-think__title" aria-label="How I Think">
      How I <span className="think-idea" aria-hidden="true">Th<span className="think-idea__stem">&#305;<svg
        className="think-idea__bulb" viewBox="0 0 32 42" aria-hidden="true" focusable="false">
        <path d="M16 1C7.9 1 2 7.1 2 14.6c0 5.2 2.7 8.4 5.1 11.5 1.8 2.2 2.6 4.1 2.9 6.1h12c.3-2 1.1-3.9 2.9-6.1 2.4-3.1 5.1-6.3 5.1-11.5C30 7.1 24.1 1 16 1Z" />
        <rect x="9" y="34" width="14" height="3" rx="1.5" />
        <rect x="10" y="39" width="12" height="2.5" rx="1.25" />
      </svg></span>nk</span>
    </h2>
  );
}

function ReadingArticle({ enabled }: { enabled: boolean }) {
  const article = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = article.current;
    const first = element?.querySelector('.how-i-think__lede');
    if (!element || !first) return;
    if (!enabled) return;
    let frame = 0;
    let lastProgress = -1;
    element.dataset.readingMotion = 'true';
    const update = () => {
      frame = 0;
      const top = first.getBoundingClientRect().top;
      const length = element.getBoundingClientRect().bottom - top;
      const height = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (height * .88 - top) / (height * .46 + length)));
      // Keep the reading reveal reversible without invalidating offscreen text on every scroll frame.
      if (lastProgress !== progress) {
        lastProgress = progress;
        element.style.setProperty('--reading-progress', String(progress));
      }
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(element);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      window.cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      delete element.dataset.readingMotion;
      element.style.removeProperty('--reading-progress');
    };
  }, [enabled]);

  return (
    <article ref={article} id="how-i-think" className="how-i-think" aria-labelledby="how-i-think-title"
      style={{ '--reading-rate': readingLength * 1.35 } as React.CSSProperties}>
      <ThinkHeading enabled={enabled} />
      <ReadingParagraph {...readingScore[0]} className="how-i-think__lede" />
      <div className="how-i-think__body">
        {readingScore.slice(1).map((paragraph) => <ReadingParagraph key={paragraph.start} {...paragraph} />)}
      </div>
    </article>
  );
}

export const WorkflowPrinciplesBand: React.FC = () => {
  const headline = useRef<HTMLButtonElement>(null);
  const measurement = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState(20);
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  const [typed, setTyped] = useState(0);
  const [cursor, setCursor] = useState(false);
  const [phase, setPhase] = useState<'typing' | 'holding' | 'erasing'>('typing');
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  const reducedMotion = useReducedMotion();
  const { motionEnabled } = useThemeMotion();
  const instant = Boolean(reducedMotion) || !motionEnabled;

  useEffect(() => {
    const button = headline.current;
    const measure = measurement.current;
    if (!button || !measure) return;
    let cancelled = false;
    const resize = () => {
      const available = button.clientWidth;
      // On narrow screens, the typed word and Execute share a dedicated second line.
      const compact = available < 460;
      button.toggleAttribute('data-compact', compact);
      const measured = compact
        ? (measure.lastElementChild?.getBoundingClientRect().width ?? 0)
        : measure.getBoundingClientRect().width;
      if (available && measured) setFontSize(Math.min(80, (available / measured) * 100 * 0.96));
    };
    const observer = new ResizeObserver(resize);
    observer.observe(button);
    resize();
    document.fonts.ready.then(() => { if (!cancelled) resize(); });
    document.fonts.addEventListener('loadingdone', resize);
    return () => {
      cancelled = true;
      observer.disconnect();
      document.fonts.removeEventListener('loadingdone', resize);
    };
  }, []);

  useEffect(() => {
    if (instant) {
      setStarted(true);
      setTyped('Experiment.'.length);
      setCursor(false);
      return;
    }
    if (!headline.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) {
        setStarted(true);
      }
    }, { threshold: 0.35 });
    observer.observe(headline.current);
    return () => observer.disconnect();
  }, [instant]);

  useEffect(() => {
    const updateVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    if (!started || instant || !visible || !pageVisible) return;
    const timers: number[] = [];
    const length = 'Experiment.'.length;
    if (phase === 'typing' && typed === 0) {
      timers.push(window.setTimeout(() => setCursor(true), 850));
      timers.push(window.setTimeout(() => setTyped(1), 1330));
    } else if (phase === 'typing' && typed < length) {
      timers.push(window.setTimeout(() => setTyped(value => value + 1), 80));
    } else if (phase === 'typing') {
      timers.push(window.setTimeout(() => {
        setCursor(false);
        setPhase('holding');
      }, 650));
    } else if (phase === 'holding') {
      timers.push(window.setTimeout(() => {
        setCursor(true);
        setPhase('erasing');
      }, 4000));
    } else if (typed > 0) {
      timers.push(window.setTimeout(() => setTyped(value => value - 1), 60));
    } else {
      timers.push(window.setTimeout(() => {
        setCursor(false);
        setPhase('typing');
      }, 400));
    }
    return () => timers.forEach(window.clearTimeout);
  }, [instant, pageVisible, phase, started, typed, visible]);

  return (
    <section
      aria-label="Workflow and Editorial Principles"
      className="portfolio-band relative z-10 py-12 md:py-28 film-grain border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 space-y-12 md:space-y-20">
        <div className="portfolio-method" data-instant={instant}>
          <h2>
            <button ref={headline} type="button" className="method-headline"
              data-started={started} style={{ fontSize }} aria-expanded={expanded}
              aria-controls={detailsId} aria-label="Audit. Align. Experiment. Execute. Toggle process details."
              onClick={() => setExpanded(value => !value)}>
              <span className="method-word">Audit.</span>
              <span className="method-word">Align.</span>
              <span className="method-tail">
                <span className="method-insert" data-typed={typed > 0}>{'Experiment.'.slice(0, typed)}<span className="method-cursor" data-visible={cursor} aria-hidden="true" /></span>
                <motion.span layout="position" transition={{ duration: instant ? 0 : 0.095, ease: 'easeOut' }} className="method-word method-execute">Execute.</motion.span>
              </span>
            </button>
          </h2>
          <span ref={measurement} className="method-measure" aria-hidden="true">
            <span>Audit.</span><span>Align.</span><span className="method-measure-tail"><span className="method-insert">Experiment.</span><span>Execute.</span></span>
          </span>
          <div id={detailsId} className="method-details" data-open={expanded} inert={!expanded}>
            <div className="method-details-inner">
            {WORKFLOW_STEPS.map((item) => (
              <div key={item.index} className="method-row">
                <span className="micro-label text-[#C9241B]">{item.index}</span>
                <h3 className="font-display text-xl sm:text-2xl font-bold">{item.title}</h3>
                <p className="font-sans text-base text-[var(--text-muted)] leading-relaxed">{item.description}</p>
              </div>
            ))}
            </div>
          </div>
        </div>

        <ReadingArticle enabled={!instant} />
      </div>
    </section>
  );
};
