'use client';

import { cn } from '@/lib/utils';

type Kind = 'booking' | 'admin' | 'monorepo' | 'leads' | 'docker' | 'map' | 'antispam' | 'reservation' | 'events';

interface Props {
  kind: Kind;
  accent?: string;
  className?: string;
}

/**
 * Иллюстрации для секций кейсов. Не картинки, а смысловые схемы — карточки UI,
 * псевдо-консоль, чертёж-monorepo. Это в разы информативнее, чем абстрактный visual.
 */
export function SectionIllustration({ kind, accent = '#E63A1F', className }: Props) {
  return (
    <div
      className={cn(
        'relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--line)] bg-graphite',
        className,
      )}
    >
      {kind === 'booking'     && <BookingMockup accent={accent} />}
      {kind === 'admin'       && <AdminMockup accent={accent} />}
      {kind === 'monorepo'    && <MonorepoMockup accent={accent} />}
      {kind === 'leads'       && <LeadsMockup accent={accent} />}
      {kind === 'docker'      && <DockerMockup accent={accent} />}
      {kind === 'map'         && <MapMockup accent={accent} />}
      {kind === 'antispam'    && <AntiSpamMockup accent={accent} />}
      {kind === 'reservation' && <ReservationMockup accent={accent} />}
      {kind === 'events'      && <EventsMockup accent={accent} />}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Booking — четыре шага визарда
// ─────────────────────────────────────────────────────────────
function BookingMockup({ accent }: { accent: string }) {
  const steps = ['услуга', 'мастер', 'дата · слот', 'подтверждение'];
  return (
    <div className="absolute inset-0 p-6 md:p-10 flex flex-col gap-6 md:gap-8 bg-gradient-to-br from-[#1F1F1D] via-[#161614] to-[#0E0E0D]">
      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
        booking-визард — 4 шага
      </div>
      <div className="flex items-center gap-3 md:gap-5">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-3 md:gap-5 flex-1 min-w-0">
            <div
              className="grid h-8 w-8 md:h-10 md:w-10 place-items-center rounded-full border font-mono text-xs"
              style={{
                borderColor: i <= 2 ? accent : 'rgba(242,240,235,0.2)',
                background:  i <= 2 ? accent : 'transparent',
                color:       i <= 2 ? '#0A0A0A' : 'rgba(242,240,235,0.5)',
              }}
            >
              {i + 1}
            </div>
            <span className={cn(
              'font-mono text-[10px] md:text-xs uppercase tracking-[0.22em] truncate',
              i <= 2 ? 'text-bone' : 'text-bone/40',
            )}>{s}</span>
            {i < steps.length - 1 && <div className="hidden md:block flex-1 h-px bg-bone/15" />}
          </div>
        ))}
      </div>

      <div className="mt-auto grid grid-cols-7 gap-1 md:gap-2">
        {Array.from({ length: 28 }).map((_, i) => {
          const taken = [3, 7, 11, 12, 18, 22, 25].includes(i);
          const sel = i === 14;
          return (
            <div
              key={i}
              className="aspect-square rounded-sm grid place-items-center font-mono text-[9px] md:text-[10px]"
              style={{
                background: sel ? accent : taken ? 'rgba(242,240,235,0.06)' : 'rgba(242,240,235,0.02)',
                color:      sel ? '#0A0A0A' : taken ? 'rgba(242,240,235,0.25)' : 'rgba(242,240,235,0.55)',
                border: '1px solid rgba(242,240,235,0.08)',
              }}
            >
              {sel ? '✓' : taken ? '×' : `${10 + (i % 12)}:${i % 2 === 0 ? '00' : '30'}`}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Admin — таблица заявок
// ─────────────────────────────────────────────────────────────
function AdminMockup({ accent }: { accent: string }) {
  const rows = [
    { id: '#3471', name: 'А. Турдалиева', svc: 'Маникюр + покрытие', status: 'new', t: '14:30' },
    { id: '#3470', name: 'Г. Бекболотова', svc: 'Окрашивание',         status: 'progress', t: '13:00' },
    { id: '#3469', name: 'Н. Эрлановна',  svc: 'Барбер · стрижка',     status: 'done',  t: '12:15' },
    { id: '#3468', name: 'Ж. Айтматова',   svc: 'Брови + ламинирование',status: 'cancel', t: '11:45' },
  ];
  const statusColor: Record<string, string> = {
    new:      accent,
    progress: '#FFC542',
    done:     '#7AE65E',
    cancel:   '#9AA0A6',
  };
  return (
    <div className="absolute inset-0 bg-graphite p-6 md:p-10 flex flex-col gap-3 md:gap-4">
      <div className="flex items-center justify-between">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
          admin · заявки сегодня
        </div>
        <div className="flex gap-2">
          {Object.entries(statusColor).map(([k, c]) => (
            <span key={k} className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.22em] text-bone/60">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} /> {k}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col divide-y divide-[var(--line)]">
        {rows.map((r) => (
          <div key={r.id} className="grid grid-cols-12 gap-3 py-3 items-center">
            <div className="col-span-2 font-mono text-[11px] text-bone/60 tabular-nums">{r.id}</div>
            <div className="col-span-4 text-bone text-sm md:text-base truncate">{r.name}</div>
            <div className="col-span-4 text-bone/60 text-xs md:text-sm truncate">{r.svc}</div>
            <div className="col-span-1 font-mono text-[11px] text-bone/50 tabular-nums">{r.t}</div>
            <div className="col-span-1 flex justify-end">
              <span className="h-2 w-2 rounded-full" style={{ background: statusColor[r.status] }} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between pt-3 border-t border-[var(--line)] font-mono text-[10px] uppercase tracking-[0.22em] text-bone/40">
        <span>стр. 1 / 14</span>
        <span>418 заявок</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Monorepo — древо проектов
// ─────────────────────────────────────────────────────────────
function MonorepoMockup({ accent }: { accent: string }) {
  const tree = [
    'apps/',
    '  client/        # Next.js — лидген + каталог',
    '  admin/         # Next.js — управление',
    '  server/        # NestJS API + Prisma',
    'packages/',
    '  ui/            # shared components',
    '  config/        # eslint · tsconfig · prisma',
    'docker-compose.yml',
    'nginx.conf',
  ];
  return (
    <div className="absolute inset-0 bg-graphite p-6 md:p-10 flex flex-col gap-4 font-mono text-xs md:text-sm">
      <div className="text-[10px] uppercase tracking-[0.22em] text-bone/50">
        monorepo · npm workspaces
      </div>
      <div className="flex flex-col gap-1.5">
        {tree.map((line, i) => {
          const indent = line.startsWith('  ') ? 'pl-6' : '';
          const isComment = line.includes('#');
          const [code, comment] = isComment ? line.split('#') : [line, ''];
          return (
            <div key={i} className={cn('flex items-baseline gap-3', indent)}>
              <span className="text-bone tabular-nums">{code}</span>
              {comment && <span className="text-bone/40">#{comment}</span>}
            </div>
          );
        })}
      </div>
      <div className="mt-auto flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-bone/50">
        <span style={{ color: accent }}>●</span>
        <span>3 apps · 2 packages · 1 db · 1 nginx</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Leads — конверсии
// ─────────────────────────────────────────────────────────────
function LeadsMockup({ accent }: { accent: string }) {
  const months = ['ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН', 'ИЮЛ', 'АВГ'];
  const values = [12, 18, 22, 28, 41, 38, 56, 71];
  const max = Math.max(...values);
  return (
    <div className="absolute inset-0 bg-graphite p-6 md:p-10 flex flex-col gap-5">
      <div className="flex items-baseline justify-between">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
          заявки · /месяц · с момента запуска
        </div>
        <div className="font-display text-3xl md:text-5xl text-bone leading-none">
          286
        </div>
      </div>

      <div className="flex items-end gap-2 md:gap-3 flex-1">
        {values.map((v, i) => (
          <div key={i} className="flex flex-col items-center gap-2 flex-1">
            <div className="relative w-full" style={{ height: '100%' }}>
              <div
                className="absolute bottom-0 left-0 right-0 rounded-sm"
                style={{
                  height: `${(v / max) * 100}%`,
                  background: i === values.length - 1 ? accent : 'rgba(242,240,235,0.3)',
                }}
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
              {months[i]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Docker — стек контейнеров
// ─────────────────────────────────────────────────────────────
function DockerMockup({ accent }: { accent: string }) {
  const containers = [
    { name: 'next-client', port: '3000', status: 'up · 2h' },
    { name: 'next-admin',  port: '3001', status: 'up · 2h' },
    { name: 'nest-api',    port: '4000', status: 'up · 2h' },
    { name: 'postgres',    port: '5432', status: 'healthy' },
    { name: 'redis',       port: '6379', status: 'healthy' },
    { name: 'nginx',       port: '80 · 443', status: 'up · 2h' },
  ];
  return (
    <div className="absolute inset-0 bg-graphite p-6 md:p-10 flex flex-col gap-4">
      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
        docker compose · service stack
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3 flex-1">
        {containers.map((c) => (
          <div key={c.name} className="rounded-sm border border-[var(--line)] p-3 md:p-4 flex flex-col gap-2 min-w-0">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
              <span className="font-mono text-xs text-bone truncate">{c.name}</span>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/40 tabular-nums">
              :{c.port}
            </div>
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-bone/30 mt-auto">
              {c.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Map — стилизованная карта
// ─────────────────────────────────────────────────────────────
function MapMockup({ accent }: { accent: string }) {
  const pins = [
    { x: 18, y: 28 }, { x: 32, y: 60 }, { x: 50, y: 38 }, { x: 65, y: 68 },
    { x: 78, y: 30 }, { x: 88, y: 56 }, { x: 22, y: 76 }, { x: 60, y: 22 },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#062019]">
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(70% 60% at 60% 40%, #0F3B2C 0%, #03110D 100%)' }}
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <defs>
          <pattern id="map-grid-2" width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M 8 0 L 0 0 0 8" fill="none" stroke="rgba(122,230,94,0.1)" strokeWidth="0.15" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#map-grid-2)" />
        {pins.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={1.6} fill={accent} />
            <circle cx={p.x} cy={p.y} r={3.2} fill="none" stroke={accent} strokeWidth="0.15" opacity="0.5" />
          </g>
        ))}
        {/* кластер */}
        <circle cx={42} cy={48} r={5.5} fill="rgba(122,230,94,0.18)" stroke="rgba(122,230,94,0.6)" strokeWidth="0.2" />
        <text x={42} y={49.6} textAnchor="middle" fill="#7AE65E" fontFamily="ui-monospace,monospace" fontSize="3" fontWeight="600">42</text>
      </svg>
      <div className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
        bbox = (42.4, 78.3) → (42.5, 78.5)
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Reservation (для паба/бара) — план зала со столиками + детали брони
// ─────────────────────────────────────────────────────────────
function ReservationMockup({ accent }: { accent: string }) {
  // Сетка зала. cap — вместимость, status: free/held/sel/full
  const tables = [
    // Бар-стойка (узкая полоса сверху)
    { x: 6,  y: 8,  w: 88, h: 8, label: 'BAR · 8',     cap: 8,  status: 'free' as const },
    // Кабинки
    { x: 6,  y: 26, w: 22, h: 18, label: '01 · 4', cap: 4, status: 'sel'  as const },
    { x: 32, y: 26, w: 22, h: 18, label: '02 · 4', cap: 4, status: 'held' as const },
    { x: 58, y: 26, w: 22, h: 18, label: '03 · 6', cap: 6, status: 'free' as const },
    { x: 84, y: 26, w: 12, h: 18, label: 'WC',     cap: 0, status: 'wc'   as const },
    // Основной зал
    { x: 6,  y: 50, w: 14, h: 14, label: '04 · 2', cap: 2, status: 'full' as const },
    { x: 24, y: 50, w: 14, h: 14, label: '05 · 2', cap: 2, status: 'free' as const },
    { x: 42, y: 50, w: 14, h: 14, label: '06 · 4', cap: 4, status: 'free' as const },
    { x: 60, y: 50, w: 14, h: 14, label: '07 · 4', cap: 4, status: 'held' as const },
    { x: 78, y: 50, w: 18, h: 14, label: '08 · 6', cap: 6, status: 'free' as const },
    { x: 6,  y: 70, w: 14, h: 14, label: '09 · 2', cap: 2, status: 'free' as const },
    { x: 24, y: 70, w: 14, h: 14, label: '10 · 2', cap: 2, status: 'free' as const },
    { x: 42, y: 70, w: 32, h: 14, label: '11 · 8', cap: 8, status: 'full' as const },
    { x: 78, y: 70, w: 18, h: 14, label: '12 · 6', cap: 6, status: 'free' as const },
  ];

  const colorFor = (s: typeof tables[number]['status']) => {
    if (s === 'sel')  return { fill: accent,                    stroke: accent,                    text: '#0A0A0A' };
    if (s === 'held') return { fill: 'rgba(255,197,66,0.15)',   stroke: 'rgba(255,197,66,0.7)',    text: 'rgba(255,197,66,1)' };
    if (s === 'full') return { fill: 'rgba(242,240,235,0.04)',  stroke: 'rgba(242,240,235,0.18)',  text: 'rgba(242,240,235,0.32)' };
    if (s === 'wc')   return { fill: 'rgba(242,240,235,0.04)',  stroke: 'rgba(242,240,235,0.18)',  text: 'rgba(242,240,235,0.5)' };
    return                  { fill: 'rgba(242,240,235,0.04)',  stroke: 'rgba(242,240,235,0.45)',  text: 'rgba(242,240,235,0.75)' };
  };

  return (
    <div className="absolute inset-0 bg-graphite p-5 md:p-7 grid grid-cols-12 gap-4 md:gap-5">
      {/* План зала */}
      <div className="col-span-12 md:col-span-8 flex flex-col gap-3 min-w-0">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
          план зала · сб · 19:30 · 4 гостя
        </div>
        <div className="relative flex-1 rounded-sm border border-[var(--line)] overflow-hidden bg-[#0E0E0D]">
          <svg viewBox="0 0 100 92" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            {/* Лёгкая сетка пола */}
            <defs>
              <pattern id="floor-grid" width="6" height="6" patternUnits="userSpaceOnUse">
                <path d="M 6 0 L 0 0 0 6" fill="none" stroke="rgba(242,240,235,0.04)" strokeWidth="0.2" />
              </pattern>
            </defs>
            <rect width="100" height="92" fill="url(#floor-grid)" />

            {tables.map((t, i) => {
              const c = colorFor(t.status);
              return (
                <g key={i}>
                  <rect
                    x={t.x} y={t.y} width={t.w} height={t.h}
                    rx={t.status === 'wc' ? 0.5 : 1}
                    fill={c.fill}
                    stroke={c.stroke}
                    strokeWidth="0.3"
                  />
                  <text
                    x={t.x + t.w / 2}
                    y={t.y + t.h / 2 + 1.4}
                    textAnchor="middle"
                    fill={c.text}
                    style={{ fontFamily: 'ui-monospace, monospace', fontSize: 2.6, letterSpacing: '0.1em' }}
                  >
                    {t.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        {/* Легенда */}
        <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[9px] uppercase tracking-[0.2em] text-bone/55">
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm" style={{ background: accent }} /> выбран</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm border" style={{ borderColor: 'rgba(255,197,66,0.7)', background: 'rgba(255,197,66,0.15)' }} /> hold</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm border border-bone/45 bg-bone/[0.04]" /> свободно</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm border border-bone/15 bg-bone/[0.02]" /> занято</span>
        </div>
      </div>

      {/* Сводка справа */}
      <div className="col-span-12 md:col-span-4 flex flex-col gap-3 md:gap-4 min-w-0">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
          сводка
        </div>
        <div className="space-y-3">
          {[
            { k: 'дата',       v: 'сб, 14 марта' },
            { k: 'время',      v: '19:30 — 22:00' },
            { k: 'гостей',     v: '4' },
            { k: 'столик',     v: '#01 · кабинка' },
            { k: 'статус',     v: 'pending → confirmed' },
          ].map((r) => (
            <div key={r.k} className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/45">{r.k}</span>
              <span className="text-bone text-xs md:text-sm tabular-nums truncate">{r.v}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto rounded-sm px-3 py-2 font-mono text-[10px] uppercase tracking-[0.22em]" style={{ background: accent, color: '#0A0A0A' }}>
          подтвердить бронь →
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Events — карточки афиши с countdown
// ─────────────────────────────────────────────────────────────
function EventsMockup({ accent }: { accent: string }) {
  const events = [
    { date: '07.03', dow: 'пт', title: 'Live · Kara Suu Trio',  type: 'concert', cap: '60 / 80' },
    { date: '14.03', dow: 'сб', title: 'Tasting · IPA из 4 пивоварен', type: 'tasting', cap: '12 / 16' },
    { date: '21.03', dow: 'сб', title: 'Quiz · Северная мифология',     type: 'quiz', cap: '24 / 40' },
    { date: '28.03', dow: 'сб', title: 'DJ Set · Cold Wave Night',     type: 'dj',   cap: '38 / 80' },
  ];
  const typeLabel: Record<string, string> = { concert: 'live', tasting: 'tasting', quiz: 'quiz', dj: 'DJ' };

  return (
    <div className="absolute inset-0 bg-graphite p-5 md:p-7 flex flex-col gap-4">
      <div className="flex items-baseline justify-between">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
          афиша · март
        </div>
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/40">
          ↻ ISR · 60s
        </div>
      </div>
      <div className="flex-1 flex flex-col divide-y divide-[var(--line)]">
        {events.map((e, i) => (
          <div key={i} className="grid grid-cols-12 gap-3 py-3 items-center">
            <div className="col-span-2 md:col-span-2 flex flex-col">
              <span className="font-display text-2xl md:text-3xl tabular-nums leading-none">{e.date}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/45 mt-1">{e.dow}</span>
            </div>
            <div className="col-span-7 md:col-span-7 flex items-baseline gap-3 min-w-0">
              <span
                className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.22em]"
                style={{ borderColor: accent, color: accent, border: '1px solid' }}
              >
                {typeLabel[e.type]}
              </span>
              <span className="text-bone text-sm md:text-base truncate">{e.title}</span>
            </div>
            <div className="col-span-3 md:col-span-3 text-right font-mono text-[10px] uppercase tracking-[0.22em] text-bone/55 tabular-nums">
              {e.cap}
            </div>
          </div>
        ))}
      </div>
      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/40 flex items-center justify-between pt-2 border-t border-[var(--line)]">
        <span>4 события · ближайшее через 2 дня</span>
        <span style={{ color: accent }}>● live</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Anti-spam — таблица лимитов
// ─────────────────────────────────────────────────────────────
function AntiSpamMockup({ accent }: { accent: string }) {
  const rules = [
    { rule: 'POSTS / IP / 24h',     limit: '3'   },
    { rule: 'POST cooldown',        limit: '30s' },
    { rule: 'COMMENT cooldown',     limit: '10s' },
    { rule: 'LIKE cooldown',        limit: '0.8s'},
    { rule: 'AUTO-DELETE < 3 likes',limit: '48h' },
    { rule: 'HIDE on reports',      limit: '5'   },
  ];
  return (
    <div className="absolute inset-0 bg-graphite p-6 md:p-10 flex flex-col gap-4 font-mono">
      <div className="text-[10px] uppercase tracking-[0.22em] text-bone/50">
        rate-limits · anti-spam
      </div>
      <div className="flex flex-col gap-2 md:gap-3 flex-1 justify-center">
        {rules.map((r) => (
          <div key={r.rule} className="grid grid-cols-12 gap-3 items-baseline">
            <div className="col-span-9 text-xs md:text-sm uppercase tracking-[0.18em] text-bone/85 truncate">
              {r.rule}
            </div>
            <div className="col-span-3 text-right text-base md:text-xl tabular-nums" style={{ color: accent }}>
              {r.limit}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
