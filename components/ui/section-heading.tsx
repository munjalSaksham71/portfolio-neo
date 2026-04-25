'use client';

import { motion } from 'motion/react';
import { cn } from '@/lib/cn';

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  italic_word?: string;
  className?: string;
};

export const SectionHeading = ({
  index,
  eyebrow,
  title,
  italic_word,
  className
}: SectionHeadingProps) => {
  return (
    <div className={cn('grid grid-cols-12 gap-4 mb-16 md:mb-24', className)}>
      <div className="col-span-12 md:col-span-3 flex md:flex-col items-start gap-3 md:gap-4">
        <span className="font-mono text-text_muted text-xs tracking-eyebrow">
          [{index}]
        </span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="col-span-12 md:col-span-9">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-display-sm md:text-display-md tracking-tightest leading-[0.92] text-text_primary text_balance"
        >
          {title}
          {italic_word && (
            <span className="italic text-accent_glow"> {italic_word}</span>
          )}
        </motion.h2>
      </div>
    </div>
  );
};
