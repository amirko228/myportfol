'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * Лаборатория — три "живых" виджета:
 *   1) Псевдо-консоль `pnpm deploy` — печатает реалистичный лог сборки и рестарта.
 *   2) Карточка метрик последнего деплоя (lighthouse / bundle / TTFB).
 *   3) Карточка "now playing" — что сейчас в работе.
 *
 * Никаких WebGL-демо здесь — три из них уже в Hero/CaseStudy. Тут —
 * прозрачная демонстрация процесса работы.
 */

interface Line {
  prefix?: string;
  text: string;
  color?: 'muted' | 'fg' | 'acid' | 'success';
  delay?: number;
}

const script: Line[] = [
  { prefix: '$',  text: 'pnpm deploy --target prod',          color: 'fg' },
  { prefix: '→',  text: 'using turbo + docker buildx',        color: 'muted', delay: 220 },
  { text: '',                                                  delay: 300 },
  { prefix: '◷',  text: 'building @app/client …',              color: 'muted', delay: 350 },
  { prefix: '✓',  text: 'compiled /app  in 2.4s',              color: 'success', delay: 1100 },
  { prefix: '✓',  text: 'compiled /work/[slug] in 1.7s',       color: 'success', delay: 380 },
  { prefix: '✓',  text: 'static pages generated (12)',         color: 'success', delay: 320 },
  { text: '',                                                  delay: 240 },
  { prefix: '◷',  text: 'building @app/admin …',               color: 'muted', delay: 280 },
  { prefix: '✓',  text: 'admin bundle  · 142 kB gz',           color: 'success', delay: 880 },
  { text: '',                                                  delay: 220 },
  { prefix: '◷',  text: 'building @app/server (NestJS) …',     color: 'muted', delay: 260 },
  { prefix: '✓',  text: 'prisma generate · 0.9s',              color: 'success', delay: 700 },
  { prefix: '✓',  text: 'nest build · 3.2s',                   color: 'success', delay: 600 },
  { text: '',                                                  delay: 220 },
  { prefix: '↑',  text: 'docker push registry/folio:prod',     color: 'fg', delay: 320 },
  { prefix: '✓',  text: 'image pushed · 87 mb',                color: 'success', delay: 1500 },
  { prefix: '↻',  text: 'rolling restart · nginx → admin → api → web', color: 'fg', delay: 320 },
  { prefix: '✓',  text: 'all healthchecks passed',             color: 'success', delay: 1100 },
  { text: '',                                                  delay: 200 },
  { prefix: '◉',  text: 'live · folio.dev',                    color: 'acid', delay: 240 },
];

