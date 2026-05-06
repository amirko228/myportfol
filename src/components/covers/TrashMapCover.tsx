'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { cn } from '@/lib/utils';

interface Props {
  className?: string;
  compact?: boolean;
}

/**
 * TrashMap — карта с пинами.
 * Фон — стилизованная сетка координат + точки-маркеры + анимированный "пульс" одного.
 */
export function TrashMapCover({ className, compact = false }: Props) {
  const pulseRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const el = pulseRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Пульсирующее кольцо, расходящееся от выбранного пина
    const tl = gsap.timeline({ repeat: -1, defaults: { ease: 'expo.out' } });
    tl.fromTo(el,
      { attr: { r: 4 }, opacity: 0.9 },
      { attr: { r: 60 }, opacity: 0, duration: 2.4 },
    );
    return () => { tl.kill(); };
  }, []);

  // Точки-пины — детерминированно расставлены, чтобы выглядело как карта
  const pins: { x: number; y: number; size: number; hot?: boolean }[] = [
    { x: 14, y: 28, size: 4 },
    { x: 22, y: 60, size: 5 },
    { x: 30, y: 38, size: 3 },
    { x: 42, y: 55, size: 4 },
    { x: 38, y: 72, size: 3 },
    { x: 55, y: 30, size: 4, hot: true },
    { x: 65, y: 50, size: 5 },
    { x: 70, y: 68, size: 3 },
    { x: 78, y: 38, size: 4 },
    { x: 82, y: 60, size: 4 },
    { x: 88, y: 26, size: 3 },
    { x: 50, y: 78, size: 3 },
    { x: 18, y: 80, size: 3 },
  ];

  return (
    <div className={cn('relative h-full w-full overflow-hidden bg-[#062019]', className)}>
      {/* Тёмно-зелёный градиент */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(80% 60% at 60% 40%, #0F3B2C 0%, #082720 40%, #03110D 100%)',
        }}
      />

      {/* Сетка координат */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <defs>
          <pattern id="tm-grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(122,230,94,0.12)" strokeWidth="0.2" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#tm-grid)" />
        {/* Псевдо-меридианы */}
        <line x1="33" y1="0" x2="33" y2="100" stroke="rgba(122,230,94,0.15)" strokeWidth="0.3" />
        <line x1="66" y1="0" x2="66" y2="100" stroke="rgba(122,230,94,0.15)" strokeWidth="0.3" />
        <line x1="0"  y1="50" x2="100" y2="50" stroke="rgba(122,230,94,0.15)" strokeWidth="0.3" />

        {/* Точки */}
        {pins.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={p.size * 0.18} fill={p.hot ? '#7AE65E' : 'rgba(242,240,235,0.85)'} />
            {p.hot && (
              <circle
                ref={pulseRef}
                cx={p.x} cy={p.y} r={4}
                fill="none"
                stroke="#7AE65E"
                strokeWidth="0.4"
                opacity="0.9"
              />
            )}
          </g>
        ))}
      </svg>

      {/* Координаты в углу */}
      <div className="absolute top-6 right-6 md:top-10 md:right-10 font-mono text-[9px] md:text-[10px] uppercase tracking-[0.22em] text-[#7AE65E]/70 text-right">
        <div>42.49° N · 78.39° E</div>
        <div className="opacity-50">karakol · KG</div>
      </div>

      {/* Стандартный значок цели в углу */}
      <div className="absolute top-6 left-6 md:top-10 md:left-10 flex items-center gap-2">
        <span className="block h-2 w-2 rounded-full bg-[#7AE65E] animate-blink" />
        <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-bone/60">
          live posts
        </span>
      </div>

      {/* Типографика */}
      <div className={cn(
        'absolute inset-0 flex flex-col justify-end p-6 md:p-10',
        compact ? 'p-5 md:p-7' : '',
      )}>
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/60 mb-3">
          social map · OSM · realtime
        </div>
        <div className={cn(
          'font-display leading-[0.86] tracking-tightest text-bone',
          compact ? 'text-[clamp(2.5rem,7vw,5rem)]' : 'text-[clamp(3rem,9vw,7rem)]',
        )}>
          Trash<span className="italic text-[#7AE65E]">Map</span>
        </div>
      </div>
    </div>
  );
}
