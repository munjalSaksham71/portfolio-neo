'use client';

import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/projects';
import { cn } from '@/lib/cn';

type ProjectCardProps = {
  project: Project;
  on_open: (project: Project) => void;
};

export const ProjectCard = ({ project, on_open }: ProjectCardProps) => {
  const card_ref = useRef<HTMLDivElement>(null);

  const handle_move = (e: React.MouseEvent) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const card = card_ref.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    card.style.transform = `perspective(1400px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateZ(0)`;
    const cover = card.querySelector<HTMLDivElement>('.project_cover_inner');
    if (cover) {
      cover.style.transform = `translate3d(${x * 18}px, ${y * 18}px, 0) scale(1.06)`;
    }
  };

  const handle_leave = () => {
    const card = card_ref.current;
    if (!card) return;
    card.style.transform = '';
    const cover = card.querySelector<HTMLDivElement>('.project_cover_inner');
    if (cover) cover.style.transform = '';
  };

  return (
    <article
      ref={card_ref}
      onMouseMove={handle_move}
      onMouseLeave={handle_leave}
      onClick={() => on_open(project)}
      className={cn(
        'project_card relative shrink-0 w-[80vw] sm:w-[60vw] md:w-[44vw] lg:w-[38vw]',
        'h-[68vh] max-h-[640px] rounded-2xl overflow-hidden',
        'bg-bg-surface border border-hairline',
        'transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform',
        'hover:border-accent_molten/40 cursor-pointer'
      )}
      style={{ transformStyle: 'preserve-3d' }}
      data-cursor-label="View case"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="project_cover_inner absolute inset-0 transition-transform duration-500 ease-out"
          style={{ background: project.cover_gradient }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,10,15,0.0) 30%, rgba(10,10,15,0.85) 100%)'
          }}
        />
        <div className="absolute inset-0 mix-blend-overlay opacity-30">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")"
            }}
          />
        </div>
      </div>

      <div className="relative h-full flex flex-col justify-between p-8 md:p-10">
        <div className="flex items-start justify-between">
          <span className="font-mono text-xs uppercase tracking-eyebrow text-text_primary/80 px-3 py-1.5 rounded-full bg-bg-base/40 backdrop-blur-md border border-hairline_strong">
            {project.cover_label}
          </span>
          <span className="font-mono text-xs text-text_primary/60">
            {project.index}
          </span>
        </div>

        <div>
          <p className="eyebrow text-text_primary/70 mb-4">
            {project.role} · {project.year}
          </p>
          <h3 className="font-display text-display-xs md:text-display-sm tracking-tightest leading-[0.95] text-text_primary mb-4">
            {project.title}
          </h3>
          <p className="text-base md:text-lg text-text_primary/85 leading-relaxed max-w-md text_balance">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="font-mono text-[10px] uppercase tracking-eyebrow px-2.5 py-1 rounded-full border border-hairline_strong text-text_primary/80 bg-bg-base/30 backdrop-blur-sm"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm font-mono uppercase tracking-eyebrow text-accent_molten">
            Read case <ArrowUpRight size={14} strokeWidth={2.4} />
          </div>
        </div>
      </div>
    </article>
  );
};
