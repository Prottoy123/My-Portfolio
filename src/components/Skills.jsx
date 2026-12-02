import { motion } from 'framer-motion';
import { SKILLS_DATA } from '../constants';
import SpotlightCard from './ui/SpotlightCard';

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Technical <span className="text-gradient">Arsenal</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-6">
          {SKILLS_DATA.map((skillGroup, index) => {
            const Icon = skillGroup.icon;
            return (
              <div
                key={index}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(20%-1rem)]"
              >
                <SpotlightCard className="p-5 h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/15 border border-white/10 flex items-center justify-center text-accent mb-4 shrink-0">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{skillGroup.category}</h3>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {skillGroup.skills.map((skill, i) => {
                      const skillName = typeof skill === 'object' ? skill.name : skill;
                      const isFamiliar = typeof skill === 'object' ? skill.isFamiliar : false;

                      return (
                        <motion.span
                          key={i}
                          whileHover={{ y: -2 }}
                          className="px-2.5 py-1 bg-white/[0.04] border border-white/10 hover:border-accent/40 rounded-full text-xs text-slate-300 flex items-center gap-1.5 transition-colors"
                        >
                          {skillName}
                          {isFamiliar && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30 uppercase tracking-wider font-medium">
                              Familiar
                            </span>
                          )}
                        </motion.span>
                      );
                    })}
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
