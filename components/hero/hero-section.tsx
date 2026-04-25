'use client';

import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { MagneticButton } from '@/components/ui/magnetic-button';
import { SplitText } from '@/components/ui/split-text';
import { LocalClock } from '@/components/contact/local-clock';

const ShaderCanvas = dynamic(
  () => import('./shader-canvas').then((m) => m.ShaderCanvas),
  {
    ssr: false,
    loading: () => (
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(80% 70% at 50% 40%, rgba(255,94,26,0.22) 0%, transparent 60%), radial-gradient(60% 50% at 30% 80%, rgba(255,181,122,0.16) 0%, transparent 65%), #0A0A0F'
        }}
        aria-hidden="true"
      />
    )
  }
);

export const HeroSection = () => {
  return (
    <section
      aria-label="Introduction"
      className="relative min-h-screen w-full overflow-hidden flex flex-col"
    >
      <ShaderCanvas />

      <div className="container_x flex-1 flex flex-col justify-between pt-28 pb-12 md:pt-32 md:pb-16">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between text-xs eyebrow"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex items-center justify-center w-2.5 h-2.5">
              <span className="absolute inset-0 rounded-full bg-accent_molten animate-pulse_dot" />
              <span className="relative w-1.5 h-1.5 rounded-full bg-accent_molten" />
            </span>
            <span>Open to opportunities</span>
            <span className="text-text_muted hidden sm:inline">·</span>
            <span className="hidden sm:inline">Bengaluru, IN</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <span>v.2026.04</span>
            <LocalClock />
          </div>
        </motion.div>

        <div className="flex-1 flex flex-col justify-center py-14 md:py-20">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.7, ease: [0.16, 1, 0.3, 1] }}
            className="eyebrow mb-6 md:mb-8"
          >
            Frontend engineer · 3+ yrs · React · TypeScript
          </motion.p>

          <h1 className="font-display text-display-lg md:text-display-xl tracking-tightest leading-[0.86] text-text_primary">
            <SplitText
              text="Saksham"
              as="span"
              className="block"
              delay={1.85}
              stagger={0.06}
            />
            <span className="block italic">
              <SplitText
                text="/ Munjal."
                as="span"
                delay={2.05}
                stagger={0.06}
                className="text_gradient_molten"
              />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 2.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 md:mt-10 max-w-xl text-base md:text-xl text-text_secondary leading-relaxed text_balance"
          >
            Crafting interfaces that move people,{' '}
            <span className="italic_serif text-text_primary">performantly.</span>{' '}
            Currently shipping data-heavy commerce surfaces at WizCommerce.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 2.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 md:mt-14 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              as="a"
              href="#work"
              variant="filled"
              size="lg"
              cursor_label="Scroll"
            >
              View work
              <ArrowDown size={16} strokeWidth={2.2} />
            </MagneticButton>
            <MagneticButton
              as="a"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="lg"
              cursor_label="Open"
            >
              Resume
              <ArrowUpRight size={16} strokeWidth={2.2} />
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.8 }}
          className="flex items-end justify-between gap-8 text-xs eyebrow"
        >
          <div className="max-w-[18rem] hidden md:block">
            <p className="text-text_muted leading-relaxed">
              [01]&nbsp;&nbsp;A portfolio · scroll for selected work, experience, and a way to reach out.
            </p>
          </div>
          <motion.div
            className="flex flex-col items-center gap-3 text-text_secondary"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span>Scroll</span>
            <span className="block w-px h-10 bg-gradient-to-b from-text_secondary to-transparent" />
          </motion.div>
          <div className="hidden md:block text-right text-text_muted">
            <p>Move cursor to disturb the field.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
