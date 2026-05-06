'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Props {
  children: ReactNode;
  reverse?: boolean;
  speed?: 'slow' | 'normal' | 'fast';
  className?: string;
  itemClassName?: string;
  separator?: ReactNode;
}

/**
 * CSS-only бесконечная лента: дублируем контент 2 раза, transform из @keyframes.
 * Никаких JS-таймеров, никаких лагов на ховере.
 */
export function Marquee({
  children,
  reverse = false,
  speed = 'normal',
  className,
  itemClassName,
  separator,
}: Props) {
  const animation =
    speed === 'fast' ? 'animate-marquee'
    : speed === 'slow' ? 'animate-marquee-slow'
    : 'animate-marquee';

  return (
    <div className={cn('relative w-full overflow-hidden', className)}>
      <div className={cn('flex w-max', reverse ? 'animate-marquee-rev' : animation)}>
        <div className={cn('flex shrink-0', itemClassName)}>{children}</div>
        {separator && <div className="flex shrink-0">{separator}</div>}
        <div className={cn('flex shrink-0', itemClassName)} aria-hidden>{children}</div>
        {separator && <div className="flex shrink-0" aria-hidden>{separator}</div>}
      </div>
    </div>
  );
}
