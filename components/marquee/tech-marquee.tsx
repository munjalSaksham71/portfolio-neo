'use client';

import { useState } from 'react';
import { tech_marquee_items } from '@/data/skills';
import { cn } from '@/lib/cn';

const Row = ({ paused }: { paused: boolean }) => (
  <div
    className={cn(
      'flex shrink-0 items-center gap-12 md:gap-20 pr-12 md:pr-20',
      'animate-marquee will-change-transform',
      paused && '[animation-play-state:paused]'
    )}
  >
    {tech_marquee_items.map((item, i) => (
      <span
        key={`${item}-${i}`}
        className="font-display text-4xl md:text-6xl tracking-tightest text-text_secondary hover:text-text_primary hover:italic transition-all duration-300"
      >
        {item}
        <span className="text-accent_molten/60 ml-12 md:ml-20">★</span>
      </span>
    ))}
  </div>
);

export const TechMarquee = () => {
  const [paused, set_paused] = useState(false);

  return (
    <section
      aria-label="Technologies"
      className="relative py-20 md:py-28 overflow-hidden hairline_top hairline_bottom border-y border-hairline"
      onMouseEnter={() => set_paused(true)}
      onMouseLeave={() => set_paused(false)}
    >
      <div
        className="absolute inset-y-0 left-0 w-32 md:w-48 z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to right, var(--bg-base) 0%, transparent 100%)'
        }}
      />
      <div
        className="absolute inset-y-0 right-0 w-32 md:w-48 z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to left, var(--bg-base) 0%, transparent 100%)'
        }}
      />
      <div className="flex w-max">
        <Row paused={paused} />
        <Row paused={paused} />
      </div>
    </section>
  );
};
