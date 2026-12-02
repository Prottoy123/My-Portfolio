import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Trophy, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA, EXTRACURRICULARS_DATA, HSC_DATA, SSC_DATA } from '../constants';
import SpotlightCard from './ui/SpotlightCard';

const Education = () => {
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
    <section id="education" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Education &amp; <span className="text-gradient">Achievements</span>
        </h2>

        <div ref={timelineRef} className="relative pl-8 md:pl-0">
          {/* Base Vertical Track */}
          <div className="absolute left-[11px] md:left-1/2 md:-translate-x-1/2 top-0 h-full w-[2px] bg-white/10" />
          <motion.div
            style={{ scaleY: smoothScaleY }}
            className="absolute left-[11px] md:left-1/2 md:-translate-x-1/2 top-0 h-full w-[2px] origin-top bg-gradient-to-b from-primary via-accent to-secondary"
          />

          {/* Education Item */}
          <div className="relative mb-16 md:w-1/2 md:pr-12 md:ml-0 md:text-right">
            <div className="absolute -left-7 md:-right-2 md:left-auto top-6 w-4 h-4 rounded-full bg-primary ring-4 ring-background shadow-[0_0_0_6px_rgba(117,121,255,0.22)] z-10" />
            <div className="font-display font-bold text-primary mb-2 flex items-center md:justify-end gap-2">
              <GraduationCap size={18} className="md:order-last text-accent" /> {EDUCATION_DATA.period}
            </div>
            <SpotlightCard className="p-8 text-left md:text-right">
              <h3 className="text-xl font-bold mb-2">{EDUCATION_DATA.degree}</h3>
              <h4 className="text-slate-400 font-medium mb-4">{EDUCATION_DATA.institution}</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">Relevant Coursework:</strong> {EDUCATION_DATA.coursework}
              </p>
            </SpotlightCard>
          </div>

          {/* HSC Item */}
          <div className="relative mb-16 md:w-1/2 md:pl-12 md:ml-auto">
            <div className="absolute -left-7 md:-left-2 top-6 w-4 h-4 rounded-full bg-secondary ring-4 ring-background shadow-[0_0_0_6px_rgba(244,114,182,0.22)] z-10" />
            <div className="font-display font-bold text-secondary mb-2 flex items-center gap-2">
              <GraduationCap size={18} /> {HSC_DATA.period}
            </div>
            <SpotlightCard className="p-8">
              <h3 className="text-xl font-bold mb-2">{HSC_DATA.degree}</h3>
              <h4 className="text-slate-400 font-medium mb-4">{HSC_DATA.institution}</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">Background:</strong> {HSC_DATA.background}
              </p>
            </SpotlightCard>
          </div>

          {/* SSC Item */}
          <div className="relative mb-16 md:w-1/2 md:pr-12 md:ml-0 md:text-right">
            <div className="absolute -left-7 md:-right-2 md:left-auto top-6 w-4 h-4 rounded-full bg-accent ring-4 ring-background shadow-[0_0_0_6px_rgba(34,211,238,0.22)] z-10" />
            <div className="font-display font-bold text-accent mb-2 flex items-center md:justify-end gap-2">
              <GraduationCap size={18} className="md:order-last" /> {SSC_DATA.period}
            </div>
            <SpotlightCard className="p-8 text-left md:text-right">
              <h3 className="text-xl font-bold mb-2">{SSC_DATA.degree}</h3>
              <h4 className="text-slate-400 font-medium mb-4">{SSC_DATA.institution}</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">Background:</strong> {SSC_DATA.background}
              </p>
            </SpotlightCard>
          </div>

          {/* Extracurriculars Item */}
          <div className="relative md:w-1/2 md:pl-12 md:ml-auto">
            <div className="absolute -left-7 md:-left-2 top-6 w-4 h-4 rounded-full bg-primary ring-4 ring-background shadow-[0_0_0_6px_rgba(117,121,255,0.22)] z-10" />
            <div className="font-display font-bold text-primary mb-2">Extracurriculars</div>
            <SpotlightCard className="p-8">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3 md:justify-start">
                <Trophy size={24} className="text-accent" />
                Competitive Programming &amp; Tech
              </h3>
              <ul className="space-y-4 text-sm text-slate-400">
                {EXTRACURRICULARS_DATA.map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="text-accent mt-1">•</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
