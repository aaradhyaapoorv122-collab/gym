import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function VaultPreloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('iv_preloader_seen');
  });

  useEffect(() => {
    if (!visible) return;
    sessionStorage.setItem('iv_preloader_seen', '1');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setVisible(false), prefersReduced ? 100 : 550);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090B10]"
          aria-hidden="true"
        >
          <div className="relative flex h-20 w-20 items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-[#BFC5CC]/20 border-t-[#FF6A22]"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-2.5 rounded-full border border-[#FF6A22]/35 border-b-[#BFC5CC]/70"
            />
            <span className="font-display-vault text-lg font-bold tracking-[0.22em] text-white">
              IV
            </span>
          </div>
          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.35em] text-[#BFC5CC]/70">
            IRONVAULT FITNESS • AMRAVATI
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
