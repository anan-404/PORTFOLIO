import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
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
    title: 'GOOD IDEAS BEAT LOUD NOISE',
    description:
      'Brands that chase 10-second algorithmic trends usually burn out fast. Good content earns genuine authority by respecting the reader’s intelligence and offering something smart to chew on.',
  },
  {
    index: '02',
    title: 'SIMPLE WORDS, CLEAR THINKING',
    description:
      'Corporate jargon is usually a disguise for having nothing to say. If an idea cannot be explained in plain, punchy English over coffee, it is not ready to publish.',
  },
  {
    index: '03',
    title: 'GIVE PEOPLE A REASON TO CARE',
    description:
      'Every piece of content should have a purpose, a personality, and an honest point of view. If it feels like homework to read, nobody is going to remember it.',
  },
];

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
      const measured = measure.getBoundingClientRect().width;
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
      className="portfolio-band relative z-10 py-20 md:py-28 film-grain border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 space-y-20">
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
            <span>Audit.</span><span>Align.</span><span className="method-measure-tail"><em>Experiment.</em><span>Execute.</span></span>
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

        {/* Part 2: Editorial Principles */}
        <div className="pt-16 border-t border-[var(--border-hairline)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <h2
              className="font-display font-bold mb-5"
              style={{
                fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)',
                lineHeight: 0.94,
                letterSpacing: '-0.035em',
              }}
            >
              How I{' '}
              <em className="font-serif italic font-normal text-[#C9241B]">
                Think
              </em>
            </h2>
            <p className="font-sans text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-md">
              Good content is not an accident. It comes from genuine empathy, sharp questions, and a refusal to be boring.
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
            {EDITORIAL_PRINCIPLES.map((pr) => (
              <div
                key={pr.index}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
              >
                <div className="md:col-span-2">
                  <span className="micro-label text-[#C9241B]">
                    {pr.index}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] leading-tight">
                    {pr.title}
                  </h3>
                </div>
                <div className="md:col-span-6">
                  <p className="font-sans text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                    {pr.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
