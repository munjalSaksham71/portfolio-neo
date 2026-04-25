'use client';

import { motion, type Variants } from 'motion/react';
import { useMemo } from 'react';
import { cn } from '@/lib/cn';

type SplitTextProps = {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  trigger?: 'mount' | 'in_view';
};

const default_variants = (duration: number): Variants => ({
  hidden: { y: '110%' },
  visible: {
    y: '0%',
    transition: { duration, ease: [0.16, 1, 0.3, 1] }
  }
});

export const SplitText = ({
  text,
  as: Tag = 'span',
  className,
  delay = 0,
  duration = 0.95,
  stagger = 0.04,
  trigger = 'mount'
}: SplitTextProps) => {
  const words = useMemo(() => text.split(' '), [text]);
  const variants = useMemo(() => default_variants(duration), [duration]);

  const animate_props =
    trigger === 'in_view'
      ? { whileInView: 'visible', viewport: { once: true, amount: 0.5 } }
      : { animate: 'visible' };

  return (
    <Tag className={cn('inline-block', className)}>
      <motion.span
        initial="hidden"
        {...animate_props}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
        className="inline-block"
      >
        {words.map((word, w_idx) => (
          <span
            key={`${word}-${w_idx}`}
            className="inline-block overflow-hidden align-bottom whitespace-nowrap"
          >
            <motion.span
              variants={variants}
              className="inline-block"
              style={{ paddingBottom: '0.12em' }}
            >
              {word}
              {w_idx < words.length - 1 && '\u00A0'}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
};
