'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '@/components/ui/section-heading';

const bio_text =
  'I build production interfaces for data-heavy products. Three plus years of React, TypeScript, and an obsession with the millisecond-level details — render budgets, perceived latency, hover physics. I gravitate toward complex domains: commerce engines, configurable forms, datagrids that breathe at ten thousand rows. The work I am proudest of is invisible: the 25% perf lift, the order flow that does not break, the system that future-me thanks past-me for.';

const principles = [
  {
    id: 'performance',
    title: 'Performance',
    body: 'Render budgets, lazy boundaries, and memoization as a first-class citizen.'
  },
  {
    id: 'craft',
    title: 'Craft',
    body: 'Hover states, focus rings, and the negative space between elements.'
  },
  {
    id: 'systems',
    title: 'Systems',
    body: 'Configurable primitives that compose. JSON-rule engines over hardcoded paths.'
  },
  {
    id: 'ship',
    title: 'Ship',
    body: 'Quietly in production beats loudly in Figma. Iterate on what real users touch.'
  }
];

export const AboutSection = () => {
  const pin_ref = useRef<HTMLDivElement>(null);
  const text_ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const text_el = text_ref.current;
    const pin_el = pin_ref.current;
    if (!text_el || !pin_el) return;

    const words = bio_text.split(' ');
    text_el.innerHTML = words
      .map(
        (word) =>
          `<span class="about_word inline-block opacity-15 transition-opacity">${word}&nbsp;</span>`
      )
      .join('');

    const word_els = text_el.querySelectorAll<HTMLSpanElement>('.about_word');

    const ctx = gsap.context(() => {
      gsap.to(word_els, {
        opacity: 1,
        color: '#F2EFE9',
        ease: 'none',
        stagger: 0.04,
        scrollTrigger: {
          trigger: pin_el,
          start: 'top top',
          end: '+=140%',
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1
        }
      });
    }, pin_el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      aria-label="About"
      className="relative py-24 md:py-36 bg-bg-base"
    >
      <div className="container_x">
        <SectionHeading
          index="02"
          eyebrow="About"
          title="A frontend engineer who treats"
          italic_word="performance as design."
        />
      </div>

      <div ref={pin_ref} className="relative">
        <div className="container_x relative min-h-[80vh] py-10 flex items-center">
          <div
            className="pointer-events-none absolute -top-6 right-8 h-40 w-40 rounded-full blur-3xl opacity-70"
            style={{
              background:
                'radial-gradient(60% 60% at 50% 50%, rgba(255,94,26,0.38) 0%, transparent 100%)'
            }}
            aria-hidden="true"
          />
          <div className="w-full">
            <div className="max-w-4xl">
              <p className="eyebrow mb-6">[ Bio · scroll to read ]</p>
              <p
                ref={text_ref}
                className="font-display text-2xl md:text-4xl leading-[1.25] text_balance text-text_secondary"
              >
                {bio_text}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container_x mt-24 md:mt-36">
        <p className="eyebrow mb-10">Operating principles</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-hairline">
          {principles.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="group relative bg-bg-base p-8 md:p-10 hover:bg-bg-surface transition-colors duration-500"
            >
              <div className="flex items-baseline gap-3 mb-6">
                <span className="font-mono text-xs text-text_muted">
                  0{i + 1}
                </span>
                <span className="block w-8 h-px bg-text_muted group-hover:bg-accent_molten group-hover:w-16 transition-all duration-500" />
              </div>
              <h3 className="font-display text-3xl md:text-4xl mb-4 text-text_primary group-hover:italic transition-all duration-500">
                {p.title}
              </h3>
              <p className="text-sm text-text_secondary leading-relaxed">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
