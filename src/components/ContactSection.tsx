import React, { useState } from 'react';
import { Send, Check } from 'lucide-react';
import { motion } from 'motion/react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-14 md:py-22 border-b border-[#D8D2C7] dark:border-[#383632] scroll-mt-20">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Sticky Heading and Context */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:sticky lg:top-28 space-y-6"
          >
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#242421] dark:text-[#F5F2EB] mb-2 font-bold">
                Inquiries & Collaborations
              </div>

              <h2 className="font-spartan text-4xl sm:text-5xl md:text-6xl font-black text-[#242421] dark:text-[#F5F2EB] tracking-tight leading-[1.02] mb-4 uppercase">
                HAVE SOMETHING WORTH THINKING ABOUT?
              </h2>

              <p className="font-sans text-base sm:text-lg text-[#242421]/80 dark:text-[#F5F2EB]/80 leading-relaxed font-light max-w-xl">
                Open to advisory engagements, publication management, brand positioning, 
                and sharp editorial writing with thoughtful organizations and independent founders.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Clean Editorial Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 border border-[#D8D2C7] dark:border-[#383632] bg-white/40 dark:bg-[#242421]/30 p-7 sm:p-9 rounded-sm"
          >
            {submitted ? (
              <div className="py-10 text-center space-y-4 animate-in fade-in">
                <div className="w-10 h-10 rounded-full bg-[#242421] text-[#F5F2EB] dark:bg-[#F5F2EB] dark:text-[#242421] flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-spartan text-2xl font-bold uppercase text-[#242421] dark:text-[#F5F2EB]">
                  Message Dispatched
                </h3>
                <p className="font-sans text-sm font-light text-[#77766F] dark:text-[#9E9C94] max-w-sm mx-auto">
                  Thank you, {formData.name}. Your note has been received. I will review your inquiry and follow up directly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="mt-4 px-4 py-2 border border-[#D8D2C7] dark:border-[#383632] text-xs font-spartan font-bold uppercase tracking-wider text-[#242421] dark:text-[#F5F2EB] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-spartan font-bold uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    placeholder="First & Last Name"
                    className="w-full px-3.5 py-2.5 text-sm font-sans bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB] font-light focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-[#242421]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-spartan font-bold uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94] mb-1.5">
                    Your Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    placeholder="name@organization.com"
                    className="w-full px-3.5 py-2.5 text-sm font-sans bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB] font-light focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-[#242421]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-spartan font-bold uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94] mb-1.5">
                    Subject / Topic of Inquiry
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData((p) => ({ ...p, subject: e.target.value }))}
                    placeholder="Brand Positioning, Editorial Writing, Content Strategy..."
                    className="w-full px-3.5 py-2.5 text-sm font-sans bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB] font-light focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-[#242421]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-spartan font-bold uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94] mb-1.5">
                    Context or Perspective *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                    placeholder="Share the challenge, question, or problem space..."
                    className="w-full px-3.5 py-2.5 text-sm font-sans bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB] font-light focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-[#242421]"
                  />
                </div>

                <div className="pt-1 flex items-center justify-between">
                  <span className="text-[11px] font-sans text-[#77766F] dark:text-[#9E9C94]">
                    Direct correspondence.
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#242421] hover:bg-[#242421]/90 text-[#F5F2EB] dark:bg-[#F5F2EB] dark:hover:bg-[#F5F2EB]/90 dark:text-[#242421] text-xs font-spartan font-bold uppercase tracking-wider rounded-xs transition-colors cursor-pointer"
                  >
                    <span>Transmit Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
