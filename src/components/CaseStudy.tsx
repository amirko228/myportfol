'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Project, getProject } from '@/data/projects';
import { ProjectCover } from './covers/ProjectCover';
import { SectionIllustration } from './covers/SectionIllustration';
import { SplitTextReveal } from './SplitTextReveal';

interface Props { project: Project }

export function CaseStudy({ project }: Props) {
  const next = project.longread.nextSlug ? getProject(project.longread.nextSlug) : null;

  return (
    <article style={{ ['--accent' as any]: project.accent }}>
      {/* ─────────────── Hero ─────────────── */}
      <header className="relative pt-28 md:pt-32">
        {/* Метаданные сверху */}
        <div className="px-6 md:px-10 grid grid-cols-12 gap-4 md:gap-6 mb-8 md:mb-12">
          <div className="col-span-12 md:col-span-4 flex flex-wrap items-baseline gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            <span className="text-[var(--fg)]">{project.year}</span>
            <span>·</span>
            <span>{project.client}</span>
          </div>
          <div className="col-span-6 md:col-span-4 font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            <div className="text-[var(--fg)]">роль</div>
            <div className="mt-1">{project.role}</div>
          </div>
          <div className="col-span-6 md:col-span-4 font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            <div className="text-[var(--fg)]">срок</div>
            <div className="mt-1">{project.duration}</div>
          </div>
        </div>

        {/* Заголовок */}
        <div className="px-6 md:px-10">
          <SplitTextReveal
            as="h1"
            className="font-display text-[clamp(3rem,12vw,12rem)] leading-[0.92] tracking-tightest"
            by="word"
            stagger={0.06}
            start="mount"
            delay={0.15}
          >
            {project.title}
          </SplitTextReveal>
        </div>

        {/* Обложка */}
        <div className="mt-10 md:mt-16 px-6 md:px-10">
          <motion.div
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.0, ease: [0.77, 0, 0.175, 1], delay: 0.5 }}
            className="relative aspect-[16/10] md:aspect-[16/8] w-full overflow-hidden rounded-sm"
          >
            <ProjectCover slug={project.slug} className="absolute inset-0" />
          </motion.div>
        </div>

        {/* Теги */}
        <div className="px-6 md:px-10 mt-6 md:mt-8 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-[var(--line)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]"
            >
              {t}
            </span>
          ))}
        </div>
      </header>

      {/* ─────────────── Intro ─────────────── */}
      <section className="px-6 py-20 md:px-10 md:py-32 grid grid-cols-12 gap-4 md:gap-6 border-t border-[var(--line)] mt-20 md:mt-32">
        <div className="col-span-12 md:col-span-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
          <div className="text-[var(--fg)] mb-1">intro</div>
          задача · контекст
        </div>
        <p className="col-span-12 md:col-span-9 font-display text-[clamp(1.5rem,3.4vw,2.8rem)] leading-[1.18] tracking-tightest">
          {project.longread.intro}
        </p>
      </section>

      {/* ─────────────── Sections ─────────────── */}
      <div className="flex flex-col gap-24 md:gap-40 px-6 md:px-10 pb-24 md:pb-40">
        {project.longread.sections.map((s, i) => (
          <section key={i} className="grid grid-cols-12 gap-4 md:gap-6 items-start">
            <div className="col-span-12 md:col-span-3 md:sticky md:top-32 flex md:flex-col gap-3 md:gap-2 items-baseline md:items-start">
              <div className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
                [ 0{i + 1} ]
              </div>
              <h3 className="font-display text-[clamp(1.75rem,4vw,3.25rem)] leading-[0.95] tracking-tightest">
                {s.heading}
              </h3>
            </div>

            <div className="col-span-12 md:col-span-9 flex flex-col gap-8 md:gap-12">
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-base md:text-lg text-[var(--fg)] leading-[1.65] max-w-[64ch]"
              >
                {s.body}
              </motion.p>

              {s.illustration && (
                <motion.div
                  initial={{ clipPath: 'inset(100% 0 0 0)' }}
                  whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 1.0, ease: [0.77, 0, 0.175, 1] }}
                >
                  <SectionIllustration kind={s.illustration} accent={project.accent} />
                </motion.div>
              )}
            </div>
          </section>
        ))}
      </div>

      {/* ─────────────── Next ─────────────── */}
      {next && (
        <section className="relative border-t border-[var(--line)] px-6 md:px-10 py-20 md:py-32">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)] mb-6 md:mb-8">
            следующий →
          </div>
          <Link href={`/work/${next.slug}`} className="group block">
            <div className="grid grid-cols-12 gap-4 md:gap-6 items-center">
              <h3 className="col-span-12 md:col-span-7 font-display text-[clamp(3rem,10vw,10rem)] leading-[0.92] tracking-tightest">
                {next.title}
              </h3>
              <div className="col-span-12 md:col-span-5 relative aspect-[4/3]">
                <ProjectCover slug={next.slug} compact className="absolute inset-0" />
              </div>
            </div>
            <div className="mt-6 font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)] flex items-center gap-3">
              <span>{next.year}</span>
              <span>·</span>
              <span>{next.client}</span>
              <span className="ml-auto link-underline">открыть →</span>
            </div>
          </Link>
        </section>
      )}

      <div className="px-6 md:px-10 pb-12 md:pb-16">
        <Link
          href="/#works"
          className="link-underline font-mono text-xs uppercase tracking-[0.22em]"
        >
          ← все работы
        </Link>
      </div>
    </article>
  );
}
