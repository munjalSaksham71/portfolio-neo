'use client';

import { useEffect, useRef, useState } from 'react';

export const CustomCursor = () => {
  const dot_ref = useRef<HTMLDivElement>(null);
  const ring_ref = useRef<HTMLDivElement>(null);
  const [label, set_label] = useState<string | null>(null);
  const [is_pointer_supported, set_pointer_supported] = useState(false);

  useEffect(() => {
    const has_fine_pointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    set_pointer_supported(has_fine_pointer);
    if (!has_fine_pointer) return;

    const dot = dot_ref.current;
    const ring = ring_ref.current;
    if (!dot || !ring) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring_pos = { x: target.x, y: target.y };
    let raf_id = 0;

    const on_move = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
    };

    const tick = () => {
      ring_pos.x += (target.x - ring_pos.x) * 0.18;
      ring_pos.y += (target.y - ring_pos.y) * 0.18;
      ring.style.transform = `translate3d(${ring_pos.x}px, ${ring_pos.y}px, 0) translate(-50%, -50%)`;
      raf_id = requestAnimationFrame(tick);
    };
    raf_id = requestAnimationFrame(tick);

    const handle_over = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const interactive = el.closest('a, button, [data-cursor], input, textarea, [role="button"]');
      if (interactive) {
        ring.classList.add('cursor_ring__hover');
        const cursor_label = interactive.getAttribute('data-cursor-label');
        set_label(cursor_label);
      } else {
        ring.classList.remove('cursor_ring__hover');
        set_label(null);
      }
    };

    const handle_down = () => ring.classList.add('cursor_ring__down');
    const handle_up = () => ring.classList.remove('cursor_ring__down');
    const handle_leave = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };
    const handle_enter = () => {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    };

    window.addEventListener('mousemove', on_move, { passive: true });
    window.addEventListener('mouseover', handle_over);
    window.addEventListener('mousedown', handle_down);
    window.addEventListener('mouseup', handle_up);
    document.addEventListener('mouseleave', handle_leave);
    document.addEventListener('mouseenter', handle_enter);

    return () => {
      cancelAnimationFrame(raf_id);
      window.removeEventListener('mousemove', on_move);
      window.removeEventListener('mouseover', handle_over);
      window.removeEventListener('mousedown', handle_down);
      window.removeEventListener('mouseup', handle_up);
      document.removeEventListener('mouseleave', handle_leave);
      document.removeEventListener('mouseenter', handle_enter);
    };
  }, []);

  if (!is_pointer_supported) return null;

  return (
    <>
      <style jsx global>{`
        .cursor_dot {
          position: fixed;
          top: 0;
          left: 0;
          width: 6px;
          height: 6px;
          background: #f2efe9;
          border-radius: 50%;
          pointer-events: none;
          z-index: 10000;
          mix-blend-mode: difference;
          will-change: transform;
          transition: opacity 0.2s ease;
        }
        .cursor_ring {
          position: fixed;
          top: 0;
          left: 0;
          width: 36px;
          height: 36px;
          border: 1px solid rgba(242, 239, 233, 0.4);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          mix-blend-mode: difference;
          will-change: transform;
          transition:
            width 0.32s cubic-bezier(0.16, 1, 0.3, 1),
            height 0.32s cubic-bezier(0.16, 1, 0.3, 1),
            border-color 0.32s ease,
            opacity 0.2s ease,
            background 0.32s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cursor_ring__hover {
          width: 72px;
          height: 72px;
          border-color: rgba(255, 94, 26, 0.95);
          background: rgba(255, 94, 26, 0.12);
        }
        .cursor_ring__down {
          transform-origin: center;
        }
        .cursor_label {
          font-family: var(--font-mono), monospace;
          font-size: 0.625rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: #f2efe9;
          white-space: nowrap;
          mix-blend-mode: difference;
        }
      `}</style>
      <div ref={ring_ref} className="cursor_ring" aria-hidden="true">
        {label && <span className="cursor_label">{label}</span>}
      </div>
      <div ref={dot_ref} className="cursor_dot" aria-hidden="true" />
    </>
  );
};
