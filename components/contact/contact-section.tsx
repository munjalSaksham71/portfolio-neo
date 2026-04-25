'use client';

import { motion } from 'motion/react';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { MagneticButton } from '@/components/ui/magnetic-button';
import { LocalClock } from './local-clock';
import { use_magnetic } from '@/lib/use-magnetic';

const socials = [
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:sakshammunjal8@gmail.com',
    handle: 'sakshammunjal8@gmail.com',
    icon: Mail
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/sakshammunjal',
    handle: 'in/sakshammunjal',
    icon: Linkedin
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/munjalSaksham71',
    handle: 'munjalSaksham71',
    icon: Github
  }
];

const SocialRow = ({
  href,
  label,
  handle,
  Icon
}: {
  href: string;
  label: string;
  handle: string;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
}) => {
  const ref = use_magnetic<HTMLAnchorElement>(0.18, 180);
  const target = href.startsWith('http') ? '_blank' : undefined;
  return (
    <a
      ref={ref}
      href={href}
      target={target}
      rel={target ? 'noopener noreferrer' : undefined}
      className="group flex items-center justify-between py-6 md:py-8 border-b border-hairline hover:border-accent_molten transition-colors duration-500 will-change-transform"
      data-cursor-label="Open"
    >
      <div className="flex items-center gap-5 md:gap-8">
        <span className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-hairline_strong flex items-center justify-center text-text_secondary group-hover:text-accent_molten group-hover:border-accent_molten transition-colors duration-500">
          <Icon size={16} strokeWidth={1.6} />
        </span>
        <div>
          <p className="eyebrow text-text_muted mb-1">{label}</p>
          <p className="font-display text-2xl md:text-4xl text-text_primary group-hover:italic group-hover:text-accent_glow transition-all duration-500 tracking-tightest">
            {handle}
          </p>
        </div>
      </div>
      <ArrowUpRight
        size={28}
        strokeWidth={1.4}
        className="text-text_secondary group-hover:text-accent_molten group-hover:rotate-45 transition-all duration-500"
      />
    </a>
  );
};

export const ContactSection = () => {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative bg-bg-base pt-24 md:pt-36 pb-12 md:pb-16 overflow-hidden"
    >
      <div
        className="absolute inset-x-0 bottom-0 h-2/3 -z-10 opacity-60"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 100%, rgba(255,94,26,0.18) 0%, transparent 70%)'
        }}
        aria-hidden="true"
      />

      <div className="container_x">
        <div className="grid grid-cols-12 gap-4 mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-3">
            <span className="font-mono text-text_muted text-xs tracking-eyebrow">
              [07]
            </span>
            <p className="eyebrow mt-3">Contact</p>
          </div>
          <div className="col-span-12 md:col-span-9">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-display tracking-tightest leading-[0.88] text_balance"
            >
              <span className="block text-display-md md:text-display-lg text-text_primary">
                Let's build
              </span>
              <span className="block text-display-md md:text-display-lg italic text_gradient_molten">
                something good.
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-8 max-w-xl text-base md:text-lg text-text_secondary leading-relaxed"
            >
              Open to senior frontend roles and selective freelance. Reply within 24 hours, on most days.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                as="a"
                href="mailto:sakshammunjal8@gmail.com"
                variant="filled"
                size="lg"
                cursor_label="Email"
              >
                Get in touch
                <ArrowUpRight size={16} strokeWidth={2.2} />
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
        </div>

        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-3 hidden md:block">
            <p className="eyebrow text-text_muted">Channels</p>
          </div>
          <div className="col-span-12 md:col-span-9">
            <div className="border-t border-hairline">
              {socials.map((s) => (
                <SocialRow
                  key={s.id}
                  href={s.href}
                  label={s.label}
                  handle={s.handle}
                  Icon={s.icon}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 md:mt-28 pt-8 border-t border-hairline flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="eyebrow text-text_muted">Bengaluru, IN</p>
            <p className="mt-2 font-mono text-sm">
              <LocalClock />
            </p>
          </div>
          <div className="text-text_secondary text-sm font-mono">
            Designed & built by{' '}
            <span className="italic_serif text-text_primary text-lg align-baseline">
              Saksham
            </span>{' '}
            · MMXXVI
          </div>
          <div className="text-text_muted font-mono text-xs">
            Built with Next.js · Motion · GSAP · OGL
          </div>
        </div>
      </div>
    </section>
  );
};
