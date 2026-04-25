'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { Project } from '@/data/projects';

type CaseModalProps = {
  project: Project | null;
  on_close: () => void;
};

export const CaseModal = ({ project, on_close }: CaseModalProps) => {
  useEffect(() => {
    if (!project) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') on_close();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handler);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handler);
    };
  }, [project, on_close]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-modal"
          className="fixed inset-0 z-[300] flex items-stretch justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="absolute inset-0 bg-bg-base/85 backdrop-blur-md"
            onClick={on_close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            role="dialog"
            aria-label={`${project.title} case study`}
            className="relative my-auto mx-4 md:mx-auto w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-bg-surface border border-hairline_strong rounded-2xl"
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              type="button"
              onClick={on_close}
              className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full border border-hairline_strong flex items-center justify-center text-text_primary hover:border-accent_molten hover:text-accent_molten transition-colors"
              aria-label="Close case study"
              data-cursor-label="Close"
            >
              <X size={16} />
            </button>

            <div
              className="relative h-56 md:h-72 overflow-hidden"
              style={{ background: project.cover_gradient }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 50%, rgba(10,10,15,0.85) 100%)'
                }}
              />
              <div className="absolute bottom-6 left-8 md:left-10 right-8 md:right-10 flex items-end justify-between text-text_primary">
                <div>
                  <p className="eyebrow mb-2 text-text_primary/80">
                    {project.role}
                  </p>
                  <h3 className="font-display text-4xl md:text-6xl tracking-tightest leading-[0.95]">
                    {project.title}
                  </h3>
                </div>
                <span className="font-mono text-xs uppercase tracking-eyebrow text-text_primary/70 hidden md:block">
                  {project.cover_label} · {project.year}
                </span>
              </div>
            </div>

            <div className="p-8 md:p-10">
              <p className="text-lg md:text-xl text-text_primary leading-relaxed text_balance max-w-2xl">
                {project.description}
              </p>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="eyebrow mb-4">Highlights</p>
                  <ul className="space-y-3">
                    {project.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-sm text-text_secondary leading-relaxed"
                      >
                        <span className="font-mono text-accent_molten/70 mt-0.5">
                          0{i + 1}
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow mb-4">Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-xs uppercase tracking-eyebrow px-3 py-1.5 rounded-full border border-hairline text-text_secondary"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {project.href.startsWith('http') && (
                <div className="mt-10 pt-8 border-t border-hairline">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-eyebrow text-accent_molten hover:text-accent_glow transition-colors"
                    data-cursor-label="Open"
                  >
                    Visit live <ArrowUpRight size={14} strokeWidth={2.4} />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
