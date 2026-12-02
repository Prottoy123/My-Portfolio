import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle, Copy, Check, MessageSquare } from 'lucide-react';
import { FaLinkedin as Linkedin } from 'react-icons/fa';
import { HERO_DATA } from '../constants';
import SpotlightCard from '../components/ui/SpotlightCard';
import MagneticButton from '../components/ui/MagneticButton';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const ContactPage = () => {
  const [result, setResult] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(HERO_DATA.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored when clipboard API is unavailable
    }
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult('Sending....');
    setIsSuccess(false);

    const formData = new FormData(event.target);

    // Web3Forms Access Key - You can get your free key at https://web3forms.com/
    formData.append('access_key', 'YOUR_ACCESS_KEY_HERE');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult('Message Sent Successfully!');
        setIsSuccess(true);
        event.target.reset();
      } else {
        console.error('Error', data);
        setResult(data.message || 'Failed to send message.');
      }
    } catch (error) {
      console.error('Error', error);
      setResult('Something went wrong! Please try again.');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setResult('');
        setIsSuccess(false);
      }, 5000);
    }
  };

  return (
    <div className="py-14 md:py-20 pb-28">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/12 border border-primary/25 text-primary text-xs font-mono uppercase tracking-wider mb-5">
            <MessageSquare size={14} className="text-accent" /> Open To Opportunities
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-5">
            Let&apos;s <span className="text-gradient-flow">Connect</span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Ready to scale your backend or need a robust custom API? I&apos;m currently looking for new opportunities and would love to hear about your project.
          </p>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <SpotlightCard
            spotlightColor="rgba(34, 211, 238, 0.13)"
            hoverLift={false}
            className="p-8 md:p-14 rounded-3xl"
          >
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 w-80 h-80 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(117, 121, 255, 0.18) 0%, transparent 70%)',
              }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              <div className="flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-3">Reach Out Directly</h2>
                <p className="text-slate-400 text-sm mb-8">
                  Choose a channel below or drop a quick message through the form.
                </p>

                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4 p-3.5 -mx-3.5 rounded-2xl hover:bg-white/[0.03] transition-colors group">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/15 border border-white/10 flex items-center justify-center text-accent group-hover:scale-105 transition-transform shrink-0">
                        <Mail size={20} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-slate-200 font-semibold mb-0.5 text-sm">Email</h4>
                        <a
                          href={`mailto:${HERO_DATA.email}`}
                          className="text-slate-400 hover:text-accent transition-colors text-sm truncate block"
                        >
                          {HERO_DATA.email}
                        </a>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-accent/45 text-xs font-mono text-slate-300 hover:text-accent transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check size={13} className="text-emerald-400" />
                          <span className="text-emerald-300">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span>Copy</span>
                        </>
                      )}
                    </motion.button>
                  </div>

                  <a
                    href={HERO_DATA.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 p-3.5 -mx-3.5 rounded-2xl hover:bg-white/[0.03] transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/15 border border-white/10 flex items-center justify-center text-primary group-hover:scale-105 transition-transform shrink-0">
                      <Linkedin size={20} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-slate-200 font-semibold mb-0.5 text-sm">LinkedIn</h4>
                      <span className="text-slate-400 group-hover:text-primary transition-colors text-sm truncate block">
                        {HERO_DATA.linkedin.replace('https://', '').replace('www.', '')}
                      </span>
                    </div>
                  </a>

                  <a
                    href={HERO_DATA.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 p-3.5 -mx-3.5 rounded-2xl hover:bg-white/[0.03] transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/15 border border-white/10 flex items-center justify-center text-sky-400 group-hover:scale-105 transition-transform shrink-0">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-slate-200 font-semibold mb-0.5 text-sm">Facebook</h4>
                      <span className="text-slate-400 group-hover:text-sky-300 transition-colors text-sm">
                        {HERO_DATA.facebook.replace('https://www.facebook.com/', '')}
                      </span>
                    </div>
                  </a>

                  <a
                    href={HERO_DATA.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 p-3.5 -mx-3.5 rounded-2xl hover:bg-white/[0.03] transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/15 border border-white/10 flex items-center justify-center text-secondary group-hover:scale-105 transition-transform shrink-0">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-slate-200 font-semibold mb-0.5 text-sm">Instagram</h4>
                      <span className="text-slate-400 group-hover:text-secondary transition-colors text-sm">
                        {HERO_DATA.instagram.replace('https://www.instagram.com/', '')}
                      </span>
                    </div>
                  </a>

                  <a
                    href={HERO_DATA.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 p-3.5 -mx-3.5 rounded-2xl hover:bg-white/[0.03] transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/15 border border-white/10 flex items-center justify-center text-slate-200 group-hover:scale-105 transition-transform shrink-0">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-slate-200 font-semibold mb-0.5 text-sm">GitHub</h4>
                      <span className="text-slate-400 group-hover:text-white transition-colors text-sm">
                        {HERO_DATA.github.replace('https://github.com/', '')}
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              <form className="flex flex-col gap-5" onSubmit={onSubmit}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    placeholder="Your Name"
                    className="w-full px-5 py-3.5 rounded-xl bg-background/70 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/25 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    placeholder="Your Email"
                    className="w-full px-5 py-3.5 rounded-xl bg-background/70 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/25 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    placeholder="Tell me about your project..."
                    rows="4"
                    className="w-full px-5 py-3.5 rounded-xl bg-background/70 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/25 transition-all resize-y"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 mt-2">
                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn btn-primary group disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                      {!isSubmitting && (
                        <Send
                          size={17}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      )}
                    </button>
                  </MagneticButton>

                  <AnimatePresence>
                    {result && (
                      <motion.span
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className={`text-sm font-medium flex items-center gap-2 px-3 py-1.5 rounded-lg border ${
                          isSuccess
                            ? 'text-emerald-300 bg-emerald-500/10 border-emerald-400/25'
                            : 'text-rose-300 bg-rose-500/10 border-rose-400/25'
                        }`}
                      >
                        {isSuccess && <CheckCircle size={16} />}
                        {result}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;
