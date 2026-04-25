'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experience_data } from '@/data/experience';
import { SectionHeading } from '@/components/ui/section-heading';
import { cn } from '@/lib/cn';

export const ExperienceTimeline = () => {
  const wrap_ref = useRef<HTMLDivElement>(null);
  const aurora_ref = useRef<HTMLDivElement>(null);
  const [active_idx, set_active_idx] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const wrap = wrap_ref.current;
    if (!wrap) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrap,
        start: 'top top',
        end: `+=${experience_data.length * 100}%`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.4,
        onUpdate: (self) => {
          const progress = self.progress;
          const idx = Math.min(
            experience_data.length - 1,
            Math.floor(progress * experience_data.length)
          );
          set_active_idx(idx);

          if (aurora_ref.current) {
            aurora_ref.current.style.transform = `translate3d(${
              progress * 60
            }px, ${-progress * 80}px, 0) rotate(${progress * 18}deg)`;
          }
        }
      });
    }, wrap);

    return () => ctx.revert();
  }, []);

  const active = experience_data[active_idx];

  return (
    <section
      id="experience"
      aria-label="Work experience"
      className="relative bg-bg-base"
    >
      <div className="container_x pt-24 md:pt-36 pb-12">
        <SectionHeading
          index="04"
          eyebrow="Where I've shipped"
          title="A short, honest"
          italic_word="résumé."
        />
      </div>

      <div ref={wrap_ref} className="relative h-screen overflow-hidden">
        <div
          ref={aurora_ref}
          className="absolute -inset-1/4 -z-10 opacity-50 will-change-transform"
          style={{
            background:
              'radial-gradient(40% 50% at 70% 40%, rgba(255,94,26,0.18) 0%, transparent 65%), radial-gradient(35% 45% at 25% 75%, rgba(255,181,122,0.10) 0%, transparent 70%)'
          }}
          aria-hidden="true"
        />

        <div className="container_x h-full grid grid-cols-12 gap-6 md:gap-12 items-center">
          <div className="col-span-12 md:col-span-3 hidden md:block">
            <div className="relative pl-6">
              <span className="absolute left-0 top-2 bottom-2 w-px bg-hairline" />
              <span
                className="absolute left-0 top-2 w-px bg-accent_molten transition-all duration-700 ease-out"
                style={{
                  height: `${((active_idx + 1) / experience_data.length) * 100}%`
                }}
              />
              <ul className="space-y-10">
                {experience_data.map((entry, i) => {
                  const is_active = i === active_idx;
                  return (
                    <li key={entry.id} className="relative">
                      <span
                        className={cn(
                          'absolute -left-6 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 transition-all duration-500',
                          is_active
                            ? 'bg-accent_molten border-accent_molten scale-125'
                            : 'bg-bg-base border-text_muted'
                        )}
                      />
                      <p
                        className={cn(
                          'eyebrow transition-colors duration-500',
                          is_active ? 'text-text_primary' : 'text-text_muted'
                        )}
                      >
                        {entry.start_year} — {entry.end_year}
                      </p>
                      <p
                        className={cn(
                          'font-display text-2xl mt-1 transition-all duration-500',
                          is_active
                            ? 'text-accent_molten italic'
                            : 'text-text_secondary'
                        )}
                      >
                        {entry.company}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="col-span-12 md:col-span-9">
            <div className="relative min-h-[60vh]">
              <AnimatePresence mode="wait">
                {active && (
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-3xl"
                  >
                    <div className="flex items-center gap-4 mb-6 md:mb-10">
                      <span className="font-mono text-xs text-text_muted uppercase tracking-eyebrow">
                        {String(active_idx + 1).padStart(2, '0')} / {String(experience_data.length).padStart(2, '0')}
                      </span>
                      <span className="block w-12 h-px bg-accent_molten" />
                      <span className="font-mono text-xs text-text_secondary uppercase tracking-eyebrow">
                        {active.period}
                      </span>
                    </div>

                    <h3 className="font-display text-display-sm md:text-display-md tracking-tightest leading-[0.92] text-text_primary">
                      {active.company}
                    </h3>
                    <p className="mt-4 text-lg md:text-2xl text-text_secondary italic_serif">
                      {active.role} · {active.location}
                    </p>

                    <p className="mt-8 text-base md:text-lg text-text_primary leading-relaxed text_balance max-w-2xl">
                      {active.summary}
                    </p>

                    <ul className="mt-10 space-y-4">
                      {active.highlights.slice(0, 3).map((h, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.5,
                            delay: 0.2 + i * 0.08
                          }}
                          className="flex gap-4 text-sm md:text-base text-text_secondary leading-relaxed"
                        >
                          <span className="font-mono text-accent_molten/70 mt-0.5">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>{h}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="mt-10 flex flex-wrap gap-2">
                      {active.stack.map((s) => (
                        <span
                          key={s}
                          className="font-mono text-xs uppercase tracking-eyebrow px-3 py-1.5 border border-hairline text-text_secondary rounded-full"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 text-xs eyebrow text-text_muted md:hidden">
          <span>Scroll to advance</span>
        </div>
      </div>
    </section>
  );
};
