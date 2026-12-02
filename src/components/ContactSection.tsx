import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SOCIAL_LINKS } from '../config/social.ts';

const EMAIL_ADDRESS = 'anan.convo@gmail.com';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL_ADDRESS);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2400);
  };

  const externalChannels = [
    { label: 'LINKEDIN ↗', url: SOCIAL_LINKS.linkedin },
    { label: 'SUBSTACK ↗', url: SOCIAL_LINKS.substack },
    { label: 'INSTAGRAM ↗', url: SOCIAL_LINKS.instagram },
    { label: 'WHATSAPP ↗', url: SOCIAL_LINKS.whatsapp },
  ].filter((item) => item.url && item.url.trim().length > 0);

  return (
    <section
      id="contact"
      className="relative z-10 py-20 md:py-28 bg-[var(--bg-charcoal)] film-grain text-[#FAFAFA] border-t border-white/15 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Subtle Logo Echo & Closing Statement */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-4">
              <img
                src="/logo-a.png"
                alt="Anand Gupta Monogram"
                className="h-9 w-auto object-contain opacity-90"
                style={{ filter: 'brightness(1.3) contrast(1.08)' }}
                draggable={false}
              />
              <span className="micro-label text-[#C9241B]">
                START A CONVERSATION
              </span>
            </div>

            <h2
              className="font-display font-bold text-[#FAFAFA]"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 4.4rem)',
                lineHeight: 0.96,
                letterSpacing: '-0.035em',
              }}
            >
              Have something worth{' '}
              <em className="font-serif italic font-normal text-[#C9241B]">
                thinking
              </em>{' '}
              about?
            </h2>

            <p className="font-sans text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-xl">
              Open to advisory engagements, brand audits, social content systems, and sharp editorial writing with thoughtful organizations and independent founders.
            </p>
          </div>

          {/* Right: 1-Click Copy Email + Direct Channels */}
          <div className="lg:col-span-5 space-y-8 lg:pt-4">
            <div className="p-6 border border-white/15 bg-white/[0.03] space-y-4">
              <div className="micro-label text-[#A1A1AA]">
                DIRECT ELECTRONIC MAIL
              </div>
              <div className="font-display text-xl sm:text-2xl font-bold text-[#FAFAFA] break-all">
                {EMAIL_ADDRESS}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  data-cursor="crimson"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAFAFA] text-[#111111] hover:bg-[#C9241B] hover:text-[#FAFAFA] micro-label transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>COPIED TO CLIPBOARD</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="micro-label text-[#FAFAFA] hover:text-[#C9241B] border-b border-white/25 hover:border-[#C9241B] py-1 transition-colors"
                >
                  OPEN MAIL CLIENT ↗
                </a>
              </div>
            </div>

            {/* External Social Links with Sliding Underline */}
            <div>
              <div className="micro-label text-[#A1A1AA] mb-4">
                EXTERNAL CHANNELS
              </div>
              <div className="grid grid-cols-2 gap-4">
                {externalChannels.map((ch) => (
                  <a
                    key={ch.label}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative py-2.5 border-b border-white/15 micro-label text-[#FAFAFA] hover:text-[#C9241B] transition-colors flex items-center justify-between"
                  >
                    <span>{ch.label}</span>
                    <span
                      className="absolute left-0 right-0 bottom-0 h-[1px] bg-[#C9241B] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sharp 0px Crimson Copy Toast */}
      {copiedEmail && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-6 z-50 px-4 py-2.5 bg-[#C9241B] text-[#FAFAFA] border border-[#FAFAFA]/20 micro-label"
        >
          EMAIL COPIED — {EMAIL_ADDRESS}
        </div>
      )}
    </section>
  );
};
