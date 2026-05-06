'use client';

import { cn } from '@/lib/utils';

interface Props {
  className?: string;
  compact?: boolean;
}

/**
 * Jelez Beton — индустриальная фактура.
 * Серые градиенты бетона + горизонтальные конструктивные балки + отметки уровней.
 */
export function JelezBetonCover({ className, compact = false }: Props) {
  // Уровни (отметки высоты) — псевдо-конструктивный язык
  const levels = ['+0.000', '−1.500', '−3.000', '−4.500'];

  return (
    <div className={cn('relative h-full w-full overflow-hidden bg-[#1B1B1A]', className)}>
      {/* Бетонный градиент */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #2A2A28 0%, #1F1F1D 35%, #161614 70%, #0E0E0D 100%)',
        }}
      />

      {/* Конкрит-текстура (через CSS-noise) */}
      <div
        className="absolute inset-0 opacity-50 mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.4' numOctaves='3'/><feColorMatrix values='0 0 0 0 0.6  0 0 0 0 0.6  0 0 0 0 0.6  0 0 0 1 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      {/* Горизонтальные "балки" / швы плит */}
      <div className="absolute inset-0">
        {[18, 38, 60, 82].map((top, i) => (
          <div
            key={i}
            className="absolute left-0 right-0 h-px bg-[#3A3A38]"
            style={{ top: `${top}%`, opacity: 0.55 - i * 0.08 }}
          />
        ))}
      </div>

      {/* Тонкая вертикальная "арматура" */}
      <div className="absolute top-0 bottom-0 left-[14%] w-px bg-[#5A5A56] opacity-50" />
      <div className="absolute top-0 bottom-0 right-[18%] w-px bg-[#5A5A56] opacity-30" />

      {/* Отметки уровней */}
      <div className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 flex flex-col gap-3 md:gap-5 font-mono text-[9px] md:text-[10px] uppercase tracking-[0.22em] text-bone/40">
        {levels.map((l) => (
          <div key={l} className="flex items-center gap-2">
            <span className="h-px w-3 bg-bone/30" />
            <span className="tabular-nums">{l}</span>
          </div>
        ))}
      </div>

      {/* Ярко-красная марка (как штамп ОТК) */}
      <div className="absolute top-6 left-6 md:top-10 md:left-10">
        <div className="border border-acid/80 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.3em] text-acid">
          ГОСТ · ЖБИ · 2025
        </div>
      </div>

      {/* Типографика */}
      <div className={cn(
        'absolute inset-0 flex flex-col justify-end p-6 md:p-10',
        compact ? 'p-5 md:p-7' : '',
      )}>
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/60 mb-3">
          производство · monorepo · admin · api
        </div>
        <div className={cn(
          'font-display leading-[0.86] tracking-tightest text-bone',
          compact ? 'text-[clamp(2.5rem,7vw,5rem)]' : 'text-[clamp(3rem,9vw,7rem)]',
        )}>
          JELEZ<br/>
          <span className="text-stroke">BETON</span>
        </div>
      </div>
    </div>
  );
}
