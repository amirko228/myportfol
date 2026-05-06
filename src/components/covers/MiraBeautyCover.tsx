'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { cn } from '@/lib/utils';

interface Props {
  className?: string;
  /** компактный режим — для карточки на главной */
  compact?: boolean;
}

/**
 * Mira Beauty — обложка-портрет.
 * Мягкий пастельный градиент + крупная типографика + морфирующая капля.
 * Никаких стоковых фотографий — арт-направление.
 */
export function MiraBeautyCover({ className, compact = false }: Props) {
  const dropRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = dropRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Лёгкое "дыхание" капли — без force-симуляции, просто плавная морф-анимация
    const tl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut' } });
    tl.to(el, {
      attr: { d: 'M210 90 Q310 120 320 230 Q330 340 215 360 Q100 380 90 270 Q80 160 210 90Z' },
      duration: 6.5,
    });
    return () => { tl.kill(); };
  }, []);

  return (
    <div className={cn('relative h-full w-full overflow-hidden bg-[#F5E6D9]', className)}>
      {/* Мягкий радиальный градиент — кремово-персиковый */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 70% 30%, #FFD9C0 0%, #F2C9B8 35%, #C99784 80%, #8E5A4D 100%)',
        }}
      />

      {/* Морфирующая капля */}
      <svg
        viewBox="0 0 420 460"
        className="absolute -bottom-10 -left-10 h-[110%] w-[80%] opacity-90"
        aria-hidden
      >
        <defs>
          <linearGradient id="mira-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"  stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#FFB89A" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#7E4538" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <path
          ref={dropRef}
          d="M200 80 Q330 110 330 220 Q330 330 210 350 Q90 370 90 250 Q90 130 200 80Z"
          fill="url(#mira-grad)"
        />
      </svg>

      {/* Лёгкая зернистая текстура поверх — чтобы не было "пластмассы" */}
      <div
        className="absolute inset-0 mix-blend-overlay opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      {/* Типографика поверх */}
      <div className={cn(
        'absolute inset-0 flex flex-col justify-end p-6 md:p-10',
        compact ? 'p-5 md:p-7' : '',
      )}>
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/70 mb-3">
          бьюти · кыргызстан · 2025
        </div>
        <div className={cn(
          'font-display italic leading-[0.86] tracking-tightest text-ink',
          compact ? 'text-[clamp(2.5rem,7vw,5rem)]' : 'text-[clamp(3rem,9vw,7rem)]',
        )}>
          Mira<br/>
          <span className="not-italic font-display">Beauty</span>
        </div>
      </div>
    </div>
  );
}