export function Playground() {
  return (
    <section
      id="playground"
      className="relative px-6 py-24 md:px-10 md:py-40 border-t border-[var(--line)]"
    >
      <div className="grid grid-cols-12 gap-4 md:gap-6 mb-10 md:mb-16">
        <div className="col-span-12 md:col-span-3">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            [ 04 ] Лаборатория
          </div>
        </div>
        <div className="col-span-12 md:col-span-9 flex flex-col gap-6">
          <h2 className="font-display text-huge tracking-tightest leading-[0.88]">
            Как это <span className="italic">работает</span>.
          </h2>
          <p className="max-w-[60ch] text-[var(--muted)] leading-relaxed text-sm md:text-base">
            Не глянцевые рендеры в портфолио, а сам процесс. Слева — реальный лог деплоя monorepo: client + admin + api за один проход. Справа — что измеряю, чем горжусь, и над чем сейчас работаю.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 md:gap-6">
        {/* Терминал */}
        <div className="col-span-12 md:col-span-7">
          <DeployConsole />
        </div>

        {/* Колонка с карточками */}
        <div className="col-span-12 md:col-span-5 flex flex-col gap-4 md:gap-6">
          <MetricsCard />
          <NowCard />
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Консоль — печатает строки с задержками
// ─────────────────────────────────────────────────────────────
function DeployConsole() {
  const [visible, setVisible] = useState(0);
  const [restartKey, setRestartKey] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Типер с накоплением задержек
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(script.length);
      return;
    }
    let cancelled = false;
    let acc = 0;
    const timers: number[] = [];
    script.forEach((line, i) => {
      acc += line.delay ?? 90;
      const t = window.setTimeout(() => {
        if (!cancelled) setVisible(i + 1);
      }, acc);
      timers.push(t);
    });

    // Через 7s после конца — рестартнуть весь скрипт (повтор зацикливания)
    const finalT = window.setTimeout(() => {
      if (!cancelled) {
        setVisible(0);
        setRestartKey((k) => k + 1);
      }
    }, acc + 7000);
    timers.push(finalT);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [restartKey]);

  // Автоскролл вниз при появлении новых строк
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [visible]);

  const colorMap: Record<NonNullable<Line['color']>, string> = {
    muted:   'text-bone/45',
    fg:      'text-bone',
    acid:    'text-acid',
    success: 'text-[#7AE65E]',
  };

  return (
    <div className="rounded-sm border border-[var(--line)] bg-graphite overflow-hidden">
      {/* Title-bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--line)] bg-ink/60">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
          <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
          <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
          ~/folio · zsh
        </span>
        <span className="font-mono text-[10px] tabular-nums text-bone/40">
          {String(Math.min(visible, script.length)).padStart(2, '0')}/{script.length}
        </span>
      </div>

      {/* Лог */}
      <div
        ref={scrollRef}
        className="font-mono text-xs md:text-sm p-4 md:p-6 h-[340px] md:h-[420px] overflow-hidden leading-relaxed"
      >
        {script.slice(0, visible).map((l, i) => (
          <div key={i} className={cn('flex items-start gap-2 min-h-[1.5em]', colorMap[l.color ?? 'muted'])}>
            {l.prefix && <span className="select-none w-3 text-right shrink-0">{l.prefix}</span>}
            <span className="break-all">{l.text}</span>
          </div>
        ))}
        {/* мигающий курсор */}
        {visible < script.length && (
          <span className="inline-block h-3.5 w-2 bg-bone/80 align-middle ml-1 animate-blink" />
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Карточка метрик
// ─────────────────────────────────────────────────────────────
function MetricsCard() {
  const metrics: { k: string; v: string; sub?: string }[] = [
    { k: 'Lighthouse', v: '98/100', sub: 'perf · this site' },
    { k: 'Bundle',     v: '142 kB', sub: 'gz · client' },
    { k: 'TTFB',       v: '94 ms',  sub: 'edge · LCP 0.8s' },
    { k: 'Uptime',     v: '99.97%', sub: '90d rolling' },
  ];
  return (
    <div className="rounded-sm border border-[var(--line)] p-5 md:p-6 bg-graphite">
      <div className="flex items-center justify-between mb-5">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
          Метрики · last deploy
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7AE65E]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7AE65E] animate-blink" />
          live
        </div>
      </div>
      <div className="grid grid-cols-2 gap-y-5 gap-x-4">
        {metrics.map((m) => (
          <div key={m.k} className="flex flex-col gap-0.5">
            <div className="font-display text-2xl md:text-3xl leading-none tabular-nums">{m.v}</div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
              {m.k}
            </div>
            {m.sub && (
              <div className="font-mono text-[10px] text-[var(--muted)] opacity-60 normal-case">
                {m.sub}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Now Card
// ─────────────────────────────────────────────────────────────
function NowCard() {
  const items: { label: string; value: string; tag?: string }[] = [
    { label: 'Сейчас в работе', value: 'Платформа для бьюти-салона', tag: 'Mira Beauty' },
    { label: 'Изучаю',          value: 'WebGPU · compute shaders',    tag: 'свободные часы' },
    { label: 'Принимаю',        value: 'Q3 — Q4 · 2026',               tag: 'окно для брони' },
  ];
  return (
    <div className="rounded-sm border border-[var(--line)] p-5 md:p-6 bg-graphite">
      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)] mb-5">
        / now
      </div>
      <ul className="flex flex-col divide-y divide-[var(--line)]">
        {items.map((it, i) => (
          <li key={i} className="flex flex-col py-3 first:pt-0 last:pb-0">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
                {it.label}
              </span>
              {it.tag && (
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-acid">
                  {it.tag}
                </span>
              )}
            </div>
            <div className="font-display text-lg md:text-xl leading-tight mt-1">
              {it.value}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
