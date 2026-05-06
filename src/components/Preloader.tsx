'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { getLenis } from '@/hooks/useLenis';

interface Props {
  onComplete?: () => void;
  /** Длительность счётчика 0→100, мс */
  duration?: number;
}

/**
 * Прелоадер — минимальный, без лишних слоёв.
 * Большая `m/` в центре, счётчик в углу, тонкая полоска прогресса.
 * На завершении — единая шторка вверх через clip-path.
 *
 * Hero-сцена под прелоадером не монтируется (см. app/page.tsx),
 * чтобы прелоадер не лагал из-за инициализации Three.js.
 */
export function Preloader({ onComplete, duration = 1200 }: Props) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  const overlay = useRef<HTMLDivElement>(null);
  const inner   = useRef<HTMLDivElement>(null);

  // Останавливаем скролл на время прелоадера
  useEffect(() => {
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = 'hidden';
    return () => {
      lenis?.start();
      document.body.style.overflow = '';
    };
  }, []);

  // Прогресс 0→100 + выход
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setProgress(100);
      const t = window.setTimeout(triggerExit, 200);
      return () => clearTimeout(t);
    }

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setProgress(Math.min(100, Math.floor(eased * 100)));
      if (t < 1) raf = requestAnimationFrame(tick);
      else triggerExit();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const triggerExit = () => {
    setProgress(100);
    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        onComplete?.();
      },
    });

    // Контент уходит чуть наверх и тает
    tl.to(inner.current, { yPercent: -8, opacity: 0, duration: 0.4, ease: 'power2.in' });
    // Шторка едет вверх
    tl.to(
      overlay.current,
      { clipPath: 'inset(0 0 100% 0)', duration: 0.85, ease: 'expo.inOut' },
      '-=0.15',
    );
  };

  if (done) return null;

  return (
    <div
      ref={overlay}
      className="fixed inset-0 z-[9999] bg-ink"
      style={{ clipPath: 'inset(0 0 0 0)' }}
      aria-hidden
    >
      <div ref={inner} className="absolute inset-0">
        {/* Большая m/ */}
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-display leading-none tracking-tightest text-bone text-[clamp(7rem,16vw,14rem)]">
            <span className="italic">m</span>
            <span className="text-acid">/</span>
          </span>
        </div>

        {/* Счётчик в правом нижнем углу */}
        <div className="absolute bottom-5 right-5 md:bottom-10 md:right-10 font-mono text-bone tabular-nums flex items-baseline gap-1">
          <span className="text-2xl md:text-4xl leading-none">
            {String(progress).padStart(3, '0')}
          </span>
          <span className="text-[10px] md:text-xs text-bone/40 ml-1">/100</span>
        </div>

        {/* Подпись слева */}
        <div className="absolute bottom-5 left-5 md:bottom-10 md:left-10 font-mono text-[10px] uppercase tracking-[0.3em] text-bone/40">
          kyrgyzstan · folio
        </div>

        {/* Тонкий progress-bar внизу */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-bone/10">
          <div
            className="h-full bg-acid origin-left"
            style={{
              transform: `scaleX(${progress / 100})`,
              transition: 'transform 0.12s linear',
            }}
          />
        </div>
      </div>
    </div>
  );
}
