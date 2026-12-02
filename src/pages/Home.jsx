import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Terminal,
  Code2,
  Database,
  Server,
  ArrowRight,
  Download,
  Briefcase,
  Layout,
  BookOpen,
  Microscope,
  Cpu,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import {
  HERO_DATA,
  SERVICES_DATA,
  PROJECTS_DATA,
  THESIS_DATA,
  ONGOING_PROJECT_DATA,
} from '../constants';
import profileImage from '../assets/Profile Image.jpg';
import SpotlightCard from '../components/ui/SpotlightCard';
import MagneticButton from '../components/ui/MagneticButton';
import LiveTelemetryTerminal from '../components/ui/LiveTelemetryTerminal';
import ArchitecturePipeline from '../components/ui/ArchitecturePipeline';
import SkillSlider from '../components/ui/SkillSlider';

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const Home = () => {
  return (
    <div className="flex flex-col gap-24 md:gap-28 pb-20">
      {/* 1. HERO SECTION */}
      <section className="min-h-[84vh] flex items-center relative overflow-hidden pt-6 md:pt-8">
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left Text Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="flex-1 text-center lg:text-left"
            >
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface-elevated text-slate-200 text-xs sm:text-sm font-medium mb-6 border border-white/10"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>Software Engineer | Backend Focused</span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4"
              >
                Hi, I&apos;m <span className="text-gradient">{HERO_DATA.name}</span>
              </motion.h1>

              <motion.h2
                variants={fadeUp}
                className="text-2xl md:text-4xl font-semibold mb-6 leading-tight text-slate-200"
              >
                Architecting Scalable APIs <br className="hidden md:block" />
                <span className="text-slate-400">&amp; Robust Data Flow.</span>
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="text-slate-400 text-base sm:text-lg md:text-xl mb-9 leading-relaxed max-w-2xl mx-auto lg:mx-0"
              >
                {HERO_DATA.description}
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-5"
              >
                <MagneticButton strength={0.18}>
                  <Link
                    to="/contact"
                    className="btn btn-primary px-7 py-3.5 text-base sm:text-lg group"
                  >
                    <Briefcase
                      size={19}
                      className="transition-transform duration-200 group-hover:-rotate-6"
                    />
                    Hire Me
                  </Link>
                </MagneticButton>

                <MagneticButton strength={0.18}>
                  <a
                    href="/Resume_Of_Monjurul_Islam.pdf"
                    download="Resume_Of_Monjurul_Islam.pdf"
                    className="btn btn-outline px-7 py-3.5 text-base sm:text-lg group"
                  >
                    <Download
                      size={19}
                      className="transition-transform duration-200 group-hover:translate-y-0.5 text-accent"
                    />
                    Download Resume
                  </a>
                </MagneticButton>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="flex items-center justify-center lg:justify-start gap-4 mt-8"
              >
                <MagneticButton strength={0.18}>
                  <a
                    href={HERO_DATA.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="w-11 h-11 rounded-full glass-subtle flex items-center justify-center text-slate-200 hover:text-accent hover:border-accent/45 transition-colors duration-200"
                  >
                    <Github size={20} />
                  </a>
                </MagneticButton>
                <MagneticButton strength={0.18}>
                  <a
                    href={HERO_DATA.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="w-11 h-11 rounded-full glass-subtle flex items-center justify-center text-slate-200 hover:text-primary hover:border-primary/45 transition-colors duration-200"
                  >
                    <Linkedin size={20} />
                  </a>
                </MagneticButton>
                <span className="hidden sm:inline-flex items-center gap-2 text-xs font-mono text-slate-500 pl-2">
                  <span className="h-px w-6 bg-white/15" />
                  MERN · PERN · Distributed Systems
                </span>
              </motion.div>
            </motion.div>

            {/* Right Portrait + Interactive Live Telemetry Console */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex justify-center lg:justify-end relative w-full"
            >
              <div
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full -z-10 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(117, 121, 255, 0.22) 0%, rgba(34, 211, 238, 0.08) 45%, transparent 72%)',
                }}
              />

              <div className="relative w-full max-w-md">
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56 mx-auto mb-[-52px] z-20">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2.5 rounded-full border border-dashed border-accent/35 animate-spin-slow pointer-events-none"
                  />
                  <div className="w-full h-full rounded-full overflow-hidden glass p-1.5 shadow-[0_0_36px_rgba(117,121,255,0.28)] transition-transform duration-300 hover:scale-[1.03]">
                    <img
                      src={profileImage}
                      alt={HERO_DATA.name}
                      decoding="async"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                </div>

                <LiveTelemetryTerminal />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SPECIALIZED SERVICES (Grid) */}
      <section className="max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Specialized <span className="text-gradient">Services</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Delivering high-performance architecture tailored for scalability and security.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {SERVICES_DATA.map((service, index) => {
            const Icon =
              index === 0 ? Code2 : index === 1 ? Database : index === 2 ? Server : Layout;
            return (
              <SpotlightCard key={index} variants={fadeUp} className="p-7 rounded-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/15 border border-white/10 flex items-center justify-center text-accent group-hover:scale-105 group-hover:border-accent/40 transition-all duration-200">
                    <Icon size={24} />
                  </div>
                  <span className="font-mono text-xs text-slate-500 group-hover:text-accent transition-colors">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm">{service.description}</p>
              </SpotlightCard>
            );
          })}
        </motion.div>
      </section>

      {/* 3. SMOOTH SKILL SLIDER */}
      <SkillSlider />

      {/* 4. INTERACTIVE SYSTEM ARCHITECTURE PIPELINE */}
      <ArchitecturePipeline />

      {/* 5. ONGOING PROJECT SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ongoing <span className="text-gradient">Project</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Building a next-generation enterprise application with modern architecture.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeUp}
        >
          <SpotlightCard
            spotlightColor="rgba(245, 158, 11, 0.12)"
            accent="amber"
            hoverLift={false}
            className="p-7 md:p-12 rounded-3xl border border-amber-400/25 shadow-[0_0_40px_-15px_rgba(245,158,11,0.2)]"
          >
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
              <div className="flex-1 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 text-amber-300 text-xs font-bold border border-amber-400/30">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    {ONGOING_PROJECT_DATA.status}
                  </div>
                  <span className="font-mono text-xs text-slate-400 flex items-center gap-1.5">
                    <Sparkles size={13} className="text-accent" /> The Engine Room
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold group-hover:text-amber-200 transition-colors">
                  {ONGOING_PROJECT_DATA.title}
                </h3>
                <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                  {ONGOING_PROJECT_DATA.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {ONGOING_PROJECT_DATA.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-transform duration-150 hover:-translate-y-0.5 ${
                        tech.toLowerCase() === 'postgresql'
                          ? 'text-sky-300 bg-sky-400/12 border-sky-400/30'
                          : 'text-slate-200 bg-white/[0.04] border-white/10 hover:border-amber-400/35'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {ONGOING_PROJECT_DATA.githubLink && (
                  <div className="pt-2">
                    <MagneticButton strength={0.18}>
                      <a
                        href={ONGOING_PROJECT_DATA.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline text-sm"
                      >
                        <Github size={17} /> Inspect Repository
                      </a>
                    </MagneticButton>
                  </div>
                )}
              </div>

              <div className="flex-1 bg-background/80 rounded-2xl p-6 md:p-8 border border-white/10 font-mono text-sm relative">
                <h4 className="text-accent font-bold mb-5 flex items-center gap-2 text-base md:text-lg">
                  <span className="text-slate-500">&gt;</span> ## Core_Architecture
                </h4>
                <ul className="space-y-4 text-slate-300">
                  {ONGOING_PROJECT_DATA.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3.5 p-2.5 -mx-2.5 rounded-xl hover:bg-white/[0.03] transition-colors"
                    >
                      <span className="text-amber-400 mt-0.5 shrink-0">
                        <Terminal size={16} />
                      </span>
                      <span className="leading-relaxed text-xs sm:text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </section>

      {/* 6. ACADEMIC & RESEARCH BACKGROUND */}
      <section className="max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Academic &amp; <span className="text-gradient">Research</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">{THESIS_DATA.status}</p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeUp}
        >
          <SpotlightCard
            spotlightColor="rgba(244, 114, 182, 0.12)"
            accent="pink"
            hoverLift={false}
            className="p-7 md:p-12 rounded-3xl"
          >
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary/12 text-secondary text-sm font-medium border border-secondary/25">
                  <Microscope size={16} /> B.Sc. Computer Science Thesis
                </div>
                <Link
                  to="/education"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-cyan-200 transition-colors"
                >
                  Academic Timeline <ArrowRight size={15} />
                </Link>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold mb-5">{THESIS_DATA.title}</h3>
              <p className="text-slate-300 text-base md:text-lg mb-10 leading-relaxed max-w-4xl">
                {THESIS_DATA.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                <div>
                  <h4 className="text-lg md:text-xl font-semibold mb-6 flex items-center gap-2 text-primary">
                    <Cpu size={20} /> Methodology &amp; Architecture
                  </h4>
                  <div className="space-y-5">
                    {THESIS_DATA.methodology.map((item, i) => (
                      <div
                        key={i}
                        className="flex gap-4 p-4 rounded-2xl bg-background/65 border border-white/8 hover:border-primary/35 transition-colors"
                      >
                        <div className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center text-primary font-mono text-sm font-bold border border-primary/25">
                          0{i + 1}
                        </div>
                        <div>
                          <h5 className="font-semibold text-slate-100 mb-1">{item.title}</h5>
                          <p className="text-slate-400 text-sm leading-relaxed">{item.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-background/75 p-6 md:p-8 rounded-2xl border border-white/10">
                  <h4 className="text-lg md:text-xl font-semibold mb-6 flex items-center gap-2 text-secondary">
                    <CheckCircle2 size={20} /> Critical Findings
                  </h4>
                  <ul className="space-y-4">
                    {THESIS_DATA.keyFindings.map((finding, i) => (
                      <li key={i} className="flex gap-3 text-slate-300 text-sm leading-relaxed">
                        <div className="text-secondary mt-1 shrink-0">
                          <BookOpen size={16} />
                        </div>
                        <span>{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </section>

      {/* 7. FEATURED PROJECTS PREVIEW */}
      <section className="max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="flex justify-between items-end mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Featured <span className="text-gradient">Work</span>
            </h2>
            <p className="text-slate-400">A glimpse into my production-ready applications.</p>
          </div>
          <Link
            to="/projects"
            className="hidden md:flex items-center gap-2 text-primary hover:text-indigo-400 font-semibold transition-colors"
          >
            View All Projects <ArrowRight size={18} />
          </Link>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {PROJECTS_DATA.slice(0, 2).map((project, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="glass p-8 rounded-2xl flex flex-col h-full group hover:border-primary/30 transition-colors"
            >
              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-400 mb-6 flex-grow">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.slice(0, 4).map((tech, j) => (
                  <span
                    key={j}
                    className="text-xs font-semibold text-secondary bg-secondary/10 px-3 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline w-full justify-center"
              >
                Live Link
              </a>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-8 text-center md:hidden">
          <Link to="/projects" className="btn btn-primary w-full justify-center">
            View All Projects
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
