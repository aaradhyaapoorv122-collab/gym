import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<'default' | 'interactive' | 'stage3d'>('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { damping: 28, stiffness: 320 });
  const ringY = useSpring(cursorY, { damping: 28, stiffness: 320 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('canvas, [data-cursor="3d"]')) {
        setVariant('stage3d');
      } else if (target.closest('a, button, input, select, textarea, [role="button"]')) {
        setVariant('interactive');
      } else {
        setVariant('default');
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  const size = variant === 'stage3d' ? 48 : variant === 'interactive' ? 38 : 24;

  return (
    <>
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          width: size,
          height: size,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          borderColor: variant === 'default' ? 'rgba(191, 197, 204, 0.45)' : 'rgba(255, 106, 34, 0.9)',
          scale: variant === 'interactive' ? 1.12 : 1,
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border backdrop-invert-0"
        aria-hidden="true"
      >
        {variant === 'stage3d' && (
          <span className="font-mono text-[8px] font-semibold tracking-widest text-[#FF6A22]">
            3D
          </span>
        )}
      </motion.div>
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="pointer-events-none fixed left-0 top-0 z-[90] h-1.5 w-1.5 rounded-full bg-[#FF6A22]"
        aria-hidden="true"
      />
    </>
  );
}
