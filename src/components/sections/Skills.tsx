'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Skills constellation — полностью статичная раскладка.
 * Узлы зафиксированы по концентрическим кольцам, позиции считаются один раз
 * на ResizeObserver. Никаких rAF-петель, никакого вращения, никакой физики.
 *
 * При hover — только CSS-transition на узле + перерисовка линий канваса
 * один раз (в useEffect по hovered). Ничего не «дергается».
 */

type Group = 'core' | 'web' | 'backend' | 'webgl' | 'infra' | 'ai';

interface Node {
  id: string;
  label: string;
  group: Group;
  ring: 0 | 1 | 2 | 3;
}

const groupColor: Record<Group, string> = {
  core:    '#F2F0EB',
  web:     '#E63A1F',
  backend: '#28C2FF',
  webgl:   '#7AE65E',
  infra:   '#FFC542',
  ai:      '#C58BFF',
};

const groupLabel: Record<Group, string> = {
  core:    'Языки',
  web:     'Frontend',
  backend: 'Backend',
  webgl:   'WebGL',
  infra:   'Инфра · Tools',
  ai:      'AI · Co-pilot',
};

const nodes: Node[] = [
  // Центр (язык, на котором всё)
  { id: 'ts', label: 'TypeScript', group: 'core', ring: 0 },

  // Ring 1 — 4 базовых фреймворка
  { id: 'next',   label: 'Next.js', group: 'web',     ring: 1 },
  { id: 'react',  label: 'React',   group: 'web',     ring: 1 },
  { id: 'nest',   label: 'NestJS',  group: 'backend', ring: 1 },
  { id: 'prisma', label: 'Prisma',  group: 'backend', ring: 1 },

  // Ring 2 — 8 рабочих инструментов
  { id: 'tailwind', label: 'Tailwind',      group: 'web',     ring: 2 },
  { id: 'framer',   label: 'Framer Motion', group: 'web',     ring: 2 },
  { id: 'gsap',     label: 'GSAP',          group: 'web',     ring: 2 },
  { id: 'lenis',    label: 'Lenis',         group: 'web',     ring: 2 },
  { id: 'pg',       label: 'PostgreSQL',    group: 'backend', ring: 2 },
  { id: 'redis',    label: 'Redis',         group: 'backend', ring: 2 },
  { id: 'jwt',      label: 'NextAuth · JWT',group: 'backend', ring: 2 },
  { id: 'tg',       label: 'Telegraf',      group: 'backend', ring: 2 },

  // Ring 3 — 12 расширенных
  { id: 'three',  label: 'Three.js',  group: 'webgl', ring: 3 },
  { id: 'r3f',    label: 'R3F',       group: 'webgl', ring: 3 },
  { id: 'glsl',   label: 'GLSL',      group: 'webgl', ring: 3 },
  { id: 'docker', label: 'Docker',    group: 'infra', ring: 3 },
  { id: 'turbo',  label: 'Turborepo', group: 'infra', ring: 3 },
  { id: 'nginx',  label: 'Nginx',     group: 'infra', ring: 3 },
  { id: 'git',    label: 'Git',       group: 'infra', ring: 3 },
  { id: 'zod',    label: 'Zod · RHF', group: 'web',   ring: 3 },
  { id: 'figma',  label: 'Figma',     group: 'web',   ring: 3 },
  { id: 'js',     label: 'JavaScript',group: 'core',  ring: 3 },
  { id: 'claude', label: 'Claude',    group: 'ai',    ring: 3 },
  { id: 'gpt',    label: 'GPT',       group: 'ai',    ring: 3 },
];

