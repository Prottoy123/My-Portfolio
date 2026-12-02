import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import Projects from '../components/Projects';

const ProjectsPage = () => {
  return (
    <div className="pb-24">
      <div className="pt-12 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/12 border border-primary/25 text-primary text-xs font-mono uppercase tracking-wider mb-5"
        >
          <Code2 size={14} className="text-accent" /> Architecture &amp; Systems
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-4xl md:text-6xl font-bold mb-5"
        >
          Comprehensive <span className="text-gradient-flow">Case Studies</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto"
        >
          Deep dives into my production-ready applications, highlighting complex state management, API efficiency, and architectural problem-solving.
        </motion.p>
      </div>

      <Projects />
    </div>
  );
};

export default ProjectsPage;
