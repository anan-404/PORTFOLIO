import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'motion/react';

interface KineticScrollTextProps {
  children: React.ReactNode;
  align?: 'left' | 'center' | 'right';
  className?: string;
  as?: 'h1' | 'h2' | 'div' | 'p';
}

/**
 * KineticScrollText
 * Continuous GPU-accelerated scroll-linked scale & opacity choreography
 * Uses Framer Motion spring physics (stiffness: 160, damping: 26, mass: 0.6)
 * Respects prefers-reduced-motion and guards against layout thrashing.
 */
export const KineticScrollText: React.FC<KineticScrollTextProps> = ({
  children,
  align = 'left',
  className = '',
  as: Component = 'div',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll offset tracking: start 90% (entering) to end 10% (exiting)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 90%', 'end 10%'],
  });

  // Short, snappy GPU-light spring physics
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.6,
  });

  // 1. Entering viewport (0 -> 0.45): scale 0.90 -> 1.0, y: 16px -> 0px
  // 2. Center focus zone (0.45 -> 0.55): scale 1.0, y: 0px
  // 3. Exiting viewport (0.55 -> 1.0): scale 1.0 -> 0.92, y: 0px -> -16px
  const scale = useTransform(
    smoothProgress,
    [0, 0.45, 0.55, 1],
    [0.90, 1, 1, 0.92]
  );

  const opacity = useTransform(
    smoothProgress,
    [0, 0.35, 0.65, 1],
    [0.35, 1, 1, 0.4]
  );

  const y = useTransform(
    smoothProgress,
    [0, 0.45, 0.55, 1],
    [16, 0, 0, -16]
  );

  const transformOrigin =
    align === 'left' ? 'left center' : align === 'right' ? 'right center' : 'center center';

  if (shouldReduceMotion) {
    const FallbackTag = Component;
    return <FallbackTag className={className}>{children}</FallbackTag>;
  }

  const MotionComponent = motion[Component as 'h1' | 'h2' | 'div' | 'p'];

  return (
    <div ref={containerRef} className="will-change-transform">
      <MotionComponent
        style={{
          scale,
          opacity,
          y,
          transformOrigin,
        }}
        className={`will-change-transform ${className}`}
      >
        {children}
      </MotionComponent>
    </div>
  );
};