const edges: [string, string][] = [
  ['ts','next'], ['ts','react'], ['ts','nest'], ['ts','prisma'], ['ts','js'],
  ['next','react'], ['nest','prisma'],
  ['next','tailwind'], ['next','framer'],
  ['react','gsap'], ['react','lenis'], ['react','zod'],
  ['prisma','pg'], ['prisma','redis'], ['nest','jwt'], ['nest','tg'],
  ['react','r3f'], ['r3f','three'], ['three','glsl'],
  ['nest','docker'], ['docker','nginx'], ['next','turbo'], ['ts','git'],
  ['framer','figma'],
  // AI-узлы — связаны со всем процессом разработки
  ['claude','ts'], ['claude','react'], ['claude','nest'],
  ['gpt','ts'], ['gpt','figma'],
];

interface Pos { x: number; y: number }

export function Skills() {
  const wrapRef   = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodeRefs  = useRef<Record<string, HTMLDivElement | null>>({});
  const positions = useRef<Record<string, Pos>>({});

  const [hovered, setHovered] = useState<string | null>(null);
  const [, setTick] = useState(0); // force re-render когда позиции пересчитаны

  // Один раз при resize — считаем позиции, кладём узлы по DOM, рисуем линии
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const compute = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width  = r.width * dpr;
      canvas.height = r.height * dpr;
      canvas.style.width  = r.width + 'px';
      canvas.style.height = r.height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = r.width / 2;
      const cy = r.height / 2;
      const minSide = Math.min(r.width, r.height);

      // Адаптивные радиусы. На узких экранах кольца ближе к центру.
      const scale = minSide < 480 ? 0.9 : 1;
      const R1 = minSide * 0.16 * scale;
      const R2 = minSide * 0.30 * scale;
      const R3 = minSide * 0.46 * scale;

      const ring1 = nodes.filter((n) => n.ring === 1);
      const ring2 = nodes.filter((n) => n.ring === 2);
      const ring3 = nodes.filter((n) => n.ring === 3);

      // Фиксированные стартовые фазы — никакого вращения
      const place = (arr: Node[], R: number, phase: number) => {
        const N = arr.length;
        arr.forEach((n, i) => {
          const a = phase + (i / N) * Math.PI * 2;
          positions.current[n.id] = {
            x: cx + Math.cos(a) * R,
            y: cy + Math.sin(a) * R,
          };
        });
      };

      positions.current['ts'] = { x: cx, y: cy };
      place(ring1, R1, -Math.PI / 2);
      place(ring2, R2, -Math.PI / 8);
      place(ring3, R3, -Math.PI / 2 - Math.PI / 12);

      drawEdges(ctx, r.width, r.height, null);
      setTick((t) => t + 1); // даём узлам прокинуть transform
    };

    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  // Перерисовываем линии только при изменении hovered
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const r = wrap.getBoundingClientRect();
    drawEdges(ctx, r.width, r.height, hovered);
  }, [hovered]);

  const drawEdges = (
    ctx: CanvasRenderingContext2D,
    W: number,
    H: number,
    active: string | null,
  ) => {
    ctx.clearRect(0, 0, W, H);

    const minSide = Math.min(W, H);
    const scale = minSide < 480 ? 0.9 : 1;
    const R1 = minSide * 0.16 * scale;
    const R2 = minSide * 0.30 * scale;
    const R3 = minSide * 0.46 * scale;
    const cx = W / 2;
    const cy = H / 2;

    // Фоновые круги — еле видимые
    ctx.strokeStyle = 'rgba(242,240,235,0.05)';
    ctx.lineWidth = 1;
    for (const R of [R1, R2, R3]) {
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Связи
    for (const [a, b] of edges) {
      const A = positions.current[a];
      const B = positions.current[b];
      if (!A || !B) continue;
      const isActive = !!active && (a === active || b === active);

      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(B.x, B.y);
      ctx.strokeStyle = isActive
        ? 'rgba(230, 58, 31, 0.95)'
        : active
          ? 'rgba(242,240,235,0.05)'
          : 'rgba(242,240,235,0.16)';
      ctx.lineWidth = isActive ? 1.4 : 1;
      ctx.stroke();
    }
  };

  const neighborsOf = (id: string | null) => {
    const set = new Set<string>();
    if (!id) return set;
    for (const [a, b] of edges) {
      if (a === id) set.add(b);
      if (b === id) set.add(a);
    }
    return set;
  };
  const neighbors = neighborsOf(hovered);

  return (
    <section
      id="skills"
      className="relative px-6 py-24 md:px-10 md:py-40 border-t border-[var(--line)]"
    >
      <div className="grid grid-cols-12 gap-4 md:gap-6 mb-10 md:mb-16">
        <div className="col-span-12 md:col-span-3">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            [ 03 ] Стек
          </div>
        </div>
        <h2 className="col-span-12 md:col-span-9 font-display text-huge tracking-tightest leading-[0.88]">
          <span className="italic">Со</span>звездие<br/>инструментов
        </h2>
      </div>

      <div className="grid grid-cols-12 gap-4 md:gap-6 items-start">
        <div className="col-span-12 md:col-span-3 space-y-6">
          <p className="text-[var(--muted)] leading-relaxed text-sm md:text-base">
            Не верю в скиллы как в прогресс-бары. Тут — связи: что чем используется на проде. В центре — то, на чём всё держится. Дальше — кольцами по слоям.
          </p>
          <div className="space-y-2 font-mono text-[10px] uppercase tracking-[0.2em]">
            {(Object.keys(groupColor) as Group[]).map((g) => (
              <div key={g} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: groupColor[g] }} />
                <span className="text-[var(--muted)]">{groupLabel[g]}</span>
              </div>
            ))}
          </div>
          {/* Лейбл активного узла. Плейсхолдер с min-height — чтобы соседние блоки не прыгали при ховере. */}
          <div className="min-h-[64px] font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
            {hovered ? (
              <>
                <div className="text-[var(--fg)] text-xl md:text-2xl normal-case tracking-normal font-display leading-tight">
                  {nodes.find((n) => n.id === hovered)?.label}
                </div>
                <div className="mt-1">
                  {groupLabel[nodes.find((n) => n.id === hovered)?.group ?? 'core']}
                </div>
              </>
            ) : (
              <div className="opacity-50">наведи на узел</div>
            )}
          </div>
        </div>

        <div
          ref={wrapRef}
          className="col-span-12 md:col-span-9 relative aspect-square md:aspect-[16/10] w-full select-none"
          onPointerLeave={() => setHovered(null)}
        >
          <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" aria-hidden />

          {nodes.map((n) => {
            const p = positions.current[n.id];
            const isActive = hovered === n.id;
            const isNeigh  = neighbors.has(n.id);
            const dimmed   = !!hovered && !isActive && !isNeigh;
            const baseSize = n.ring === 0 ? 22 : n.ring === 1 ? 14 : n.ring === 2 ? 10 : 8;

            return (
              <div
                key={n.id}
                ref={(el) => { nodeRefs.current[n.id] = el; }}
                onPointerEnter={() => setHovered(n.id)}
                onFocus={() => setHovered(n.id)}
                tabIndex={0}
                aria-label={n.label}
                className="absolute left-0 top-0 cursor-pointer outline-none"
                style={{
                  transform: p
                    ? `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`
                    : 'translate(-50%, -50%)',
                  opacity: dimmed ? 0.3 : 1,
                  transition: 'opacity 240ms cubic-bezier(0.16,1,0.3,1)',
                  // Большая невидимая hit-зона, чтобы попасть на тач-устройствах и мышью
                  padding: 14,
                }}
              >
                <div className="relative grid place-items-center">
                  <div
                    className="rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      width:  baseSize,
                      height: baseSize,
                      background: groupColor[n.group],
                      transform: isActive ? 'scale(1.7)' : 'scale(1)',
                      boxShadow: isActive
                        ? `0 0 0 6px rgba(230,58,31,0.18), 0 0 24px ${groupColor[n.group]}`
                        : '0 0 0 0 transparent',
                    }}
                  />
                </div>
              </div>
            );
          })}

          <div className="absolute bottom-3 right-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
            наведи · {nodes.length} узлов · {edges.length} связей
          </div>
        </div>
      </div>
    </section>
  );
}
