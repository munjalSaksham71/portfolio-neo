import type { Variants } from 'motion/react';

export const ease_out_expo = [0.16, 1, 0.3, 1] as const;
export const ease_in_out_quart = [0.76, 0, 0.24, 1] as const;
export const ease_emphasized = [0.85, 0, 0.15, 1] as const;

export const fade_up: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: ease_out_expo }
  }
};

export const fade_in: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: ease_out_expo }
  }
};

export const stagger_children: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

export const reveal_up: Variants = {
  hidden: { y: '110%' },
  visible: {
    y: '0%',
    transition: { duration: 1, ease: ease_emphasized }
  }
};
