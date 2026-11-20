import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const AboutPhilosophy: React.FC = () => {
  const thinkingPrinciples = [
    {
      title: 'Good ideas beat loud noise',
      subtitle: 'Authority over algorithms',
      text: 'Brands that chase 10-second algorithmic trends usually burn out fast. Good content earns genuine authority by respecting the reader’s intelligence and offering something smart to chew on.'
    },
    {
      title: 'Simple words, clear thinking',
      subtitle: 'Clarity over jargon',
      text: 'Corporate jargon is usually a disguise for having nothing to say. If an idea can’t be explained in plain, punchy English over coffee, it’s not ready to publish.'
    },
    {
      title: 'Give people a reason to care',
      subtitle: 'Purpose & point of view',
      text: 'Every piece of content should have a purpose, a personality, and an honest point of view. If it feels like homework to read, nobody is going to remember it.'
    }
  ];

  return (
    <>
      {/* ABOUT SECTION - Compact Widescreen Layout with Smooth Scroll Transition */}
      <section id="about" className="py-14 md:py-22 border-b border-[#D8D2C7] dark:border-[#383632] scroll-mt-20">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Bold Headline & Tilted B&W Portrait (Sticky on Desktop) */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 lg:sticky lg:top-28 flex flex-col space-y-6"
            >
              <h2 className="font-spartan font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-[#242421] dark:text-[#F5F2EB] leading-[0.95] uppercase">
                CONTENT WITH<br />
                A PURPOSE, A<br />
                PERSONALITY,<br />
                AND SOMETHING<br />
                INTERESTING TO SAY.
              </h2>

              <div className="relative group max-w-xs sm:max-w-sm w-full pt-1">
                <div className="transform -rotate-2 sm:-rotate-3 transition-transform duration-300 group-hover:rotate-0 rounded-xs overflow-hidden border border-[#242421]/20 dark:border-[#F5F2EB]/20 shadow-xl bg-white dark:bg-[#242421] p-2">
                  <img
                    src="/assets/anand_portrait_bw.jpg"
                    alt="Anand - Content Strategist & Writer"
                    className="w-full h-auto object-cover grayscale contrast-115 rounded-xs"
                    loading="lazy"
                  />
                </div>
              </div>
            </motion.div>

            {/* Right Column: Bio Copy, Divider, and Signature Quote */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 flex flex-col justify-start space-y-6 lg:pt-4"
            >
              <p className="text-base sm:text-lg text-[#242421]/90 dark:text-[#F5F2EB]/90 leading-relaxed font-light">
                I’m a Content Strategist with a soft spot for good ideas and an obsession with the thinking behind them. I turn research, audience insights, and brand goals into content that has a purpose, a personality, and ideally, something interesting to say.
              </p>

              <hr className="border-[#D8D2C7] dark:border-[#383632] my-2" />

              {/* Signature Punchy Quote with Black Opening & Closing Quotation Marks */}
              <div className="flex items-start gap-3 sm:gap-4">
                <span
                  className="text-4xl sm:text-5xl font-serif font-black text-[#242421] dark:text-[#F5F2EB] leading-none select-none shrink-0 -mt-1"
                  aria-hidden="true"
                >
                  “
                </span>
                <blockquote className="font-sans font-bold text-lg sm:text-xl md:text-2xl text-[#242421] dark:text-[#F5F2EB] leading-snug tracking-tight">
                  I ask questions, overthink the details, and believe the internet has enough content that nobody asked for.
                  <span
                    className="inline-block text-4xl sm:text-5xl font-serif font-black text-[#242421] dark:text-[#F5F2EB] leading-none select-none ml-2 align-bottom"
                    aria-hidden="true"
                  >
                    ”
                  </span>
                </blockquote>
              </div>

              {/* What I actually do & How we collaborate */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-mono">
                <div className="p-5 border border-[#D8D2C7] dark:border-[#383632] bg-white/40 dark:bg-[#242421]/30 rounded-xs">
                  <div className="text-[#242421] dark:text-[#F5F2EB] uppercase tracking-wider mb-2.5 font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#242421] dark:text-[#F5F2EB]" />
                    <span>WHAT I ACTUALLY DO</span>
                  </div>
                  <ul className="space-y-1.5 text-[#242421]/80 dark:text-[#F5F2EB]/80 font-sans text-xs sm:text-sm font-light">
                    <li>· Content strategy & audience discovery</li>
                    <li>· Long-form articles & editorial features</li>
                    <li>· Brand voice guidelines & narrative tone</li>
                    <li>· High-conversion web copy & essays</li>
                  </ul>
                </div>

                <div className="p-5 border border-[#D8D2C7] dark:border-[#383632] bg-white/40 dark:bg-[#242421]/30 rounded-xs">
                  <div className="text-[#242421] dark:text-[#F5F2EB] uppercase tracking-wider mb-2.5 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#242421] dark:text-[#F5F2EB]" />
                    <span>HOW WE COLLABORATE</span>
                  </div>
                  <ul className="space-y-1.5 text-[#242421]/80 dark:text-[#F5F2EB]/80 font-sans text-xs sm:text-sm font-light">
                    <li>· No robotic buzzwords or generic templates</li>
                    <li>· Fast, honest feedback loops</li>
                    <li>· Respect for the audience’s time and intelligence</li>
                    <li>· Direct human communication from day one</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* THINKING SECTION - Sticky Left Header + Smooth Scrolling Right Column (Video Effect) */}
      <section id="thinking" className="py-14 md:py-20 border-b border-[#D8D2C7] dark:border-[#383632] scroll-mt-20">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Sticky Left Column: Pins cleanly while principles scroll past */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 lg:sticky lg:top-28"
            >
              <div className="text-xs font-mono uppercase tracking-widest text-[#77766F] dark:text-[#9E9C94] mb-2 font-semibold">
                HOW I THINK & WORK
              </div>
              <h2 className="font-spartan text-4xl sm:text-5xl md:text-6xl font-black text-[#242421] dark:text-[#F5F2EB] tracking-tight uppercase mb-4 leading-[0.95]">
                THINKING
              </h2>
              <p className="font-sans text-base sm:text-lg text-[#242421]/80 dark:text-[#F5F2EB]/80 leading-relaxed font-light max-w-md">
                Good content isn&apos;t an accident. It comes from empathy, sharp questions, and a refusal to be boring.
              </p>
            </motion.div>

            {/* Scrolling Right Column: Smoothly transitions each principle as you scroll down or up */}
            <div className="lg:col-span-7 divide-y divide-[#D8D2C7] dark:divide-[#383632] border-t border-[#D8D2C7] dark:border-[#383632]">
              {thinkingPrinciples.map((pr, index) => (
                <motion.div
                  key={pr.title}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="py-8 sm:py-10 first:pt-6 last:pb-2 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                >
                  <div className="md:col-span-5">
                    <h3 className="font-spartan text-2xl sm:text-3xl font-bold text-[#242421] dark:text-[#F5F2EB] leading-tight uppercase mb-1">
                      {pr.title}
                    </h3>
                    <span className="font-sans text-xs text-[#77766F] dark:text-[#9E9C94] font-medium block">
                      {pr.subtitle}
                    </span>
                  </div>
                  <div className="md:col-span-7">
                    <p className="font-sans text-base text-[#242421]/85 dark:text-[#F5F2EB]/85 leading-relaxed font-light">
                      {pr.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
