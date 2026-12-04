import React, { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

type CurtainSurface = 'charcoal' | 'crimson';

interface PortalContextValue {
  triggerPortal: (label: string, onSwap: () => void, categoryLabel?: string, surface?: CurtainSurface) => void;
  isTransitioning: boolean;
}

const PortalContext = createContext<PortalContextValue | null>(null);

type PortalPhase = 'idle' | 'rising' | 'hold' | 'exiting';

const CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { motionEnabled } = useThemeMotion();
  const [phase, setPhase] = useState<PortalPhase>('idle');
  const [label, setLabel] = useState<string>('');
  const [surface, setSurface] = useState<CurtainSurface>('charcoal');
  const [mounted, setMounted] = useState(false);

  const isTransitioningRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    setMounted(true);
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const triggerPortal = useCallback(
    (nextLabel: string, onSwap: () => void, _categoryLabel?: string, nextSurface: CurtainSurface = 'charcoal') => {
      if (isTransitioningRef.current) return;

      if (!motionEnabled) {
        onSwap();
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      isTransitioningRef.current = true;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      setLabel(nextLabel);
      setSurface(nextSurface);
      setPhase('rising');

      // Stage 1 -> Stage 2 (320ms): Curtain at full coverage; swap DOM + reset scroll cleanly
      const t1 = window.setTimeout(() => {
        onSwap();
        const lenis = (
          window as unknown as {
            __lenis?: { scrollTo: (t: number, o?: { immediate?: boolean }) => void };
          }
        ).__lenis;
        if (lenis) {
          lenis.scrollTo(0, { immediate: true });
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        setPhase('hold');
      }, 320);

      // Stage 2 -> Stage 3 (560ms): Fade title & reveal new view with curved exit
      const t2 = window.setTimeout(() => {
        setPhase('exiting');
      }, 560);

      // End (~880ms total): Clean teardown + restore scroll
      const t3 = window.setTimeout(() => {
        setPhase('idle');
        setLabel('');
        document.body.style.overflow = prevOverflow;
        isTransitioningRef.current = false;
        timersRef.current = [];
      }, 880);

      timersRef.current = [t1, t2, t3];
    },
    [motionEnabled]
  );

  const isActive = phase !== 'idle';

  return (
    <PortalContext.Provider value={{ triggerPortal, isTransitioning: isActive }}>
      {children}
      {mounted &&
        typeof document !== 'undefined' &&
        isActive &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden select-none"
            aria-hidden="true"
          >
            {/* Stage 1-3: GPU-only Matte-Charcoal Curtain with Curved Editorial Arch */}
            <motion.div
              initial={{
                y: '100%',
                borderTopLeftRadius: '50% 12vh',
                borderTopRightRadius: '50% 12vh',
                borderBottomLeftRadius: '0px',
                borderBottomRightRadius: '0px',
              }}
              animate={
                phase === 'rising'
                  ? {
                      y: '0%',
                      borderTopLeftRadius: '0px',
                      borderTopRightRadius: '0px',
                      borderBottomLeftRadius: '0px',
                      borderBottomRightRadius: '0px',
                    }
                  : phase === 'hold'
                  ? {
                      y: '0%',
                      borderTopLeftRadius: '0px',
                      borderTopRightRadius: '0px',
                      borderBottomLeftRadius: '0px',
                      borderBottomRightRadius: '0px',
                    }
                  : {
                      y: '-105%',
                      borderTopLeftRadius: '0px',
                      borderTopRightRadius: '0px',
                      borderBottomLeftRadius: '50% 12vh',
                      borderBottomRightRadius: '50% 12vh',
                    }
              }
              transition={{
                duration: 0.32,
                ease: CURTAIN_EASE,
              }}
              className="portal-arch film-grain fixed inset-0 flex items-center justify-center will-change-transform"
              style={{ backgroundColor: surface === 'crimson' ? 'var(--accent-crimson)' : '#0D0D0E' }}
            >
              {/* Stage 2: Clean Centered Title */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={
                  phase === 'hold'
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: phase === 'exiting' ? -8 : 12 }
                }
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 px-6 text-center max-w-4xl"
              >
                <div className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-[#FAFAFA] tracking-[-0.035em] leading-[0.98]">
                  {label}
                </div>
              </motion.div>
            </motion.div>
          </div>,
          document.body
        )}
    </PortalContext.Provider>
  );
};

export const usePortal = (): PortalContextValue => {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error('usePortal must be used within a PortalProvider');
  }
  return ctx;
};
