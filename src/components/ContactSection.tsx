import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SOCIAL_LINKS } from '../config/social.ts';
import { InstagramIcon, LinkedInIcon, SubstackIcon, WhatsAppIcon } from './SocialIcons.tsx';

const EMAIL_ADDRESS = 'anan.convo@gmail.com';

const externalChannels = [
  { name: 'LinkedIn', url: SOCIAL_LINKS.linkedin, Icon: LinkedInIcon },
  { name: 'Substack', url: SOCIAL_LINKS.substack, Icon: SubstackIcon },
  { name: 'Instagram', url: SOCIAL_LINKS.instagram, Icon: InstagramIcon },
  { name: 'WhatsApp', url: SOCIAL_LINKS.whatsapp, Icon: WhatsAppIcon },
].filter(({ url }) => url.trim());

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL_ADDRESS);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2400);
  };

  return (
    <section
      id="contact"
      className="portfolio-band relative z-10 py-20 md:py-28 film-grain border-t border-[var(--border-hairline)] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Subtle Logo Echo & Closing Statement */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-4">
              <img
                src="/logo-a.png"
                loading="lazy"
                decoding="async"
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
              className="font-display-black font-normal"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 4.4rem)',
                lineHeight: 0.96,
                letterSpacing: '-0.035em',
              }}
            >
              Have something worth{' '}
              <span className="text-[#C9241B]">
                thinking
              </span>{' '}
              about?
            </h2>

            <p className="font-sans text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-xl">
              Open to advisory engagements, brand audits, social content systems, and sharp editorial writing with thoughtful organizations and independent founders.
            </p>
          </div>

          {/* Right: 1-Click Copy Email + Direct Channels */}
          <div className="lg:col-span-5 space-y-8 lg:pt-4">
            <div className="contact-email p-6 border border-[var(--border-hairline)] space-y-4">
              <div className="micro-label text-[var(--text-muted)]">
                E-MAIL
              </div>
              <div className="font-display text-xl sm:text-2xl font-bold break-all">
                {EMAIL_ADDRESS}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  data-cursor="crimson"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--text-ink)] text-[var(--bg-gallery)] hover:bg-[#C9241B] hover:text-[#FAFAFA] micro-label transition-colors cursor-pointer"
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
                  className="micro-label hover:text-[#C9241B] border-b border-[var(--border-hairline)] hover:border-[#C9241B] py-1 transition-colors"
                >
                  OPEN MAIL CLIENT ↗
                </a>
              </div>
            </div>

            <nav aria-label="External channels" className="flex flex-wrap items-center gap-3">
              {externalChannels.map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="grid size-11 place-items-center hover:text-[#C9241B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9241B] transition-colors"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </nav>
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
