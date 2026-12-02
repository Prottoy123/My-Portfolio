import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { SKILLS_DATA } from '../constants';
import { getSkillIcon } from '../utils/skillIcons';
import SpotlightCard from '../components/ui/SpotlightCard';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const SkillsPage = () => {
  const [selectedLayer, setSelectedLayer] = useState('All Layers');
  const layerNames = ['All Layers', ...SKILLS_DATA.map((item) => item.category)];

  const visibleCategories =
    selectedLayer === 'All Layers'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((item) => item.category === selectedLayer);

  return (
    <div className="py-14 md:py-20 pb-28">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/12 border border-primary/25 text-primary text-xs font-mono uppercase tracking-wider mb-5">
            <Cpu size={14} className="text-accent" /> Tech Stack Matrix
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-5">
            Technical <span className="text-gradient">Arsenal</span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            A categorized breakdown of my tech stack, heavily focused on backend scalability, API design, and modern frontend architecture.
          </p>
        </motion.div>

        {/* Interactive Layer Filter */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl glass-subtle border border-white/10">
            {layerNames.map((layer) => {
              const isActive = selectedLayer === layer;
              return (
                <button
                  key={layer}
                  type="button"
                  onClick={() => setSelectedLayer(layer)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-layer-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/30 via-accent/20 to-secondary/20 border border-white/15"
                    />
                  )}
                  <span className="relative z-10">{layer}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-7">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.category}
                  layout
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className={
                    selectedLayer === 'All Layers'
                      ? 'w-full sm:w-[calc(50%-0.9rem)] lg:w-[calc(33.333%-1.2rem)]'
                      : 'w-full max-w-2xl'
                  }
                >
                  <SpotlightCard className="p-6 md:p-8 rounded-3xl h-full">
                    <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-white/8">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/15 flex items-center justify-center text-accent border border-white/10 shrink-0 group-hover:scale-105 transition-transform duration-200">
                          <Icon size={23} />
                        </div>
                        <h3 className="text-xl font-bold">{category.category}</h3>
                      </div>
                      <span className="font-mono text-xs text-slate-500">
                        {category.skills.length} tools
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
                      {category.skills.map((skill, i) => {
                        const skillName = typeof skill === 'object' ? skill.name : skill;
                        const isFamiliar =
                          typeof skill === 'object' ? skill.isFamiliar : false;

                        return (
                          <div
                            key={i}
                            className="flex items-center gap-2.5 bg-background/70 px-3.5 py-2.5 rounded-xl border border-white/8 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface-elevated transition-[transform,border-color,background-color] duration-150 group/pill"
                          >
                            <span className="transition-transform duration-150 group-hover/pill:scale-110 group-hover/pill:rotate-6">
                              {getSkillIcon(skillName)}
                            </span>
                            <span className="font-medium text-slate-200 text-sm flex flex-wrap items-center gap-1.5">
                              {skillName}
                              {isFamiliar && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30 uppercase tracking-wider font-medium">
                                  Familiar
                                </span>
                              )}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SkillsPage;
