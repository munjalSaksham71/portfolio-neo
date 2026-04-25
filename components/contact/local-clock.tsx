'use client';

import { useEffect, useState } from 'react';

type LocalClockProps = {
  time_zone?: string;
  city?: string;
};

const formatter_options: Intl.DateTimeFormatOptions = {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false
};

export const LocalClock = ({
  time_zone = 'Asia/Kolkata',
  city = 'BLR'
}: LocalClockProps) => {
  const [now, set_now] = useState<string>('');

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      ...formatter_options,
      timeZone: time_zone
    });
    const tick = () => set_now(formatter.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [time_zone]);

  return (
    <span className="font-mono tabular-nums text-text_secondary">
      {city} <span className="text-accent_molten/80">·</span> {now || '— —'}
    </span>
  );
};
