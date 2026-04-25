'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, animate } from 'motion/react';

type Stat = {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  context: string;
  decimals?: number;
};

const stats: Stat[] = [
  {
    id: 'perf',
    value: 25,
    suffix: '%',
    label: 'Performance lift',
    context: 'across 15+ frequently-used screens via code splitting + memoization'
  },
  {
    id: 'order',
    value: 40,
    suffix: '%',
    label: 'Order time reduced',
    context: 'multi-cart system, complex pricing and promo interactions'
  },
  {
    id: 'records',
    value: 10,
    suffix: 'K+',
    label: 'Records handled',
    context: 'AG Grid datagrid with server-side sort, filter, pagination'
  },
  {
    id: 'years',
    value: 3,
    suffix: '+',
    label: 'Years shipped',
    context: 'building production React with TypeScript at scale'
  }
];

const Counter = ({ stat, in_view }: { stat: Stat; in_view: boolean }) => {
  const mv = useMotionValue(0);
  const [display, set_display] = useState('0');

  useEffect(() => {
    if (!in_view) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      set_display(String(stat.value));
      return;
    }
    const controls = animate(mv, stat.value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        const formatted = stat.decimals
          ? v.toFixed(stat.decimals)
          : Math.round(v).toString();
        set_display(formatted);
      }
    });
    return () => controls.stop();
  }, [in_view, mv, stat.value, stat.decimals]);

  return (
    <span className="font-display italic">
      {stat.prefix}
      {display}
      {stat.suffix}
    </span>
  );
};

export const ImpactStats = () => {
  const ref = useRef<HTMLDivElement>(null);
  const in_view = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section
      aria-label="Impact"
      className="relative py-24 md:py-36 bg-bg-base overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-10 opacity-50"
        style={{
          background:
            'radial-gradient(40% 60% at 80% 30%, rgba(255,94,26,0.08) 0%, transparent 70%), radial-gradient(40% 60% at 20% 70%, rgba(110,231,255,0.05) 0%, transparent 70%)'
        }}
        aria-hidden="true"
      />

      <div className="container_x">
        <div className="grid grid-cols-12 gap-4 mb-16 md:mb-20">
          <div className="col-span-12 md:col-span-3">
            <span className="font-mono text-text_muted text-xs tracking-eyebrow">
              [03]
            </span>
            <p className="eyebrow mt-3">Impact in numbers</p>
          </div>
          <div className="col-span-12 md:col-span-9 max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8 }}
              className="text-lg md:text-2xl text-text_secondary leading-relaxed text_balance"
            >
              Numbers from production. The kind of work that does not show up in
              a screenshot but shows up in <span className="italic_serif text-text_primary">retention</span>.
            </motion.p>
          </div>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-hairline">
          {stats.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-bg-base p-8 md:p-10 hover:bg-bg-surface transition-colors duration-500"
            >
              <div className="flex items-baseline justify-between mb-8">
                <span className="font-mono text-xs text-text_muted">
                  0{i + 1} / 04
                </span>
                <span className="block w-2 h-2 rounded-full bg-accent_molten/40 group-hover:bg-accent_molten transition-colors duration-500" />
              </div>
              <div className="text-display-md md:text-display-lg leading-none tracking-tightest text-text_primary">
                <Counter stat={s} in_view={in_view} />
              </div>
              <div className="mt-8 pt-6 border-t border-hairline">
                <p className="font-mono text-xs text-text_primary uppercase tracking-eyebrow mb-3">
                  {s.label}
                </p>
                <p className="text-sm text-text_secondary leading-relaxed">
                  {s.context}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
