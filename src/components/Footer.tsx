'use client';

import { LocalTime } from './LocalTime';
import { useCursor } from '@/context/CursorContext';
import Link from 'next/link';

export function Footer() {
  const { setCursor, resetCursor } = useCursor();
  const year = new Date().getFullYear();

  return (
    <footer className="relative px-6 md:px-10 py-10 border-t border-[var(--line)]">
      <div className="grid grid-cols-12 gap-6 items-end">
        <div className="col-span-12 md:col-span-4 flex items-center gap-4">
          <div className="h-2 w-2 rounded-full bg-acid animate-blink" />
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            built with too much coffee · {year}
          </span>
        </div>

        <div className="col-span-12 md:col-span-4 md:text-center font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
          <span className="text-[var(--fg)]">m</span>/folio · v0.1
        </div>

        <div className="col-span-12 md:col-span-4 md:text-right flex flex-col md:items-end gap-2">
          <LocalTime label="Кыргызстан" tz="Asia/Bishkek" />
          <div className="flex gap-4 font-mono text-xs uppercase tracking-[0.22em]">
            <Link
              href="/privacy"
              onMouseEnter={() => setCursor('hover-link')}
              onMouseLeave={resetCursor}
              className="link-underline"
            >
              privacy
            </Link>
            <Link
              href="/colofon"
              onMouseEnter={() => setCursor('hover-link')}
              onMouseLeave={resetCursor}
              className="link-underline"
            >
              colofon
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
