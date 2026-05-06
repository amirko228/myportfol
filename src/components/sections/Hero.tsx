'use client';

import { Marquee } from '../Marquee';
import { SplitTextReveal } from '../SplitTextReveal';
import { LocalTime } from '../LocalTime';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

// Three.js сцена — динамически, чтобы не лезть в SSR
const HeroScene = dynamic(
  () => import('../three/HeroScene').then((m) => m.HeroScene),
  { ssr: false },
);

interface HeroProps {
  /** Если true — монтируем Three.js сцену. Передаётся из page.tsx после прелоадера. */
  ready?: boolean;
}

const tags = [
  'Creative Developer',
  'WebGL · Shaders',
  'Three.js',
  'Motion Design',
  'Design Engineering',
  'Awwwards Sites',
  'Interactive 3D',
  'Front-end',
];

export function Hero({ ready = true }: HeroProps) {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Three.js сцена — фоном, монтируется только после прелоадера */}
      {ready && <HeroScene />}

      {/* Декоративные мета-метки в углах — скрыты на узких мобильных, чтобы не наезжать на заголовок */}
      <div className="hidden sm:block absolute top-20 md:top-24 left-6 md:left-10 z-10 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
        <div>[ folio · 2026 ]</div>
        <div>кыргызстан · KG</div>
      </div>
      <div className="hidden md:block absolute top-24 right-6 md:right-10 z-10 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)] text-right">
        <div>v0.1 · stable</div>
        <div>built with too much coffee</div>
      </div>

      {/* Главный заголовок — асимметрично, рваной сеткой */}
      <div className="relative z-10 grid min-h-[100svh] grid-cols-12 gap-y-8 px-6 pt-28 pb-28 md:px-10 md:pt-32 md:pb-32">
        {/* Левая часть: огромное имя.
            Размер подобран так, чтобы самое длинное слово ("Кыргызстана") уверенно
            помещалось на любом viewport: clamp(3rem, 11vw, 11rem). На 4K не вылетает,
            на мобиле читается. */}
        <div className="col-span-12 flex flex-col justify-center">
          <SplitTextReveal
            as="h1"
            className="text-[clamp(3rem,11vw,11rem)] leading-[0.92] font-display"
            by="word" stagger={0.08} start="mount" delay={0.4}
          >
            Creative
          </SplitTextReveal>

          <SplitTextReveal
            as="h1"
            className="text-[clamp(3rem,11vw,11rem)] leading-[0.92] font-display italic text-acid -mt-1 md:-mt-2"
            by="word" stagger={0.08} start="mount" delay={0.65}
          >
            Developer
          </SplitTextReveal>

          <SplitTextReveal
            as="h1"
            className="text-[clamp(3rem,11vw,11rem)] leading-[0.92] font-display -mt-1 md:-mt-2"
            by="word" stagger={0.08} start="mount" delay={0.9}
          >
            из Кыргызстана.
          </SplitTextReveal>
        </div>

        {/* Описание + локальное время — отдельной строкой ПОД заголовком (не сбоку).
            Так заголовок не наезжает на мета-блок и хорошо дышит. */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-12 md:col-start-7 md:col-span-6 flex flex-col gap-5 md:items-end mt-8 md:mt-12"
        >
          <p className="max-w-[44ch] font-sans text-[var(--muted)] md:text-right text-base md:text-lg leading-relaxed">
            Делаю production-сайты, Telegram-боты и админ-панели для студий и брендов Кыргызстана и СНГ.
            Next.js, NestJS, Prisma — и всё, что нужно, чтобы это жило в проде.
          </p>
          <LocalTime label="Кыргызстан" tz="Asia/Bishkek" />
        </motion.div>
      </div>

      {/* Marquee-лента ролей — внизу, бесконечная */}
      <div className="absolute bottom-10 md:bottom-12 left-0 right-0 z-10 border-y border-[var(--line)] py-3 md:py-4 bg-[var(--bg)]/40 backdrop-blur-sm">
        <Marquee
          itemClassName="gap-8 md:gap-12 pr-8 md:pr-12"
          separator={<span className="px-8 md:px-12 text-acid" aria-hidden>✺</span>}
        >
          <div className="flex gap-8 md:gap-12 font-display text-xl md:text-3xl lg:text-4xl whitespace-nowrap">
            {tags.map((t, i) => (
              <span key={i} className={i % 2 === 0 ? '' : 'italic text-[var(--muted)]'}>
                {t}
              </span>
            ))}
          </div>
        </Marquee>
      </div>

      {/* Скролл-индикатор — скрыт на мобиле, чтобы не конфликтовал с marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="hidden md:flex absolute bottom-2 left-1/2 -translate-x-1/2 z-10 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--muted)] flex-col items-center gap-2"
      >
        <span>Прокрути</span>
        <motion.span
          className="block h-3 w-px bg-current"
          animate={{ scaleY: [0, 1, 0], originY: [0, 0, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
