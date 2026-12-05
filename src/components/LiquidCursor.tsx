import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

type CursorMode = 'rest' | 'expand' | 'view';

// 7-node metaball chain: Node 0 (18px lead) -> Nodes 1-6 (15, 12, 10, 8, 6, 4px trail)
const NODE_SIZES = [18, 15, 12, 10, 8, 6, 4];
const TRAIL_LERPS = [0.32, 0.304, 0.288, 0.272, 0.256, 0.24];

export const LiquidCursor: React.FC = () => {
  const { motionEnabled } = useThemeMotion();
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<CursorMode>('rest');
  const [isCrimson, setIsCrimson] = useState(false);
  const [visible, setVisible] = useState(false);

  const outerRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Array<SVGCircleElement | null>>([]);
  const viewTextPosRef = useRef<HTMLDivElement | null>(null);

  const modeRef = useRef<CursorMode>('rest');
  const crimsonRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('liquid-cursor-active', motionEnabled && visible);
    return () => root.classList.remove('liquid-cursor-active');
  }, [motionEnabled, visible]);

  useEffect(() => {
    if (!motionEnabled) {
      setVisible(false);
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let initialized = false;
    let leadScale = 1;
    let cursorVisible = false;
    let needsHitTest = false;
    let lastPaint = 0;
    let lastTarget: EventTarget | null = null;

    const nodes = NODE_SIZES.map(() => ({ x: -100, y: -100 }));
    let rafId = 0;

    const updateModeFromTarget = (el: EventTarget | null) => {
      if (lastTarget === el) return;
      lastTarget = el;
      if (!(el instanceof Element)) {
        if (modeRef.current !== 'rest') {
          modeRef.current = 'rest';
          setMode('rest');
        }
        if (crimsonRef.current) {
          crimsonRef.current = false;
          if (outerRef.current) outerRef.current.style.mixBlendMode = 'difference';
          setIsCrimson(false);
        }
        return;
      }

      // Switch off difference -> normal (#FAFAFA) when hovering crimson elements
      const nextCrimson = Boolean(
        el.closest('[data-cursor="crimson"], .index-row:hover, .index-row')
      );
      if (crimsonRef.current !== nextCrimson) {
        crimsonRef.current = nextCrimson;
        if (outerRef.current) {
          outerRef.current.style.mixBlendMode = nextCrimson ? 'normal' : 'difference';
        }
        setIsCrimson(nextCrimson);
      }

      if (el.closest('[data-cursor="view"]')) {
        if (modeRef.current !== 'view') {
          modeRef.current = 'view';
          setMode('view');
        }
      } else if (
        el.closest('a, button, [role="button"], [data-cursor="expand"], .index-row')
      ) {
        if (modeRef.current !== 'expand') {
          modeRef.current = 'expand';
          setMode('expand');
        }
      } else if (modeRef.current !== 'rest') {
        modeRef.current = 'rest';
        setMode('rest');
      }
    };

    const schedule = () => {
      if (!rafId && !document.hidden) rafId = requestAnimationFrame(tick);
    };
    const show = (next: boolean) => {
      if (cursorVisible === next) return;
      cursorVisible = next;
      setVisible(next);
    };
    const syncPosition = (x: number, y: number, el: EventTarget | null) => {
      targetX = x;
      targetY = y;
      if (!initialized) {
        for (let i = 0; i < nodes.length; i++) {
          nodes[i].x = targetX;
          nodes[i].y = targetY;
        }
        initialized = true;
      }
      show(true);
      updateModeFromTarget(el);
      schedule();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        initialized = false;
        show(false);
        return;
      }
      syncPosition(e.clientX, e.clientY, e.target);
    };

    const handlePointerOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!initialized) {
        handlePointerMove(e);
        return;
      }
      updateModeFromTarget(e.target);
      schedule();
    };

    // Keep hover state & crimson blend accurate when user scrolls without moving mouse
    const handleScroll = () => {
      if (!initialized) return;
      needsHitTest = true;
      schedule();
    };

    // Only hide when pointer genuinely leaves browser viewport bounds (prevents ViewTransition / scroll flicker)
    const handleDocumentMouseLeave = (e: MouseEvent) => {
      if (
        e.clientX <= 0 ||
        e.clientY <= 0 ||
        e.clientX >= window.innerWidth ||
        e.clientY >= window.innerHeight
      ) {
        initialized = false;
        show(false);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleDocumentMouseLeave, {
      passive: true,
    });

    const tick = (now: number) => {
      rafId = 0;
      if (!document.hidden && initialized) {
        if (needsHitTest) {
          needsHitTest = false;
          updateModeFromTarget(document.elementFromPoint(targetX, targetY));
        }
        const step = lastPaint ? Math.min(2, (now - lastPaint) / (1000 / 60)) : 1;
        lastPaint = now;
        const blend = (amount: number) => 1 - (1 - amount) ** step;
        const activeMode = modeRef.current;

        // Node 0 (lead): tightly lerps (0.38) toward mouse coordinates
        nodes[0].x += (targetX - nodes[0].x) * blend(0.38);
        nodes[0].y += (targetY - nodes[0].y) * blend(0.38);

        // Node 0 scale target: 18px rest -> 54px expand (3.0x) -> 68px view (3.778x)
        const targetLeadScale =
          activeMode === 'view' ? 68 / 18 : activeMode === 'expand' ? 54 / 18 : 1;
        leadScale += (targetLeadScale - leadScale) * blend(0.2);

        const leadEl = nodeRefs.current[0];
        if (leadEl) {
          leadEl.style.transform = `translate3d(${nodes[0].x}px, ${nodes[0].y}px, 0) scale(${leadScale.toFixed(
            4
          )})`;
        }

        if (activeMode === 'view' && viewTextPosRef.current) {
          viewTextPosRef.current.style.transform = `translate3d(${nodes[0].x}px, ${nodes[0].y}px, 0) translate(-50%, -50%)`;
        }

        // Nodes 1-6 (trail): cascade lerp 0.32 -> 0.24 in rest; tuck smoothly into Node 0 when expanded
        for (let i = 1; i < nodes.length; i++) {
          const leader = activeMode === 'rest' ? nodes[i - 1] : nodes[0];
          const lerp = blend(activeMode === 'rest' ? TRAIL_LERPS[i - 1] : 0.55);
          nodes[i].x += (leader.x - nodes[i].x) * lerp;
          nodes[i].y += (leader.y - nodes[i].y) * lerp;

          const trailEl = nodeRefs.current[i];
          if (trailEl) {
            const trailScale = activeMode === 'rest' ? 1 : 0.35;
            trailEl.style.transform = `translate3d(${nodes[i].x}px, ${nodes[i].y}px, 0) scale(${trailScale})`;
          }
        }
        const settling = Math.abs(leadScale - targetLeadScale) > .002 ||
          nodes.some(node => Math.abs(node.x - targetX) > .1 || Math.abs(node.y - targetY) > .1);
        if (settling) schedule();
        else lastPaint = 0;
      }
    };

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('pointerover', handlePointerOver);
      document.documentElement.removeEventListener('mouseleave', handleDocumentMouseLeave);
    };
  }, [motionEnabled]);

  if (!mounted || typeof document === 'undefined' || !motionEnabled) {
    return null;
  }

  const fillColor = isCrimson ? '#FAFAFA' : '#FFFFFF';

  return createPortal(
    <div
      ref={outerRef}
      aria-hidden="true"
      className="liquid-cursor-el fixed inset-0 pointer-events-none z-[99999] select-none"
      style={{
        mixBlendMode: isCrimson ? 'normal' : 'difference',
        opacity: visible ? 1 : 0,
      }}
    >
      {/* Full-Viewport Native SVG Surface (Prevents Chromium Scroll & ViewTransition Filter Drop) */}
      <svg
        className="liquid-cursor-el fixed inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <filter
            id="liquid-goo"
            filterUnits="userSpaceOnUse"
            x="-60"
            y="-60"
            width="120%"
            height="120%"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="5.5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -10"
              result="goo"
            />
          </filter>
        </defs>

        <g filter={mode === 'view' ? undefined : 'url(#liquid-goo)'}>
          {NODE_SIZES.map((size, idx) => (
            <circle
              key={idx}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              cx={0}
              cy={0}
              r={size / 2}
              fill={fillColor}
              style={{
                transformOrigin: '0 0',
                transform: 'translate3d(-100px, -100px, 0)',
              }}
            />
          ))}
        </g>
      </svg>

      {/* Crisp Unfiltered VIEW Text Layer Centered on Node 0 */}
      <div
        ref={viewTextPosRef}
        className="liquid-cursor-el fixed top-0 left-0 pointer-events-none flex items-center justify-center"
        style={{
          width: '68px',
          height: '68px',
          opacity: mode === 'view' ? 1 : 0,
          transition: 'opacity 140ms ease',
          transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)',
        }}
      >
        <span className="font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-[#000000] leading-none">
          VIEW
        </span>
      </div>
    </div>,
    document.body
  );
};
