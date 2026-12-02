import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from './ui/MagneticButton';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'Skills', path: '/skills' },
  { name: 'Education', path: '/education' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [openMenuPath, setOpenMenuPath] = useState(null);
  const location = useLocation();

  const mobileMenuOpen = openMenuPath === location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setOpenMenuPath((prev) => (prev === location.pathname ? null : location.pathname));
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,padding,border-color] duration-200 ${
        scrolled
          ? 'bg-background/88 backdrop-blur-md border-b border-white/10 py-3'
          : 'py-5 bg-transparent'
      } ${mobileMenuOpen ? 'bg-surface/95 backdrop-blur-md' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Brand Logo */}
          <MagneticButton strength={0.18}>
            <Link
              to="/"
              className="group relative inline-flex items-center gap-2 font-display text-2xl font-bold tracking-tight z-50"
            >
              <span className="text-gradient">MI.</span>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-transform duration-200 group-hover:scale-150"
              />
            </Link>
          </MagneticButton>

          {/* Desktop Floating Pill Navigation */}
          <div className="hidden md:flex items-center gap-1 p-1.5 rounded-full glass-subtle border border-white/10">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/25 via-accent/15 to-secondary/20 border border-white/15"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    )}
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden z-50 p-2 rounded-xl glass-subtle text-slate-300 hover:text-accent active:scale-95 transition-all focus:outline-none cursor-pointer"
            onClick={toggleMobileMenu}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden absolute top-full left-0 right-0 bg-surface/95 backdrop-blur-md border-b border-white/10 overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-5 flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setOpenMenuPath(null)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl font-medium text-base transition-colors ${
                      isActive
                        ? 'bg-primary/15 text-white border border-primary/30'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-accent" />
                    )}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
