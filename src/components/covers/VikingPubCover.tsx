'use client';

import { cn } from '@/lib/utils';

interface Props {
  className?: string;
  compact?: boolean;
}

/**
 * Viking Pub — обложка-портрет.
 * Холодный сине-стальной фон + руническая декоративная полоса +
 * рога/линии, отсылающие к скандинавскому стилю.
 * Никаких стоковых фотографий пива/драккаров — только графика.
 */
export function VikingPubCover({ className, compact = false }: Props) {
  return (
    <div className={cn('relative h-full w-full overflow-hidden bg-[#0B1318]', className)}>
      {/* Холодный сине-стальной градиент */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 30% 20%, #1B2D3A 0%, #0F1A22 45%, #050B0F 100%)',
        }}
      />

      {/* Кованая текстура — крупный шум через soft-light */}
      <div
        className="absolute inset-0 opacity-50 mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.45' numOctaves='3'/><feColorMatrix values='0 0 0 0 0.7  0 0 0 0 0.78  0 0 0 0 0.85  0 0 0 1 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      {/* Рунический декор: пара символов сверху + длинная горизонтальная "лента" */}
      <svg
        viewBox="0 0 800 100"
        preserveAspectRatio="none"
        className="absolute top-[26%] left-0 right-0 h-[4%] w-full opacity-50"
        aria-hidden
      >
        {/* Имитация рунической последовательности — простые геометрические штрихи */}
        {Array.from({ length: 28 }).map((_, i) => {
          const x = i * 30 + 15;
          const variant = i % 5;
          return (
            <g key={i} stroke="#9DC2D8" strokeWidth="2" fill="none">
              {variant === 0 && <path d={`M${x} 20 L${x} 80`} />}
              {variant === 1 && <path d={`M${x - 8} 20 L${x + 8} 80 M${x + 8} 20 L${x - 8} 80`} />}
              {variant === 2 && <path d={`M${x} 20 L${x} 80 M${x} 50 L${x + 12} 35`} />}
              {variant === 3 && <path d={`M${x - 8} 20 L${x + 8} 50 L${x - 8} 80`} />}
              {variant === 4 && <path d={`M${x} 20 L${x} 80 M${x} 30 L${x + 10} 30 M${x} 60 L${x + 10} 60`} />}
            </g>
          );
        })}
      </svg>

      {/* Угловые геометрические "рога" — отсылка к шлему, но без иллюстрации */}
      <svg
        viewBox="0 0 200 100"
        className="absolute top-1/2 right-[-2%] -translate-y-1/2 h-[36%] w-[34%] opacity-25"
        aria-hidden
      >
        <defs>
          <linearGradient id="vp-rg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"  stopColor="#9DC2D8" stopOpacity="0.0" />
            <stop offset="100%" stopColor="#9DC2D8" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <path
          d="M0 50 Q60 30 100 30 Q150 30 195 5"
          fill="none" stroke="url(#vp-rg)" strokeWidth="2"
        />
        <path
          d="M0 50 Q60 70 100 70 Q150 70 195 95"
          fill="none" stroke="url(#vp-rg)" strokeWidth="2"
        />
      </svg>

      {/* Угловые метки */}
      <div className="absolute top-6 left-6 md:top-10 md:left-10">
        <div className="border border-[#9DC2D8]/70 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.3em] text-[#9DC2D8]">
          ÆRA · MMXXV
        </div>
      </div>
      <div className="absolute top-6 right-6 md:top-10 md:right-10 font-mono text-[9px] md:text-[10px] uppercase tracking-[0.22em] text-[#9DC2D8]/70 text-right">
        <div>menu · reservation</div>
        <div className="opacity-50">events · admin</div>
      </div>

      {/* Типографика */}
      <div className={cn(
        'absolute inset-0 flex flex-col justify-end p-6 md:p-10',
        compact ? 'p-5 md:p-7' : '',
      )}>
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/60 mb-3">
          паб · меню · бронь · ивенты
        </div>
        <div className={cn(
          'font-display leading-[0.86] tracking-tightest text-bone',
          compact ? 'text-[clamp(2.5rem,7vw,5rem)]' : 'text-[clamp(3rem,9vw,7rem)]',
        )}>
          The Viking<br/>
          <span className="italic" style={{ color: '#9DC2D8' }}>Pub</span>
        </div>
      </div>
    </div>
  );
}
