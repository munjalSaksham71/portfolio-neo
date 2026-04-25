'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { cn } from '@/lib/cn';

const nav_items = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' }
];

export const StickyNav = () => {
  const [visible, set_visible] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress_x = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.4
  });

  useEffect(() => {
    const on_scroll = () => {
      set_visible(window.scrollY > window.innerHeight * 0.65);
    };
    on_scroll();
    window.addEventListener('scroll', on_scroll, { passive: true });
    return () => window.removeEventListener('scroll', on_scroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          key="nav"
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            'fixed top-0 inset-x-0 z-[200]',
            'backdrop-blur-xl bg-bg-base/65',
            'border-b border-hairline'
          )}
          style={{ background: 'rgba(10, 10, 15, 0.65)' }}
        >
          <div className="container_x flex items-center justify-between py-4">
            <a
              href="#top"
              className="font-display italic text-xl tracking-tightest"
              data-cursor-label="Top"
            >
              S<span className="text-accent_molten">/</span>M
            </a>

            <nav className="hidden md:flex items-center gap-8">
              {nav_items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="eyebrow hover:text-text_primary transition-colors duration-300"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-hairline_strong hover:border-accent_molten hover:text-accent_molten transition-colors duration-300"
              data-cursor-label="Open"
            >
              Resume <span aria-hidden>↗</span>
            </a>
          </div>

          <motion.div
            className="absolute bottom-0 left-0 h-px bg-accent_molten origin-left"
            style={{ scaleX: progress_x, width: '100%' }}
          />
        </motion.header>
      )}
    </AnimatePresence>
  );
};
