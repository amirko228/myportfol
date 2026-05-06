'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * Магнитный эффект: элемент тянется к курсору внутри своей bounding box.
 * Возвращает реф, который вешается на корневой элемент.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.4) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const target = (el.querySelector('.magnetic-target') as HTMLElement) ?? el;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      gsap.to(target, {
        x: x * strength,
        y: y * strength,
        duration: 0.6,
        ease: 'expo.out',
      });
    };
    const onLeave = () => {
      gsap.to(target, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength]);

  return ref;
}
