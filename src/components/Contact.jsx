import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle, Copy, Check } from 'lucide-react';
import { FaLinkedin as Linkedin } from 'react-icons/fa';
import { HERO_DATA } from '../constants';
import SpotlightCard from './ui/SpotlightCard';
import MagneticButton from './ui/MagneticButton';

const Contact = () => {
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
    formData.append('access_key', '569175f7-50fc-4cf4-bad1-5193c1bf2fc4');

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
    <section id="contact" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SpotlightCard spotlightColor="rgba(34, 211, 238, 0.13)" hoverLift={false} className="p-10 md:p-16">
          <div
            aria-hidden="true"
            className="absolute -top-16 -right-16 w-72 h-72 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(117, 121, 255, 0.18) 0%, transparent 70%)',
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Let&apos;s <span className="text-gradient">Connect</span>
              </h2>
              <p className="text-slate-400 text-lg mb-10 max-w-md">
                I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
              </p>

              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent shrink-0">
                      <Mail size={22} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-slate-200 font-semibold mb-1">Email</h4>
                      <a
                        href={`mailto:${HERO_DATA.email}`}
                        className="text-slate-400 hover:text-accent transition-colors truncate block"
                      >
                        {HERO_DATA.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-accent/45 text-xs font-mono text-slate-300 hover:text-accent transition-colors cursor-pointer"
                  >
                    {copiedEmail ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary shrink-0">
                    <Linkedin size={22} />
                  </div>
                  <div>
                    <h4 className="text-slate-200 font-semibold mb-1">LinkedIn</h4>
                    <a
                      href={HERO_DATA.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-400 hover:text-primary transition-colors"
                    >
                      {HERO_DATA.linkedin.replace('https://', '')}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <form className="flex flex-col gap-6" onSubmit={onSubmit}>
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-slate-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="contact-name"
                  required
                  placeholder="Your Name"
                  className="w-full px-5 py-4 rounded-xl bg-background/70 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/25 transition-all"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-slate-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="contact-email"
                  required
                  placeholder="Your Email"
                  className="w-full px-5 py-4 rounded-xl bg-background/70 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/25 transition-all"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  id="contact-message"
                  required
                  placeholder="Your Message"
                  rows="4"
                  className="w-full px-5 py-4 rounded-xl bg-background/70 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/25 transition-all resize-y"
                />
              </div>

              <div className="flex items-center justify-between mt-2">
                <MagneticButton>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary self-start disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    {!isSubmitting && <Send size={18} />}
                  </button>
                </MagneticButton>

                <AnimatePresence>
                  {result && (
                    <motion.span
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`text-sm font-medium flex items-center gap-2 ${
                        isSuccess ? 'text-emerald-400' : 'text-rose-400'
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
      </div>
    </section>
  );
};

export default Contact;
