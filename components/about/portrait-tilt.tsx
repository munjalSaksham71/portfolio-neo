'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

export const PortraitTilt = () => {
  const wrap_ref = useRef<HTMLDivElement>(null);
  const tilt_ref = useRef<HTMLDivElement>(null);
  const glow_ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrap_ref.current;
    const tilt = tilt_ref.current;
    const glow = glow_ref.current;
    if (!wrap || !tilt || !glow) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let raf_id = 0;

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      tilt.style.transform = `perspective(1200px) rotateX(${current.y}deg) rotateY(${current.x}deg)`;
      glow.style.transform = `translate3d(${-current.x * 4}px, ${-current.y * 4}px, 0)`;
      raf_id = requestAnimationFrame(tick);
    };

    const on_move = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      target.x = dx * 8;
      target.y = -dy * 8;
    };

    const on_leave = () => {
      target.x = 0;
      target.y = 0;
    };

    raf_id = requestAnimationFrame(tick);
    wrap.addEventListener('mousemove', on_move);
    wrap.addEventListener('mouseleave', on_leave);

    return () => {
      cancelAnimationFrame(raf_id);
      wrap.removeEventListener('mousemove', on_move);
      wrap.removeEventListener('mouseleave', on_leave);
    };
  }, []);

  return (
    <div ref={wrap_ref} className="relative w-full max-w-md mx-auto md:mx-0">
      <div
        ref={glow_ref}
        className="absolute -inset-12 -z-10 opacity-70 blur-3xl will-change-transform"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 40%, rgba(255,94,26,0.45) 0%, transparent 70%)'
        }}
        aria-hidden="true"
      />
      <div
        ref={tilt_ref}
        className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-bg-elevated border border-hairline_strong will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Image
          src="/my-photo.png"
          alt="Saksham Munjal"
          fill
          sizes="(min-width: 768px) 28rem, 90vw"
          className="object-cover grayscale-[20%] contrast-[1.05]"
          priority={false}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, transparent 40%, rgba(10,10,15,0.65) 100%)'
          }}
        />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs eyebrow text-text_primary">
          <span>SM · Bengaluru</span>
          <span className="font-mono">28°N · 77°E</span>
        </div>
      </div>
      <div className="absolute -top-3 -right-3 w-20 h-20 rounded-full border border-hairline_strong flex items-center justify-center bg-bg-base/80 backdrop-blur-sm">
        <span className="font-display italic text-2xl text-accent_molten">'26</span>
      </div>
    </div>
  );
};
