'use client';

import { useEffect, useState } from 'react';

export const use_reduced_motion = () => {
  const [reduced, set_reduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    set_reduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => set_reduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
};
