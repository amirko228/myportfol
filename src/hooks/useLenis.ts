'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

// Глобальный инстанс — один на приложение, иначе скролл начнёт фриться от двойного RAF
let _lenis: Lenis | null = null;
export function getLenis() {
  return _lenis;
}

export function useLenis() {
  const ref = useRef<Lenis | null>(null);

  useEffect(() => {
    // Уважаем prefers-reduced-motion: оставляем нативный скролл
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // На touch-устройствах Lenis ломает скролл / даёт jank на iOS Safari.
    // Стандартная практика Awwwards-сайтов: smooth-scroll только на desktop.
    const isTouch =
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      lerp: 0.08,
    });

    ref.current = lenis;
    _lenis = lenis;

    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      _lenis = null;
    };
  }, []);

  return ref;
}
