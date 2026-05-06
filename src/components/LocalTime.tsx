'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface Props {
  className?: string;
  /** IANA timezone, например 'Asia/Bishkek' */
  tz?: string;
  label?: string;
}

/**
 * Живой счётчик локального времени в выбранной TZ.
 * UTC-смещение считается от той же TZ, не от устройства зрителя.
 */
export function LocalTime({ className, tz = 'Asia/Bishkek', label = 'Локально' }: Props) {
  const [now, setNow] = useState<string>('');
  const [offset, setOffset] = useState<string>('');

  useEffect(() => {
    const calcOffset = (timeZone: string) => {
      // Вытаскиваем смещение TZ через формат longOffset (даёт "GMT+06:00")
      try {
        const parts = new Intl.DateTimeFormat('en-US', {
          timeZone, timeZoneName: 'longOffset',
        }).formatToParts(new Date());
        const tzn = parts.find((p) => p.type === 'timeZoneName')?.value || 'GMT+0';
        // 'GMT+06:00' → '+6'
        const m = tzn.match(/GMT([+-])(\d{1,2})/);
        if (!m) return '+0';
        const sign = m[1];
        const hours = parseInt(m[2], 10);
        return `${sign}${hours}`;
      } catch {
        return '+0';
      }
    };

    const update = () => {
      const d = new Date();
      const fmt = new Intl.DateTimeFormat('ru-RU', {
        hour: '2-digit', minute: '2-digit', second: '2-digit',
        timeZone: tz, hour12: false,
      });
      setNow(fmt.format(d));
      setOffset(calcOffset(tz));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [tz]);

  return (
    <div className={cn('font-mono text-xs uppercase tracking-[0.18em] tabular-nums flex items-center gap-2', className)}>
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-acid animate-blink" />
      <span className="text-[var(--muted)]">{label}</span>
      <span>{now}</span>
      <span className="text-[var(--muted)]">UTC{offset}</span>
    </div>
  );
}
