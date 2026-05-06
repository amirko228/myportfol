'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LocalTime } from '../LocalTime';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const manifesto =
  `Я не верю в "красивые" сайты, которые не работают. И в "продуктовые", которые скучно открывать. Хорошая работа — это когда форма точно совпадает с задачей, и при этом её хочется потрогать. Делаю Next.js + NestJS + Prisma продукты для бизнеса в Кыргызстане и СНГ — от лендингов до полных платформ с админкой, ботами и Docker. И ничего лишнего.`;

const services = [
  { name: 'Лендинги · сайты',     stack: 'Next.js 14/15 · TS · Tailwind · Framer · GSAP' },
  { name: 'Full-stack платформы',  stack: 'NestJS · Prisma · Postgres · Docker · JWT' },
  { name: 'Telegram-боты',         stack: 'NestJS + nestjs-telegraf · Prisma · Redis' },
  { name: 'Админ-панели',          stack: 'Next.js · Radix · RHF · Zod · TanStack Query' },
  { name: 'WebGL · моушн',         stack: 'Three.js · R3F · GLSL · Lenis · ScrollTrigger' },
];

export function About() {
  const root = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = text.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const words = el.querySelectorAll<HTMLElement>('.word');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 75%',
            end: 'bottom 55%',
            scrub: 0.5,
          },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={root}
      className="relative grid grid-cols-12 gap-4 md:gap-6 px-6 py-24 md:px-10 md:py-40 border-t border-[var(--line)]"
    >
      {/* Лейбл */}
      <div className="col-span-12 md:col-span-3 md:sticky md:top-32 md:self-start">
        <div className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)] mb-3">
          [ 02 ] Манифест
        </div>
        <h2 className="font-display text-big tracking-tightest leading-[0.88]">
          О<br/>
          <span className="italic text-acid">себе</span>
        </h2>

        <div className="mt-10 md:mt-12 space-y-3 hidden md:block">
          <LocalTime label="Каракол" tz="Asia/Bishkek" />
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)] leading-relaxed">
            <div>Иссык-Кульская обл., KG</div>
            <div>Открыт к работе удалённо</div>
            <div>Ru · Ky · En</div>
          </div>
        </div>
      </div>

      {/* Манифест + услуги */}
      <div className="col-span-12 md:col-span-9 md:col-start-4 flex flex-col gap-12 md:gap-20">
        <p
          ref={text}
          className="font-display text-[clamp(1.4rem,4vw,3.5rem)] leading-[1.18] tracking-tightest"
        >
          {manifesto.split(/(\s+)/).map((w, i) =>
            /\s/.test(w) ? <span key={i}>{w}</span> : (
              <span key={i} className="word inline-block">
                {w}
              </span>
            ),
          )}
        </p>

        {/* Услуги — список вместо ложных цифр */}
        <div className="border-t border-[var(--line)] pt-10 md:pt-12">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)] mb-6 md:mb-8">
            Что делаю
          </div>
          <ul className="flex flex-col">
            {services.map((s, i) => (
              <li
                key={s.name}
                className="group flex flex-col md:flex-row md:items-baseline gap-1 md:gap-6 py-4 md:py-6 border-t border-[var(--line)] first:border-t-0"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)] tabular-nums w-10 shrink-0">
                  / 0{i + 1}
                </div>
                <div className="font-display text-[clamp(1.5rem,3.4vw,2.4rem)] leading-[1.1] tracking-tightest md:flex-1">
                  {s.name}
                </div>
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)] md:text-right md:max-w-[42ch]">
                  {s.stack}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
