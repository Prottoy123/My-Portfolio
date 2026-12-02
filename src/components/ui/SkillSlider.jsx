import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Pause, Play } from 'lucide-react';
import { SKILLS_DATA } from '../../constants';
import { getSkillIcon } from '../../utils/skillIcons';

const SkillPill = ({ item, isHighlighted, isDimmed, onSelect }) => (
  <button
    type="button"
    onClick={() => onSelect(item)}
    className={`shrink-0 flex items-center gap-3 px-4 py-3 rounded-2xl border transition-[transform,opacity,border-color,background-color] duration-200 hover:-translate-y-0.5 cursor-pointer group/skill ${
      isHighlighted
        ? 'bg-surface-elevated border-accent/45 shadow-[0_8px_24px_-12px_rgba(34,211,238,0.35)] opacity-100'
        : isDimmed
          ? 'bg-surface/40 border-white/5 opacity-30 hover:opacity-80'
          : 'bg-surface-elevated/80 border-white/10 hover:border-accent/45 hover:bg-surface-elevated opacity-100'
    }`}
  >
    <span className="w-8 h-8 rounded-xl bg-background/80 border border-white/10 flex items-center justify-center transition-transform duration-200 group-hover/skill:scale-110 group-hover/skill:rotate-6">
      {getSkillIcon(item.name)}
    </span>
    <div className="text-left">
      <div className="text-sm font-semibold text-slate-100 whitespace-nowrap leading-tight">
        {item.name}
      </div>
      <div className="font-mono text-[10px] text-slate-400 whitespace-nowrap">
        {item.category}
      </div>
    </div>
  </button>
);

/**
 * Ultra-smooth, pure CSS compositor dual-lane Skill Slider with interactive
 * category spotlighting, hover-to-pause lanes, and direct link to /skills.
 */
const SkillSlider = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isPaused, setIsPaused] = useState(false);

  const allSkills = useMemo(
    () =>
      SKILLS_DATA.flatMap((group) =>
        group.skills.map((skill) => ({
          name: typeof skill === 'object' ? skill.name : skill,
          category: group.category,
        }))
      ),
    []
  );

  // Split skills cleanly across two counter-moving lanes
  const midpoint = Math.ceil(allSkills.length / 2);
  const topLane = useMemo(() => allSkills.slice(0, midpoint), [allSkills, midpoint]);
  const bottomLane = useMemo(() => allSkills.slice(midpoint), [allSkills, midpoint]);

  const categories = useMemo(
    () => ['All', ...SKILLS_DATA.map((group) => group.category)],
    []
  );

  const handleSelectSkill = (item) => {
    setActiveCategory((prev) => (prev === item.category ? 'All' : item.category));
  };

  return (
    <section className="max-w-7xl mx-auto px-6 w-full">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/12 border border-primary/25 text-primary text-xs font-mono uppercase tracking-wider mb-3">
            <Cpu size={13} className="text-accent" /> Continuous Tech Stream
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="text-slate-400 max-w-xl">
            Hover to pause any lane or select a layer below to spotlight those technologies.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume skill slider' : 'Pause skill slider'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-subtle text-xs font-mono text-slate-300 hover:text-accent hover:border-accent/40 transition-colors cursor-pointer"
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
            <span>{isPaused ? 'Paused' : 'Live'}</span>
          </button>

          <Link
            to="/skills"
            className="inline-flex items-center gap-2 text-accent hover:text-cyan-200 font-semibold transition-colors group"
          >
            Explore All Skills
            <ArrowRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      {/* Interactive Glass Slider Container */}
      <div className="glass rounded-3xl p-5 sm:p-7 border border-white/10 space-y-6">
        {/* Category Spotlight Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-background/70 border border-white/8">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="home-skill-filter"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/25 via-accent/20 to-secondary/15 border border-white/15"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-slate-500 hidden sm:inline">
            {allSkills.length} technologies
          </span>
        </div>

        {/* Dual-Lane Smooth GPU Marquee Tracks */}
        <div
          className="space-y-4 overflow-hidden py-1"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          }}
        >
          {/* Lane 1: Gliding Left */}
          <div className="group/lane overflow-hidden">
            <div
              className={`flex gap-3.5 w-max animate-marquee-left group-hover/lane:[animation-play-state:paused] ${
                isPaused ? '[animation-play-state:paused]' : ''
              }`}
            >
              {[...topLane, ...topLane].map((item, idx) => {
                const isFiltered = activeCategory !== 'All';
                const isMatch = item.category === activeCategory;
                return (
                  <SkillPill
                    key={`top-${item.name}-${idx}`}
                    item={item}
                    isHighlighted={isFiltered && isMatch}
                    isDimmed={isFiltered && !isMatch}
                    onSelect={handleSelectSkill}
                  />
                );
              })}
            </div>
          </div>

          {/* Lane 2: Gliding Right */}
          <div className="group/lane overflow-hidden">
            <div
              className={`flex gap-3.5 w-max animate-marquee-right group-hover/lane:[animation-play-state:paused] ${
                isPaused ? '[animation-play-state:paused]' : ''
              }`}
            >
              {[...bottomLane, ...bottomLane].map((item, idx) => {
                const isFiltered = activeCategory !== 'All';
                const isMatch = item.category === activeCategory;
                return (
                  <SkillPill
                    key={`bot-${item.name}-${idx}`}
                    item={item}
                    isHighlighted={isFiltered && isMatch}
                    isDimmed={isFiltered && !isMatch}
                    onSelect={handleSelectSkill}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillSlider;
