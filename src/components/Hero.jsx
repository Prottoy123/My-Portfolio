import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import { HERO_DATA } from '../constants';
import MagneticButton from './ui/MagneticButton';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-20">
          {/* Left Text Content */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-accent font-mono text-sm font-semibold mb-4 tracking-widest uppercase">
              {HERO_DATA.role}
            </p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Hi, I&apos;m <br className="hidden md:block" />
              <span className="text-gradient-flow">{HERO_DATA.name}</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto md:mx-0">
              {HERO_DATA.description}
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
              <MagneticButton>
                <a href="#projects" className="btn btn-primary">
                  View My Work
                </a>
              </MagneticButton>
              <MagneticButton>
                <a href="#contact" className="btn btn-outline">
                  Contact Me
                </a>
              </MagneticButton>
              <div className="flex items-center gap-4 ml-0 md:ml-2">
                <MagneticButton>
                  <a
                    href={HERO_DATA.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="w-12 h-12 rounded-full glass-subtle flex items-center justify-center text-accent hover:border-accent/45 transition-all duration-300"
                  >
                    <Github size={22} />
                  </a>
                </MagneticButton>
                <MagneticButton>
                  <a
                    href={HERO_DATA.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="w-12 h-12 rounded-full glass-subtle flex items-center justify-center text-primary hover:border-primary/45 transition-all duration-300"
                  >
                    <Linkedin size={22} />
                  </a>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Right Image Content */}
          <div className="flex-1 flex justify-center md:justify-end relative">
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] md:w-[520px] h-[420px] md:h-[520px] rounded-full -z-10 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(117, 121, 255, 0.22) 0%, transparent 70%)',
              }}
            />
            <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-3xl overflow-hidden glass p-2 hover:shadow-[0_0_40px_rgba(34,211,238,0.28)] transition-shadow duration-500">
              <img
                src="/profile.png"
                alt={HERO_DATA.name}
                className="w-full h-full object-cover rounded-2xl transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
