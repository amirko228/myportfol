'use client';

import { ReactNode, ButtonHTMLAttributes } from 'react';
import { useMagnetic } from '@/hooks/useMagnetic';
import { useCursor } from '@/context/CursorContext';
import { cn } from '@/lib/utils';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  strength?: number;
  cursorLabel?: string;
}

export function MagneticButton({
  children,
  strength = 0.4,
  cursorLabel,
  className,
  ...rest
}: Props) {
  const ref = useMagnetic<HTMLButtonElement>(strength);
  const { setCursor, resetCursor } = useCursor();

  return (
    <button
      ref={ref}
      onMouseEnter={() => setCursor('hover-link', cursorLabel)}
      onMouseLeave={resetCursor}
      className={cn(
        'magnetic-target relative inline-flex items-center justify-center',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
