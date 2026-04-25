'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects_data, type Project } from '@/data/projects';
import { ProjectCard } from './project-card';
import { CaseModal } from './case-modal';
import { SectionHeading } from '@/components/ui/section-heading';

export const WorkHorizontal = () => {
  const wrap_ref = useRef<HTMLDivElement>(null);
  const track_ref = useRef<HTMLDivElement>(null);
  const [open_project, set_open_project] = useState<Project | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 768) return;

    gsap.registerPlugin(ScrollTrigger);

    const wrap = wrap_ref.current;
    const track = track_ref.current;
    if (!wrap || !track) return;

    const ctx = gsap.context(() => {
      const compute = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const scroller = gsap.to(track, {
        x: () => -compute(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => `+=${compute()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      return () => {
        scroller.scrollTrigger?.kill();
        scroller.kill();
      };
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      aria-label="Selected work"
      className="relative bg-bg-base"
    >
      <div className="container_x pt-24 md:pt-36 pb-12 md:pb-20">
        <SectionHeading
          index="05"
          eyebrow="Selected work"
          title="A few things I am"
          italic_word="proud of."
        />
      </div>

      <div
        ref={wrap_ref}
        className="relative md:h-screen md:overflow-hidden overflow-x-auto no_scrollbar"
      >
        <div
          ref={track_ref}
          className="md:absolute md:inset-y-0 md:left-0 flex md:items-center items-stretch gap-6 md:gap-10 pl-6 md:pl-24 pr-6 md:pr-0 py-10 md:py-0 will-change-transform w-max"
        >
          {projects_data.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              on_open={(proj) => set_open_project(proj)}
            />
          ))}
          <div className="shrink-0 w-[60vw] md:w-[34vw] h-[68vh] max-h-[640px] flex flex-col items-start justify-end p-8 md:p-10 border border-dashed border-hairline_strong rounded-2xl">
            <p className="eyebrow mb-4">More on the way</p>
            <p className="font-display text-3xl md:text-5xl italic text-text_secondary leading-tight">
              Always shipping. <br />
              <a
                href="#contact"
                className="text-accent_molten hover:text-accent_glow transition-colors"
                data-cursor-label="Reach out"
              >
                Say hi →
              </a>
            </p>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 text-xs eyebrow text-text_muted hidden md:flex">
          <span className="block w-12 h-px bg-text_muted" />
          <span>Scroll horizontally</span>
          <span className="block w-12 h-px bg-text_muted" />
        </div>

        <div className="md:hidden absolute bottom-6 left-1/2 -translate-x-1/2 text-xs eyebrow text-text_muted">
          Swipe →
        </div>
      </div>

      <CaseModal project={open_project} on_close={() => set_open_project(null)} />
    </section>
  );
};
