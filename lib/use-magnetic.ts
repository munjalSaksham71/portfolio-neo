'use client';

import { useEffect, useRef } from 'react';

export const use_magnetic = <T extends HTMLElement>(strength = 0.35, radius = 120) => {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let raf_id = 0;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const tick = () => {
      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;
      el.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      raf_id = requestAnimationFrame(tick);
    };

    const on_move = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < radius) {
        target.x = dx * strength;
        target.y = dy * strength;
      } else {
        target.x = 0;
        target.y = 0;
      }
    };

    const on_leave = () => {
      target.x = 0;
      target.y = 0;
    };

    raf_id = requestAnimationFrame(tick);
    window.addEventListener('mousemove', on_move, { passive: true });
    el.addEventListener('mouseleave', on_leave);

    return () => {
      cancelAnimationFrame(raf_id);
      window.removeEventListener('mousemove', on_move);
      el.removeEventListener('mouseleave', on_leave);
    };
  }, [strength, radius]);

  return ref;
};
