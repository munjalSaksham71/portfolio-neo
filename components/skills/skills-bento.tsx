'use client';

import { motion } from 'motion/react';
import { skills_data } from '@/data/skills';
import { SectionHeading } from '@/components/ui/section-heading';
import { cn } from '@/lib/cn';

export const SkillsBento = () => {
  return (
    <section
      id="skills"
      aria-label="Skills"
      className="relative bg-bg-base py-24 md:py-36"
    >
      <div className="container_x">
        <SectionHeading
          index="06"
          eyebrow="Toolkit"
          title="Things I reach for"
          italic_word="every day."
        />

        <div className="grid grid-cols-1 md:grid-cols-6 gap-3 md:gap-4 auto-rows-fr">
          {skills_data.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: i * 0.06,
                ease: [0.16, 1, 0.3, 1]
              }}
              className={cn(
                'group relative rounded-2xl border border-hairline overflow-hidden',
                'bg-bg-surface hover:border-accent_molten/40 transition-all duration-500',
                'hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(255,94,26,0.35)]',
                cat.span,
                cat.accent && 'bg-gradient-to-br from-bg-elevated to-bg-surface'
              )}
            >
              {cat.accent && (
                <div
                  className="absolute -top-1/3 -right-1/4 w-2/3 h-2/3 opacity-60 blur-3xl pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(60% 60% at 50% 50%, rgba(255,94,26,0.32) 0%, transparent 70%)'
                  }}
                  aria-hidden="true"
                />
              )}

              <div className="relative h-full p-6 md:p-8 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <p className="eyebrow">{cat.label}</p>
                  <span className="font-mono text-[10px] text-text_muted">
                    0{i + 1}
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-end">
                  <ul className="flex flex-wrap gap-x-4 gap-y-2">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className={cn(
                          'font-display tracking-tightest leading-tight transition-colors duration-300',
                          cat.accent
                            ? 'text-3xl md:text-5xl text-text_primary group-hover:text-accent_glow'
                            : 'text-2xl md:text-3xl text-text_secondary group-hover:text-text_primary'
                        )}
                      >
                        {item}
                        <span className="text-accent_molten/40 mx-1.5">·</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
