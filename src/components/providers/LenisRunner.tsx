'use client';

import { useLenis } from '@/hooks/useLenis';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Запускает Lenis и связывает его со ScrollTrigger.
 * Без этого мостика ScrollTrigger будет читать window.scrollY,
 * а Lenis — управлять transform: translate, и привязки разъедутся.
 */
export function LenisRunner() {
  useLenis();

  useEffect(() => {
    // Lenis сам обновляет ScrollTrigger через эмитер событий
    const onScroll = () => ScrollTrigger.update();
    window.addEventListener('scroll', onScroll);

    // ScrollTrigger.refresh нужен после того, как DOM устаканился
    const t = setTimeout(() => ScrollTrigger.refresh(), 200);

    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(t);
    };
  }, []);

  return null;
}
