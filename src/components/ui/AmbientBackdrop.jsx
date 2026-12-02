import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Zero-blur GPU-composited cosmic obsidian backdrop using pure radial gradients
 * and a transform-positioned cursor glow for 120fps scrolling.
 */
const AmbientBackdrop = () => {
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);

  const smoothX = useSpring(rawX, { stiffness: 120, damping: 28, mass: 0.4 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (!isFinePointer) return undefined;

    const handlePointerMove = (event) => {
      rawX.set(event.clientX - 240);
      rawY.set(event.clientY - 240);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [rawX, rawY]);

  return (
    <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Subtle architectural coordinate grid */}
      <div
        className="absolute inset-0 bg-grid-pattern opacity-60"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 25%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 25%, black 35%, transparent 100%)',
        }}
      />

      {/* Pure radial-gradient plasma glows (zero CSS filter:blur overhead) */}
      <div
        className="absolute -top-[18%] -left-[10%] w-[780px] h-[780px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(117, 121, 255, 0.16) 0%, rgba(117, 121, 255, 0.04) 42%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-[18%] -right-[12%] w-[700px] h-[700px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(34, 211, 238, 0.10) 0%, rgba(34, 211, 238, 0.025) 45%, transparent 70%)',
        }}
      />
      <div
        className="absolute -bottom-[22%] left-[20%] w-[740px] h-[740px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(244, 114, 182, 0.09) 0%, rgba(244, 114, 182, 0.02) 45%, transparent 70%)',
        }}
      />

      {/* Pure transform-composited cursor glow (never repaints background gradient) */}
      <motion.div
        className="hidden md:block absolute top-0 left-0 w-[480px] h-[480px] rounded-full will-change-transform"
        style={{
          x: smoothX,
          y: smoothY,
          background:
            'radial-gradient(circle, rgba(117, 121, 255, 0.11) 0%, rgba(34, 211, 238, 0.04) 40%, transparent 70%)',
        }}
      />
    </div>
  );
};

export default AmbientBackdrop;
