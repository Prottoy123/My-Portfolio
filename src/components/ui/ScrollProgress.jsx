import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Spring-damped top viewport scroll progress bar.
 */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] origin-left z-[60] bg-gradient-to-r from-primary via-accent to-secondary shadow-[0_0_12px_rgba(34,211,238,0.65)] pointer-events-none"
    />
  );
};

export default ScrollProgress;
