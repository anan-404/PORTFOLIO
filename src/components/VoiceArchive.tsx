import { Globe } from 'lucide-react';
import { voiceCaseStudies, type ProofNote, type VoicePlatform } from '../data/voiceArchive.ts';

const platformMarks: Record<Exclude<VoicePlatform, 'Website'>, string> = {
  LinkedIn: '/platform-marks/linkedin.png',
  Instagram: '/platform-marks/instagram.svg',
  Facebook: '/platform-marks/facebook.svg',
  Pinterest: '/platform-marks/pinterest.svg',
  Substack: '/platform-marks/substack.png',
};


function AnnotatedRewrite({ after, notes }: { after: string; notes: readonly ProofNote[] }) {
  let cursor = 0;
  const fragments = notes.map(({ phrase }, index) => {
    const start = after.indexOf(phrase, cursor);
    if (start < 0) return null;
    const leading = after.slice(cursor, start);
    cursor = start + phrase.length;
    return (
      <span key={phrase}>
        {leading}
        <span className="decoration-[var(--accent-crimson)] decoration-1 underline underline-offset-4">{phrase}</span>
        <sup aria-hidden="true" className="ml-0.5 text-[0.65em] font-bold text-[color-mix(in_srgb,var(--accent-crimson)_75%,var(--text-ink))]">{index + 1}</sup>
      </span>
    );
  });

  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(11rem,16rem)] md:items-end md:gap-8">
      <div className="min-w-0 max-w-[64ch]">
        <p className="micro-label mb-2 text-[var(--text-muted)]">After</p>
        <p className="font-display text-xl font-bold leading-snug tracking-tight sm:text-2xl lg:text-[1.7rem]">
          {fragments}{after.slice(cursor)}
        </p>
      </div>
      <ol aria-label="Rewrite annotations" role="list" className="m-0 grid list-none gap-2.5 p-0 pb-0.5">
        {notes.map(({ phrase, label }, index) => (
          <li key={phrase} className="flex items-center gap-2 text-sm font-bold text-[color-mix(in_srgb,var(--accent-crimson)_75%,var(--text-ink))]">
            <svg aria-hidden="true" viewBox="0 0 46 14" className="hidden h-3.5 w-[46px] shrink-0 overflow-visible text-[var(--accent-crimson)] md:block">
              <circle cx="2" cy="11" r="2" fill="currentColor" />
              <path d="M2 11h13l10-8h21" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
            <span aria-hidden="true" className="micro-label">{index + 1}</span>
            <span><span className="sr-only">{phrase}: </span>{label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}



type VoiceStudy = (typeof voiceCaseStudies)[number];
type VoiceExample = VoiceStudy['examples'][number];

const labelClass = 'micro-label text-[var(--text-muted)]';

function CaseProfile({ study }: { study: VoiceStudy }) {
  return (
    <dl className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-5 text-sm sm:gap-x-7 lg:grid-cols-1">
      <div>
        <dt className={labelClass}>Voice</dt>
        <dd className="mt-1.5 leading-snug">{study.voice}</dd>
      </div>
      <div>
        <dt className={labelClass}>Archetype</dt>
        <dd className="mt-1.5 leading-snug">{study.archetype}</dd>
      </div>
      <div>
        <dt className={labelClass}>Target audience</dt>
        <dd className="mt-1.5 leading-snug">{study.targetAudience}</dd>
      </div>
      <div>
        <dt className={labelClass}>Channels</dt>
        <dd className="mt-2">
          <ul aria-label="Channels the voice was designed for" role="list" className="m-0 flex min-h-5 list-none flex-wrap items-center gap-2.5 p-0">
            {study.platforms.map((platform) => (
              <li key={platform} title={platform} className="flex shrink-0 items-center">
                {platform === 'Website' ? (
                  <Globe role="img" aria-label="Website" className="size-4" />
                ) : (
                  <img src={platformMarks[platform]} alt={platform} width={16} height={16} className="size-4 object-contain" />
                )}
              </li>
            ))}
          </ul>
        </dd>
      </div>
    </dl>
  );
}

function ExampleSpread({ example, number }: { example: VoiceExample; number: number }) {
  const { label, problem, before, after, change, notes } = example;
  return (
    <section className="min-w-0" aria-label={label}>
      <div className="mb-6 flex items-baseline gap-3">
        <span aria-hidden="true" className="font-display text-sm font-bold tabular-nums text-[var(--accent-crimson)]">{String(number).padStart(2, '0')}</span>
        <h4 className="font-display text-xl font-bold leading-tight sm:text-2xl">{label}</h4>
      </div>
      <p className="mb-5 max-w-[65ch] text-sm leading-relaxed"><strong>The problem:</strong> {problem}</p>
      <div className="mb-6 max-w-[64ch] text-base">
        <p className={labelClass}>Before</p>
        <p className="mt-2 leading-relaxed text-[var(--text-muted)]">{before}</p>
      </div>
      <AnnotatedRewrite after={after} notes={notes} />
      <p className="mt-6 max-w-[70ch] text-sm leading-relaxed"><strong>What I changed:</strong> {change}</p>
    </section>
  );
}

function jumpToCase(id: string) {
  const target = document.getElementById('voice-case-' + id);
  if (!target) return;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start', behavior: 'instant' });
}

export function VoiceArchive() {
  return (
    <div className="pb-12 pt-5 sm:pb-20 sm:pt-7">
      <nav aria-label="Jump to a case study" className="mb-10 sm:mb-14">
        <p className={labelClass}>Jump to a case</p>
        <ul role="list" className="m-0 mt-1 flex list-none flex-wrap gap-x-5 gap-y-0 p-0">
          {voiceCaseStudies.map((study) => (
            <li key={study.id}>
              <button type="button" onClick={() => jumpToCase(study.id)}
                className="writing-hover-row cursor-pointer px-2 py-3 text-left text-xs font-bold">
                {study.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-24 sm:space-y-36">
        {voiceCaseStudies.map((study, index) => (
          <article key={study.id} aria-labelledby={'voice-case-' + study.id} className="min-w-0">
            <header className="relative mb-10 min-w-0 sm:mb-14">
              <p className={labelClass}>Case study {String(index + 1).padStart(2, '0')} <span className="ml-3">{study.status}</span></p>
              <h2 id={'voice-case-' + study.id} tabIndex={-1}
                className="mt-3 max-w-[19ch] scroll-mt-28 font-display-black text-[clamp(2.9rem,6.6vw,6.1rem)] font-normal leading-[0.94] tracking-[-0.055em] focus:outline-none">
                {study.title}
              </h2>
              <p className="mt-5 max-w-[46ch] text-lg leading-snug text-[var(--text-ink)] sm:text-[1.4rem]">{study.summary}</p>
              <p className="mt-3 text-xs text-[var(--text-muted)]">{study.scope} / {study.formats.join(' / ')}</p>
            </header>

            <div className="mb-10 grid min-w-0 gap-7 sm:mb-14 lg:grid-cols-[minmax(0,2.5fr)_minmax(11rem,1fr)] lg:gap-20">
              <section aria-labelledby={'voice-start-' + study.id}>
                <h3 id={'voice-start-' + study.id} className={labelClass}>Starting point</h3>
                <p className="mt-3 max-w-[56ch] text-base leading-relaxed sm:text-lg">{study.startingPoint}</p>
              </section>
              <CaseProfile study={study} />
            </div>

            <section aria-labelledby={'voice-examples-' + study.id} className="min-w-0 bg-[var(--bg-surface)] px-4 py-7 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
              <h3 id={'voice-examples-' + study.id} className="font-display-black text-[clamp(2rem,4vw,3.4rem)] font-normal leading-none tracking-[-0.04em]">Illustrative copy</h3>
              <p className="mb-8 mt-3 max-w-[54ch] text-xs leading-relaxed text-[var(--text-muted)]">Recreated examples showing the problem and what I changed.</p>
              <ExampleSpread example={study.examples[0]} number={1} />
            </section>

            <section aria-label="The process" className="my-10 grid gap-8 sm:my-14 md:grid-cols-2 md:gap-12 lg:max-w-[88%]">
              <div>
                <h3 className={labelClass}>Finding the voice</h3>
                <p className="mt-3 max-w-[56ch] text-base leading-relaxed">{study.discovery}</p>
              </div>
              <div>
                <h3 className={labelClass}>What changed</h3>
                <p className="mt-3 max-w-[56ch] text-base leading-relaxed">{study.approach}</p>
              </div>
            </section>

            <section aria-label="More illustrative copy" className="min-w-0 space-y-14 bg-[var(--bg-surface)] px-4 py-7 sm:space-y-20 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
              {study.examples.slice(1).map((example, exampleIndex) => (
                <ExampleSpread key={example.label} example={example} number={exampleIndex + 2} />
              ))}
            </section>

            <footer className="mt-10 max-w-[62ch] sm:mt-14">
              <h3 className={labelClass + ' !text-[var(--accent-crimson)]'}>Outcome</h3>
              <p className="mt-3 font-display text-xl font-bold leading-snug tracking-tight sm:text-[1.7rem]">{study.outcome}</p>
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}
