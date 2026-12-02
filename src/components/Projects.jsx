import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, BookOpen, CheckCircle, Activity, Layers } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import { PROJECTS_DATA, ONGOING_PROJECT_DATA } from '../constants';
import SpotlightCard from './ui/SpotlightCard';
import MagneticButton from './ui/MagneticButton';

const FILTER_TABS = [
  { id: 'all', label: 'All Projects' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'realtime', label: 'Real-Time & AI' },
  { id: 'fullstack', label: 'Full-Stack' },
];

const matchesFilter = (project, filterId) => {
  if (filterId === 'all') return true;
  const techList = project.tech.map((t) => t.toLowerCase()).join(' ');
  if (filterId === 'backend') {
    return /nestjs|node|postgresql|redis|prisma|swagger|docker/.test(techList);
  }
  if (filterId === 'realtime') {
    return /socket|websocket|gemini|ai/.test(techList);
  }
  if (filterId === 'fullstack') {
    return /react|stripe|appwrite|redux|tailwind/.test(techList);
  }
  return true;
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const allProjects = useMemo(
    () => [ONGOING_PROJECT_DATA, ...PROJECTS_DATA],
    []
  );

  const filteredProjects = useMemo(
    () => allProjects.filter((project) => matchesFilter(project, activeFilter)),
    [allProjects, activeFilter]
  );

  return (
    <section id="projects" className="py-16 md:py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>

          {/* Interactive Filter Tabs */}
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl glass-subtle border border-white/10">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/30 via-accent/20 to-secondary/20 border border-white/15 shadow-[0_0_18px_rgba(34,211,238,0.2)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {tab.id === 'all' && <Layers size={13} className="text-accent" />}
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="flex flex-col gap-12 md:gap-14">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isOngoing = Boolean(project.status);
              return (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightCard
                    spotlightColor={
                      isOngoing ? 'rgba(245, 158, 11, 0.13)' : 'rgba(117, 121, 255, 0.14)'
                    }
                    accent={isOngoing ? 'amber' : 'cyan'}
                    className={`rounded-3xl ${
                      isOngoing
                        ? 'border border-amber-400/30 shadow-[0_0_40px_-14px_rgba(245,158,11,0.22)]'
                        : ''
                    }`}
                  >
                    {/* IDE Window Header */}
                    <div className="flex items-center justify-between px-6 py-3.5 bg-surface-elevated border-b border-white/8">
                      <div className="flex gap-2">
                        <span className="w-3 h-3 rounded-full bg-rose-500/85 shadow-[0_0_8px_rgba(244,63,94,0.45)]" />
                        <span className="w-3 h-3 rounded-full bg-amber-400/85 shadow-[0_0_8px_rgba(251,191,36,0.45)]" />
                        <span className="w-3 h-3 rounded-full bg-emerald-400/85 shadow-[0_0_8px_rgba(52,211,153,0.45)]" />
                      </div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-400 truncate max-w-[65%]">
                        <BookOpen size={14} className="text-accent shrink-0" />
                        <span className="truncate">
                          {project.title.toLowerCase().replace(/\s+/g, '-')}-readme.md
                        </span>
                      </div>
                      <span className="hidden sm:inline-block font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/10">
                        {isOngoing ? 'ACTIVE' : 'PROD'}
                      </span>
                    </div>

                    {isOngoing && (
                      <div className="w-full flex items-center justify-center gap-4 pt-7 md:pt-9 px-8">
                        <div className="h-[1px] bg-gradient-to-r from-transparent to-amber-400/40 w-16 md:w-32" />
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-semibold tracking-wide shadow-[0_0_18px_rgba(245,158,11,0.16)]">
                          <Activity size={16} className="animate-pulse" /> Ongoing Project
                        </div>
                        <div className="h-[1px] bg-gradient-to-l from-transparent to-amber-400/40 w-16 md:w-32" />
                      </div>
                    )}

                    <div
                      className={`p-7 md:p-11 flex flex-col lg:flex-row gap-10 lg:gap-12 ${
                        isOngoing ? 'pt-6 md:pt-7' : ''
                      }`}
                    >
                      {/* Left side: Context */}
                      <div className="flex-1 space-y-7 flex flex-col">
                        <div>
                          <h3
                            className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-4 transition-colors duration-300 ${
                              isOngoing ? 'group-hover:text-amber-200' : 'group-hover:text-accent'
                            }`}
                          >
                            {project.title}
                          </h3>
                          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2.5 pt-1">
                          {project.tech.map((tech, i) => (
                            <span
                              key={i}
                              className={`text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-[transform,border-color] duration-150 hover:-translate-y-0.5 ${
                                tech.toLowerCase() === 'postgresql'
                                  ? 'text-sky-300 bg-sky-400/12 border-sky-400/35 font-bold'
                                  : 'text-pink-200 bg-secondary/10 border-secondary/25 hover:border-accent/40'
                              }`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-4 pt-4 mt-auto">
                          {project.liveLink && project.liveLink !== '#' && (
                            <MagneticButton>
                              <a
                                href={project.liveLink}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-primary"
                              >
                                <ExternalLink size={18} /> Live Link
                              </a>
                            </MagneticButton>
                          )}
                          {project.githubLink && project.githubLink !== '#' && (
                            <MagneticButton>
                              <a
                                href={project.githubLink}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-outline"
                              >
                                <Github size={18} /> Source Code
                              </a>
                            </MagneticButton>
                          )}
                          {project.swaggerLink && project.swaggerLink !== '#' && (
                            <MagneticButton>
                              <a
                                href={project.swaggerLink}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-primary"
                              >
                                <BookOpen size={18} /> Swagger Docs
                              </a>
                            </MagneticButton>
                          )}
                        </div>
                      </div>

                      {/* Right side: Readme / Features */}
                      <div className="flex-1 bg-background/80 rounded-2xl p-6 md:p-8 border border-white/8 font-mono text-sm relative overflow-hidden group-hover:border-accent/25 transition-colors duration-300">
                        <div
                          aria-hidden="true"
                          className="absolute -top-12 -right-12 w-56 h-56 rounded-full pointer-events-none"
                          style={{
                            background:
                              'radial-gradient(circle, rgba(117, 121, 255, 0.14) 0%, transparent 70%)',
                          }}
                        />

                        <h4 className="text-accent font-bold mb-6 flex items-center gap-2 text-base md:text-lg">
                          <span className="text-slate-500">&gt;</span> ## Key_Features
                        </h4>
                        <ul className="space-y-4 text-slate-300">
                          {project.features.map((feature, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-3.5 p-2.5 -mx-2.5 rounded-xl hover:bg-white/[0.03] transition-colors"
                            >
                              <span
                                className={`mt-0.5 shrink-0 ${
                                  isOngoing ? 'text-amber-400' : 'text-secondary'
                                }`}
                              >
                                <CheckCircle size={17} />
                              </span>
                              <span className="leading-relaxed text-xs sm:text-sm md:text-[15px]">
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
