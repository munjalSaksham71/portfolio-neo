'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const STORAGE_KEY = 'sm_loader_seen';

export const IntroLoader = () => {
  const [show, set_show] = useState(false);
  const [mounted, set_mounted] = useState(false);

  useEffect(() => {
    set_mounted(true);
    const seen = sessionStorage.getItem(STORAGE_KEY);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduced) {
      set_show(false);
      document.body.style.overflow = '';
      return;
    }
    set_show(true);
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      set_show(false);
      sessionStorage.setItem(STORAGE_KEY, '1');
      document.body.style.overflow = '';
    }, 1800);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-bg-base"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 1.1, ease: [0.85, 0, 0.15, 1] }}
        >
          <div className="text-center">
            <motion.p
              className="eyebrow mb-6"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Portfolio · 2026
            </motion.p>
            <div className="overflow-hidden">
              <motion.h1
                className="font-display italic text-display-md text-text_primary leading-none"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-110%' }}
                transition={{
                  duration: 1.0,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.15
                }}
              >
                Saksham<span className="text-accent_molten not-italic">/</span>Munjal
              </motion.h1>
            </div>
            <motion.div
              className="mt-8 mx-auto h-px bg-text_secondary/40 overflow-hidden"
              initial={{ width: 0 }}
              animate={{ width: '180px' }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                className="h-full bg-accent_molten"
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
