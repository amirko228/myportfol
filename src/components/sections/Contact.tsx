'use client';

import { useState } from 'react';
import { MagneticButton } from '../MagneticButton';
import { SplitTextReveal } from '../SplitTextReveal';
import { Marquee } from '../Marquee';
import { ContactForm } from '../ContactForm';

export function Contact() {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <>
      <section
        id="contact"
        className="relative px-6 py-24 md:px-10 md:py-40 border-t border-[var(--line)] overflow-hidden"
      >
        <div className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)] mb-8 md:mb-10">
          [ 05 ] Контакт
        </div>

        {/* Гигантский заголовок */}
        <h2 className="font-display tracking-tightest leading-[0.86]">
          <SplitTextReveal as="span" className="block text-[clamp(3.5rem,16vw,18rem)]" by="word" stagger={0.06}>
            Давай
          </SplitTextReveal>
          <SplitTextReveal as="span" className="block text-[clamp(3.5rem,16vw,18rem)] italic text-acid" by="word" stagger={0.06} delay={0.1}>
            поговорим.
          </SplitTextReveal>
        </h2>

        {/* CTA + окно для проектов */}
        <div className="mt-14 md:mt-20 grid grid-cols-12 gap-4 md:gap-6 items-end">
          <div className="col-span-12 md:col-span-7 flex flex-col gap-5 md:gap-6">
            <p className="max-w-[44ch] text-[var(--muted)] leading-relaxed text-base md:text-lg">
              Расскажите о проекте — пара минут на форму, и я отвечу в течение суток.
              Подойдёт всё: лендинг, full-stack платформа, Telegram-бот, админка, моушн.
            </p>

            <MagneticButton
              cursorLabel="заявка"
              onClick={() => setFormOpen(true)}
              className="rounded-full bg-bone text-ink px-8 md:px-10 py-4 md:py-5 font-mono text-xs md:text-sm uppercase tracking-[0.22em] hover:bg-acid hover:text-bone transition-colors w-full sm:w-auto"
              strength={0.45}
            >
              <span className="magnetic-target">Начать проект →</span>
            </MagneticButton>
          </div>

          <div className="col-span-12 md:col-span-5 flex flex-col gap-2 md:items-end">
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
              Окно для проектов
            </div>
            <div className="font-display text-3xl md:text-5xl leading-none md:text-right">
              <span className="italic">Q3 — Q4&nbsp;</span>
              <span className="text-acid">2026</span>
            </div>
          </div>
        </div>

        {/* Финальная marquee */}
        <div className="mt-16 md:mt-24 -mx-6 md:-mx-10">
          <Marquee speed="slow">
            <div className="flex items-center gap-8 md:gap-12 font-display text-[clamp(3rem,12vw,14rem)] italic leading-none whitespace-nowrap">
              <span>let's build something —</span>
              <span className="text-acid">that hurts.&nbsp;</span>
              <span>let's build something —</span>
              <span className="text-acid">that hurts.&nbsp;</span>
            </div>
          </Marquee>
        </div>
      </section>

      <ContactForm open={formOpen} onClose={() => setFormOpen(false)} />
    </>
  );
}
