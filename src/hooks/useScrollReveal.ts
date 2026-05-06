'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Options {
  /** Откуда стартует анимация (синтаксис ScrollTrigger.start) */
  start?: string;
  /** Куда (для scrub) */
  end?: string;
  /** Стаггер между дочерними [data-reveal-child] элементами */
  stagger?: number;
  /** y-смещение в пикселях */
  y?: number;
  /** Длительность */
  duration?: number;
  /** Скрабить по скроллу */
  scrub?: boolean | number;
  /** Один раз или каждый раз при попадании в viewport */
  once?: boolean;
}

/**
 * Хук для reveal-анимаций по скроллу. Работает с любым элементом,
 * у которого внутри есть [data-reveal-child] (строки, слова, картинки).
 * Если детей нет — анимирует сам контейнер.
 */
export function useScrollReveal<T extends HTMLElement>(opts: Options = {}) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const {
      start = 'top 85%',
      end = 'bottom 20%',
      stagger = 0.06,
      y = 60,
      duration = 1.1,
      scrub = false,
      once = true,
    } = opts;

    const targets = el.querySelectorAll('[data-reveal-child]');
    const items: Element[] = targets.length ? Array.from(targets) : [el];

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration,
          ease: 'expo.out',
          stagger,
          scrollTrigger: {
            trigger: el,
            start,
            end,
            scrub,
            toggleActions: once ? 'play none none none' : 'play reverse play reverse',
          },
        },
      );
    }, el);

    // y-смещение использует yPercent, поэтому реальный y тут не нужен —
    // но переменную сохраняем для будущих кастомизаций
    void y;

    return () => ctx.revert();
  }, [opts]);

  return ref;
}
