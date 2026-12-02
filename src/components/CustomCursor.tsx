import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useMotionValue, useSpring } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [mounted, setMounted] = useState<boolean>(false);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(true);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Buttery, GPU-light spring tracking with snappy response
  const cursorX = useSpring(rawX, { stiffness: 550, damping: 32, mass: 0.15 });
  const cursorY = useSpring(rawY, { stiffness: 550, damping: 32, mass: 0.15 });

  useEffect(() => {
    setMounted(true);

    // Check if the current device is touch or small screen
    const checkTouch = () => {
      const isCoarse = window.matchMedia('(pointer: coarse)').matches;
      const isSmall = window.innerWidth <= 768;
      return isCoarse || isSmall;
    };

    if (checkTouch()) {
      setIsTouchDevice(true);
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    setIsTouchDevice(false);
    document.documentElement.classList.add('has-custom-cursor');

    const checkInteractive = (target: EventTarget | null): boolean => {
      if (!target || !(target instanceof Element)) return false;
      return !!target.closest(
        'a, button, [role="button"], .cursor-pointer, input[type="submit"], input[type="button"], select, label, [data-cursor="pointer"]'
      );
    };

    const handleMouseMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
      // Real-time event delegation: continuously evaluate interactive elements (including dynamic modals & portals)
      setIsHovered(checkInteractive(e.target));
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    const handleMouseOver = (e: MouseEvent) => {
      setIsHovered(checkInteractive(e.target));
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible, rawX, rawY]);

  if (!mounted || isTouchDevice || typeof document === 'undefined') {
    return null;
  }

  // Render directly into document.body to guarantee escaping any parent stacking context or transform
  return createPortal(
    <motion.div
      style={{
        x: cursorX,
        y: cursorY,
        opacity: isVisible ? 1 : 0,
        zIndex: 2147483647,
      }}
      className="fixed top-0 left-0 pointer-events-none z-[999999] will-change-transform"
      aria-hidden="true"
    >
      {/* Soft outer white aura */}
      <div
        className="absolute -top-5 -left-5 w-14 h-14 rounded-full transition-all duration-300 pointer-events-none blur-md"
        style={{
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.55) 0%, transparent 72%)',
          transform: isHovered ? 'scale(1.35)' : 'scale(1)',
          opacity: isHovered ? 1 : 0.75,
        }}
      />

      {/* Inner subtle white core glow -> intensifies on hover */}
      <div
        className="absolute -top-2.5 -left-2.5 w-9 h-9 rounded-full transition-all duration-200 pointer-events-none blur-xs"
        style={{
          background: isHovered
            ? 'radial-gradient(circle, rgba(255, 255, 255, 0.85) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(255, 255, 255, 0.5) 0%, transparent 70%)',
          transform: isHovered ? 'scale(1.25)' : 'scale(1)',
        }}
      />

      {/* Main cursor asset with smooth scale transition */}
      <div
        style={{
          transform: isHovered
            ? 'translate3d(-6px, -2px, 0) scale(1.15)'
            : 'translate3d(-2px, -2px, 0) scale(1)',
        }}
        className="transition-transform duration-150 ease-out origin-top-left"
      >
        <img
          src={isHovered ? '/cursors/cursor-pointer.png' : '/cursors/cursor-default.png'}
          alt=""
          className="w-5 h-5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)] select-none pointer-events-none"
          draggable={false}
        />
      </div>
    </motion.div>,
    document.body
  );
};
