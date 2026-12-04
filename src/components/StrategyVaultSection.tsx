import React, { useState } from 'react';
import { StrategyVaultModal, PlaybookId } from './StrategyVaultModal.tsx';
import { usePortal } from './PortalTransition.tsx';

interface VaultItem {
  id: PlaybookId;
  num: string;
  badge: string;
  brand: string;
  handle: string;
  diagnosis: string;
  metrics: [string, string];
}

const VAULT_ITEMS: VaultItem[] = [
  {
    id: 'bookipi',
    num: '(1)',
    badge: 'GLOBAL SAAS • AU → INDIA TRANSCREATION',
    brand: 'Bookipi',
    handle: '@bookipi',
    diagnosis:
      'Refocusing a 10.1K-follower Australian invoicing app from geo-locked AI pins to Indian soloists & export freelancers.',
    metrics: ['North Star: 7-Day First Invoice', '3 Matched-Pair Scripts'],
  },
  {
    id: 'yws',
    num: '(2)',
    badge: 'B2B AGENCY • INBOUND PIPELINE',
    brand: 'Young Web Solutions',
    handle: '@youngwebsolutions.agency',
    diagnosis:
      'Fixing a 3.9/10 storefront where 63.6% of posts were uploaded in one day, turning 200+ global builds into qualified retainer DMs.',
    metrics: ['3 Buyer Funnels (AUDIT / PARTNER / SOFTWARE)', 'Live Lead Flow PLG'],
  },
  {
    id: 'konversa',
    num: '(3)',
    badge: 'EDTECH • ORGANIC ENQUIRY ENGINE',
    brand: 'Konversa Global',
    handle: '@konversa.in',
    diagnosis:
      '32-page audit, 7-day 70/20/10 entertainment-first calendar, and commission-based creator playbook for Germany study-abroad.',
    metrics: ['24-Post Audit', '17% → 40% TOFU Rebalance'],
  },
];

export const StrategyVaultSection: React.FC = () => {
  const [activePlaybook, setActivePlaybook] = useState<PlaybookId | null>(null);
  const { triggerPortal } = usePortal();

  const handleOpenPlaybook = (item: VaultItem) => {
    triggerPortal(item.brand, () => setActivePlaybook(item.id));
  };

  return (
    <section
      id="strategy-vault"
      className="relative z-10 py-20 md:py-28 bg-[var(--bg-gallery)] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Clean Section Header */}
        <div className="pb-6 mb-10">
          <h2
            className="font-display font-bold text-[var(--text-ink)] mb-3"
            style={{
              fontSize: 'clamp(2.4rem, 4.8vw, 4rem)',
              lineHeight: 0.94,
              letterSpacing: '-0.035em',
            }}
          >
            Strategy{' '}
            <em className="font-serif italic font-normal text-[#C9241B]">
              Vault
            </em>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[var(--text-muted)] max-w-xl">
            Account audits, market adaptations, and short-form scripts built before launch.
          </p>
        </div>

        {/* Brutalist Crimson Full-Width Stacked Rows (5-Col / 7-Col Zero Truncation) */}
        <div className="space-y-3">
          {VAULT_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => handleOpenPlaybook(item)}
              onPointerEnter={event => {
                if (event.pointerType === 'mouse') event.currentTarget.dataset.mouseHover = 'true';
              }}
              onPointerLeave={event => {
                if (event.pointerType === 'mouse') delete event.currentTarget.dataset.mouseHover;
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenPlaybook(item);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Inspect playbook: ${item.brand}`}
              className="index-row cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#C9241B]"
            >
              <div className="py-7 sm:py-9 px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                {/* Left 5 Columns: Complete Unclipped Title in Bricolage Grotesque */}
                <div className="lg:col-span-5 flex items-baseline gap-3.5">
                  <span className="vault-row-accent micro-label text-[#C9241B] transition-colors shrink-0">
                    {item.num}
                  </span>
                  <h3
                    className="vault-row-accent font-display font-bold uppercase text-[#C9241B] transition-colors"
                    style={{
                      fontSize: 'clamp(1.6rem, 3.1vw, 2.75rem)',
                      lineHeight: 1.02,
                      letterSpacing: '-0.03em',
                    }}
                  >
                    {item.brand}
                  </h3>
                </div>

                {/* Right 7 Columns: Category + Diagnosis + Metrics */}
                <div className="lg:col-span-7 flex flex-col gap-1.5">
                  <div className="vault-row-accent flex flex-wrap items-center justify-between gap-2 micro-label text-[#C9241B] transition-colors">
                    <span>
                      {item.badge} — {item.handle}
                    </span>
                    <span>INSPECT →</span>
                  </div>
                  <p className="vault-row-description font-sans text-sm sm:text-base text-[var(--text-ink)] leading-snug transition-colors">
                    {item.diagnosis}
                  </p>
                  <div className="vault-row-metrics micro-label text-[var(--text-muted)] pt-1 transition-colors">
                    {item.metrics[0]} • {item.metrics[1]}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Swiss Gallery Sheet Modal */}
      <StrategyVaultModal
        activePlaybook={activePlaybook}
        onClose={() => setActivePlaybook(null)}
      />
    </section>
  );
};
