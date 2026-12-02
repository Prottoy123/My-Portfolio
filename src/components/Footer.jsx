import { Link } from 'react-router-dom';
import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import { HERO_DATA } from '../constants';
import MagneticButton from './ui/MagneticButton';

const FOOTER_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'Skills', path: '/skills' },
  { name: 'Education', path: '/education' },
  { name: 'Contact', path: '/contact' },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-16 border-t border-white/10 bg-surface/65">
      {/* Subtle top prismatic hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-accent/45 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <Link to="/" className="font-display text-xl font-bold text-gradient inline-block mb-1">
              MI.
            </Link>
            <p className="text-slate-400 text-xs sm:text-sm">
              © {new Date().getFullYear()} {HERO_DATA.name}. Built with React, Tailwind CSS & Vite.
            </p>
          </div>

          {/* Quick Paging Links */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-sm">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-slate-400 hover:text-accent transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Socials + Back to Top */}
          <div className="flex items-center gap-3">
            <MagneticButton>
              <a
                href={HERO_DATA.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-full glass-subtle flex items-center justify-center text-slate-300 hover:text-accent hover:border-accent/40 transition-colors"
              >
                <Github size={16} />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href={HERO_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full glass-subtle flex items-center justify-center text-slate-300 hover:text-primary hover:border-primary/40 transition-colors"
              >
                <Linkedin size={16} />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href={`mailto:${HERO_DATA.email}`}
                aria-label="Email"
                className="w-9 h-9 rounded-full glass-subtle flex items-center justify-center text-slate-300 hover:text-secondary hover:border-secondary/40 transition-colors"
              >
                <Mail size={16} />
              </a>
            </MagneticButton>
            <MagneticButton>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="w-9 h-9 rounded-full glass-subtle flex items-center justify-center text-slate-300 hover:text-white hover:border-accent/50 transition-colors cursor-pointer"
              >
                <ArrowUp size={16} />
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
