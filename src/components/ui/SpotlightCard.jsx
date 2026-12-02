import { useRef } from 'react';
import { motion, useMotionValue } from 'framer-motion';

const ACCENT_BORDER_CLASSES = {
  cyan: 'hover:border-accent/40 hover:shadow-[0_18px_38px_-16px_rgba(34,211,238,0.22)]',
  indigo: 'hover:border-primary/45 hover:shadow-[0_18px_38px_-16px_rgba(117,121,255,0.24)]',
  pink: 'hover:border-secondary/40 hover:shadow-[0_18px_38px_-16px_rgba(244,114,182,0.22)]',
  amber: 'hover:border-amber-400/45 hover:shadow-[0_18px_38px_-16px_rgba(245,158,11,0.24)]',
};

/**
 * High-FPS interactive glass surface using GPU transform-only radial spotlight
 * and pure CSS hover transitions (zero per-frame gradient/mask repaints).
 */
const SpotlightCard = ({
  children,
  className = '',
  spotlightColor = 'rgba(117, 121, 255, 0.14)',
  accent = 'cyan',
  hoverLift = true,
  variants,
}) => {
  const cardRef = useRef(null);
  const spotX = useMotionValue(-340);
  const spotY = useMotionValue(-340);

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    spotX.set(event.clientX - rect.left - 170);
    spotY.set(event.clientY - rect.top - 170);
  };

  const handlePointerLeave = () => {
    spotX.set(-340);
    spotY.set(-340);
  };

  const borderHover = ACCENT_BORDER_CLASSES[accent] ?? ACCENT_BORDER_CLASSES.cyan;
  const liftClass = hoverLift ? `hover:-translate-y-1 ${borderHover}` : borderHover;

  const cardNode = (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`glass group relative overflow-hidden transition-[transform,border-color,box-shadow] duration-200 ease-out ${liftClass} ${className}`}
    >
      {/* Fixed-size radial sprite translated purely on GPU compositor */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-[340px] h-[340px] rounded-full opacity-0 transition-opacity duration-250 group-hover:opacity-100 will-change-transform"
        style={{
          x: spotX,
          y: spotY,
          background: `radial-gradient(circle, ${spotlightColor} 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );

  if (variants) {
    return (
      <motion.div variants={variants} className="h-full">
        {cardNode}
      </motion.div>
    );
  }

  return cardNode;
};

export default SpotlightCard;
