import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Trophy, GraduationCap, BookOpen, Compass } from 'lucide-react';
import {
  EDUCATION_DATA,
  EXTRACURRICULARS_DATA,
  THESIS_DATA,
  HSC_DATA,
  SSC_DATA,
} from '../constants';
import SpotlightCard from '../components/ui/SpotlightCard';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const EducationPage = () => {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 70%'],
  });
  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div className="py-14 md:py-20 pb-28">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/12 border border-primary/25 text-primary text-xs font-mono uppercase tracking-wider mb-5">
            <Compass size={14} className="text-accent" /> Academic Milestones
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-5">
            Academic <span className="text-gradient-flow">Foundation</span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            My formal education and research background that laid the groundwork for robust software engineering.
          </p>
        </motion.div>

        <div ref={timelineRef} className="relative pl-8 md:pl-0">
          {/* Base Vertical Track */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] md:left-1/2 md:-translate-x-1/2 top-0 h-full w-[2px] bg-white/10"
          />

          {/* Scroll-Drawn Glowing Energy Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothScaleY }}
            className="absolute left-[11px] md:left-1/2 md:-translate-x-1/2 top-0 h-full w-[2px] origin-top bg-gradient-to-b from-primary via-accent to-secondary shadow-[0_0_14px_rgba(34,211,238,0.65)]"
          />

          {/* Education Item */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeUp}
            className="relative mb-16 md:w-1/2 md:pr-12 md:ml-0 md:text-right"
          >
            <div className="absolute -left-7 md:-right-2 md:left-auto top-6 w-4 h-4 rounded-full bg-primary ring-4 ring-background shadow-[0_0_0_6px_rgba(117,121,255,0.22)] z-10" />
            <div className="font-display font-bold text-primary mb-2.5 flex items-center md:justify-end gap-2">
              <GraduationCap size={18} className="md:order-last text-accent" /> {EDUCATION_DATA.period}
            </div>
            <SpotlightCard className="p-7 md:p-8 text-left md:text-right">
              <h3 className="text-xl font-bold mb-2">{EDUCATION_DATA.degree}</h3>
              <h4 className="text-slate-400 font-medium mb-5">{EDUCATION_DATA.institution}</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">Relevant Coursework:</strong> <br />
                {EDUCATION_DATA.coursework}
              </p>
            </SpotlightCard>
          </motion.div>

          {/* Thesis Item */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeUp}
            className="relative mb-16 md:w-1/2 md:pl-12 md:ml-auto"
          >
            <div className="absolute -left-7 md:-left-2 top-6 w-4 h-4 rounded-full bg-secondary ring-4 ring-background shadow-[0_0_0_6px_rgba(244,114,182,0.22)] z-10" />
            <div className="font-display font-bold text-secondary mb-2.5 flex items-center gap-2">
              <BookOpen size={18} /> {THESIS_DATA.status}
            </div>
            <SpotlightCard
              spotlightColor="rgba(244, 114, 182, 0.14)"
              accent="pink"
              className="p-7 md:p-8"
            >
              <h3 className="text-xl font-bold mb-3">Thesis: {THESIS_DATA.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{THESIS_DATA.description}</p>
            </SpotlightCard>
          </motion.div>

          {/* HSC Item */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeUp}
            className="relative mb-16 md:w-1/2 md:pr-12 md:ml-0 md:text-right"
          >
            <div className="absolute -left-7 md:-right-2 md:left-auto top-6 w-4 h-4 rounded-full bg-accent ring-4 ring-background shadow-[0_0_0_6px_rgba(34,211,238,0.22)] z-10" />
            <div className="font-display font-bold text-accent mb-2.5 flex items-center md:justify-end gap-2">
              <GraduationCap size={18} className="md:order-last" /> {HSC_DATA.period}
            </div>
            <SpotlightCard
              spotlightColor="rgba(34, 211, 238, 0.14)"
              accent="cyan"
              className="p-7 md:p-8 text-left md:text-right"
            >
              <h3 className="text-xl font-bold mb-2">{HSC_DATA.degree}</h3>
              <h4 className="text-slate-400 font-medium mb-4">{HSC_DATA.institution}</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">Background:</strong> {HSC_DATA.background}
              </p>
            </SpotlightCard>
          </motion.div>

          {/* SSC Item */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeUp}
            className="relative mb-16 md:w-1/2 md:pl-12 md:ml-auto"
          >
            <div className="absolute -left-7 md:-left-2 top-6 w-4 h-4 rounded-full bg-secondary ring-4 ring-background shadow-[0_0_0_6px_rgba(244,114,182,0.22)] z-10" />
            <div className="font-display font-bold text-secondary mb-2.5 flex items-center gap-2">
              <GraduationCap size={18} /> {SSC_DATA.period}
            </div>
            <SpotlightCard
              spotlightColor="rgba(244, 114, 182, 0.14)"
              accent="pink"
              className="p-7 md:p-8"
            >
              <h3 className="text-xl font-bold mb-2">{SSC_DATA.degree}</h3>
              <h4 className="text-slate-400 font-medium mb-4">{SSC_DATA.institution}</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">Background:</strong> {SSC_DATA.background}
              </p>
            </SpotlightCard>
          </motion.div>

          {/* Extracurriculars Item */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeUp}
            className="relative md:w-1/2 md:pr-12 md:ml-0 md:text-right"
          >
            <div className="absolute -left-7 md:-right-2 md:left-auto top-6 w-4 h-4 rounded-full bg-primary ring-4 ring-background shadow-[0_0_0_6px_rgba(117,121,255,0.22)] z-10" />
            <div className="font-display font-bold text-primary mb-2.5 flex items-center md:justify-end gap-2">
              <Trophy size={18} className="md:order-last text-accent" /> Extracurriculars
            </div>
            <SpotlightCard className="p-7 md:p-8 text-left">
              <h3 className="text-xl font-bold mb-5 flex items-center gap-3">
                <Trophy size={20} className="text-accent shrink-0" />
                Competitive Programming &amp; Tech
              </h3>
              <ul className="space-y-4 text-sm text-slate-400">
                {EXTRACURRICULARS_DATA.map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="text-accent mt-0.5">•</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default EducationPage;
