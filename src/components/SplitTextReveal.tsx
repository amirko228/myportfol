'use client';

import { ReactNode, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Props {
  children: string;
  className?: string;
  /** 'word' рвёт по словам, 'char' — по буквам */
  by?: 'word' | 'char';
  stagger?: number;
  delay?: number;
  /** ScrollTrigger.start или 'mount' для немедленного запуска */
  start?: string | 'mount';
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  /** Дополнительный y-offset (px) сверх translateY */
  y?: number;
}

/**
 * Самодельный SplitText (без платного gsap-club плагина).
 * Разбивает строку на слова/символы, оборачивает каждый в маску,
 * затем поднимает их из-под маски с stagger.
 */
export function SplitTextReveal({
  children,
  className,
  by = 'word',
  stagger = 0.04,
  delay = 0,
  start = 'top 85%',
  as: As = 'div',
  y = 110,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const items = Array.from(el.querySelectorAll<HTMLElement>('.stx-item'));
    if (!items.length) return;

    if (reduce) {
      gsap.set(items, { yPercent: 0, opacity: 1 });
      return;
    }

    gsap.set(items, { yPercent: y, opacity: 0 });

    const animate = () =>
      gsap.to(items, {
        yPercent: 0,
        opacity: 1,
        duration: 1.1,
        ease: 'expo.out',
        stagger,
        delay,
      });

    if (start === 'mount') {
      const tl = animate();
      return () => { tl.kill(); };
    }

    const trigger = ScrollTrigger.create({
      trigger: el,
      start,
      once: true,
      onEnter: animate,
    });
    return () => { trigger.kill(); };
  }, [children, by, stagger, delay, start, y]);

  // Разбиваем строку
  const parts = by === 'word' ? children.split(/(\s+)/) : Array.from(children);

  return (
    <As ref={ref as any} className={cn('inline-block', className)}>
      {parts.map((p, i) => {
        if (/^\s+$/.test(p)) return <span key={i}> </span>;
        return (
          <span key={i} className="inline-block overflow-hidden align-bottom">
            <span className="stx-item inline-block will-change-transform">{p}</span>
          </span>
        );
      })}
    </As>
  );
}
