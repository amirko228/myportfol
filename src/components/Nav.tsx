'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';
import { LocalTime } from './LocalTime';
import { getLenis } from '@/hooks/useLenis';
import { cn } from '@/lib/utils';

const links = [
  { href: '/#works',      label: 'Работы',      idx: '01' },
  { href: '/#about',      label: 'О себе',      idx: '02' },
  { href: '/#playground', label: 'Лаборатория', idx: '03' },
  { href: '/#contact',    label: 'Контакты',    idx: '04' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Стопаем скролл и Lenis при открытом мобильном меню
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = 'hidden';
    return () => {
      lenis?.start();
      document.body.style.overflow = '';
    };
  }, [open]);

  // Закрытие по Esc
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-[60] px-5 md:px-10 py-4 md:py-5 flex items-center justify-between transition-colors duration-600 ease-expo',
          scrolled || open ? 'bg-[var(--bg)]/65 backdrop-blur-md' : 'bg-transparent',
        )}
      >
        {/* Лого / монограмма */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="font-display text-2xl tracking-tighter"
        >
          <span className="italic">m</span>
          <span>/</span>
        </Link>

        {/* Десктоп-меню */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="link-underline group flex items-baseline gap-2 font-mono text-xs uppercase tracking-[0.18em]"
            >
              <span className="text-[var(--muted)] tabular-nums">{l.idx}</span>
              <span>{l.label}</span>
            </Link>
          ))}
        </nav>

        {/* Правая колонка */}
        <div className="flex items-center gap-3 md:gap-4">
          <LocalTime className="hidden md:flex" label="Кыргызстан" tz="Asia/Bishkek" />
          <ThemeToggle />
          <button
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="md:hidden h-10 w-10 grid place-items-center"
          >
            <span className="block h-px w-5 bg-current relative">
              <span className={cn(
                'absolute left-0 right-0 h-px bg-current transition-transform duration-500 ease-expo',
                open ? 'top-0 rotate-45' : '-top-2',
              )} />
              <span className={cn(
                'absolute left-0 right-0 h-px bg-current transition-transform duration-500 ease-expo',
                open ? 'top-0 -rotate-45' : 'top-2',
              )} />
            </span>
          </button>
        </div>
      </header>

      {/* Мобильный оверлей: рендерим целиком только когда открыт, чтобы не висел в DOM с pointer-events */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-overlay"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{    clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-50 md:hidden flex flex-col bg-[var(--bg)]"
            // bg-ink бы дал цвет под grain через blend-mode; ставим CSS-переменной чтобы тема респектилась
          >
            {/* Закрашиваем фон ещё раз непрозрачным слоем поверх grain — иначе при mix-blend-overlay
                на чистом монохроме просвечивают фиолетовые полосы */}
            <div className="absolute inset-0 bg-[var(--bg)] -z-10" aria-hidden />

            <div className="flex flex-col h-full pt-[72px] pb-8 px-5">
              {/* Лейбл секции */}
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--muted)] py-3 border-b border-[var(--line)]">
                навигация
              </div>

              {/* Пункты меню */}
              <nav className="flex-1 flex flex-col justify-center divide-y divide-[var(--line)]">
                {links.map((l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0,  opacity: 1 }}
                    transition={{
                      delay: 0.18 + i * 0.06,
                      duration: 0.7,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-5 group"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)] tabular-nums w-6">
                          {l.idx}
                        </span>
                        <span className="font-display tracking-tightest leading-none text-[clamp(2.5rem,11vw,4.5rem)]">
                          {l.label}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className="font-mono text-acid text-lg group-active:translate-x-1 transition-transform"
                      >
                        →
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Подвал меню — локальное время и регион */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="border-t border-[var(--line)] pt-4 flex items-center justify-between"
              >
                <LocalTime label="Кыргызстан" tz="Asia/Bishkek" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--muted)]">
                  KG · 2026
                </span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
