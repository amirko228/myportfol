'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { projects } from '@/data/projects';
import { ProjectCover } from '../covers/ProjectCover';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function Works() {
  return (
    <section id="works" className="relative px-6 py-24 md:px-10 md:py-40 border-t border-[var(--line)]">
      <div className="grid grid-cols-12 gap-4 md:gap-6 mb-12 md:mb-20">
        <div className="col-span-12 md:col-span-3 mb-4 md:mb-0">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            [ 01 ] Избранное
          </div>
        </div>
        <h2 className="col-span-12 md:col-span-9 font-display text-huge tracking-tightest leading-[0.88]">
          Работы<span className="text-acid">.</span>
        </h2>
      </div>

      <ul className="flex flex-col gap-20 md:gap-40">
        {projects.map((p, i) => (
          <WorkItem key={p.slug} project={p} index={i} />
        ))}
      </ul>
    </section>
  );
}

interface ItemProps {
  project: (typeof projects)[number];
  index: number;
}

function WorkItem({ project, index }: ItemProps) {
  const wrap = useRef<HTMLLIElement>(null);
  const visual = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = visual.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(max-width: 768px)').matches) return; // на мобиле без параллакса

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: 6 },
        {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  // Чередуем выравнивание визуала
  const reverse = index % 2 === 1;

  return (
    <li
      ref={wrap}
      className="relative grid grid-cols-12 gap-4 md:gap-6 items-center"
    >
      {/* Метаданные */}
      <div className={[
        'col-span-12 order-2 flex flex-col gap-3 md:gap-4',
        reverse ? 'md:order-2 md:col-span-4 md:col-start-9' : 'md:order-1 md:col-span-4',
      ].join(' ')}>
        <div className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
          <span className="text-[var(--fg)] tabular-nums">{String(index + 1).padStart(2, '0')}</span>
          <span>{project.year}</span>
          <span>·</span>
          <span className="truncate">{project.client}</span>
        </div>

        <h3 className="font-display text-[clamp(2.5rem,8vw,6rem)] leading-[0.88] tracking-tightest">
          {project.title}
        </h3>

        <p className="max-w-[42ch] text-[var(--muted)] leading-relaxed text-sm md:text-base">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 pt-2 md:pt-3">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-[var(--line)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]"
            >
              {t}
            </span>
          ))}
        </div>

        <Link
          href={`/work/${project.slug}`}
          className="link-underline mt-4 md:mt-6 self-start font-mono text-xs uppercase tracking-[0.22em]"
        >
          Открыть кейс →
        </Link>
      </div>

      {/* Большой визуал */}
      <motion.div
        ref={visual}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={[
          'col-span-12 order-1 will-change-transform',
          reverse ? 'md:order-1 md:col-span-7 md:col-start-1' : 'md:order-2 md:col-span-7 md:col-start-6',
        ].join(' ')}
      >
        <Link
          href={`/work/${project.slug}`}
          aria-label={`Открыть кейс ${project.title}`}
          className="block"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm">
            <ProjectCover slug={project.slug} className="absolute inset-0" />
          </div>
        </Link>
      </motion.div>
    </li>
  );
}
