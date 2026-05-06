'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { getLenis } from '@/hooks/useLenis';
import { cn } from '@/lib/utils';

const FormSchema = z.object({
  name:    z.string().trim().min(2, 'мин. 2 символа').max(80),
  contact: z.string().trim().min(3, 'оставьте контакт').max(120),
  budget:  z.enum(['<500', '500-1500', '1500-5000', '5000+'], {
    errorMap: () => ({ message: 'выберите бюджет' }),
  }),
  message: z.string().trim().min(10, 'мин. 10 символов').max(2000),
  // honeypot
  website: z.string().max(0).optional(),
});
type FormVals = z.infer<typeof FormSchema>;

const budgets: { value: FormVals['budget']; label: string }[] = [
  { value: '<500',      label: 'до $500' },
  { value: '500-1500',  label: '$500 — $1500' },
  { value: '1500-5000', label: '$1500 — $5000' },
  { value: '5000+',     label: '$5000+' },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export function ContactForm({ open, onClose }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const firstFieldRef = useRef<HTMLInputElement | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid, touchedFields },
    watch,
    setValue,
  } = useForm<FormVals>({
    resolver: zodResolver(FormSchema),
    mode: 'onTouched',
    defaultValues: { name: '', contact: '', message: '', website: '', budget: undefined as any },
  });

  const selectedBudget = watch('budget');

  // Скролл и Lenis при открытии. На iOS Safari overflow:hidden не блокирует
  // touch-скролл; надёжно — position:fixed body с сохранением scrollY.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();

    const scrollY = window.scrollY;
    const body = document.body;
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';

    // Фокус на первом поле через rAF (после анимации появления)
    const t = setTimeout(() => firstFieldRef.current?.focus(), 350);

    return () => {
      lenis?.start();
      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      body.style.width = '';
      window.scrollTo(0, scrollY);
      clearTimeout(t);
    };
  }, [open]);

  // Закрытие по Esc
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const close = () => {
    onClose();
    // Если заявка ушла — сбрасываем форму после закрытия
    if (status === 'success') {
      setTimeout(() => {
        reset();
        setStatus('idle');
      }, 500);
    }
  };

  const onSubmit = async (data: FormVals) => {
    setStatus('sending');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const j = await res.json().catch(() => null);
      if (!res.ok || !j?.ok) {
        setStatus('error');
        setErrorMsg(j?.error === 'too-many-requests'
          ? 'Слишком много заявок. Попробуйте через минуту.'
          : 'Не получилось отправить. Попробуйте ещё раз.');
        return;
      }
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMsg('Сеть недоступна. Попробуйте ещё раз.');
    }
  };

  const { ref: nameRef, ...nameProps } = register('name');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-stretch md:items-center md:justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          aria-modal
          role="dialog"
          aria-labelledby="contact-form-title"
        >
          {/* Backdrop */}
          <button
            aria-label="Закрыть"
            onClick={close}
            className="absolute inset-0 bg-ink/85 backdrop-blur-sm"
            tabIndex={-1}
          />

          {/* Panel */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0,  opacity: 1 }}
            exit={{    y: 40, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full md:max-w-3xl md:rounded-sm bg-graphite border border-[var(--line)] flex flex-col max-h-[100svh] md:max-h-[88vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 md:px-10 py-5 border-b border-[var(--line)] shrink-0">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
                  / новая заявка
                </div>
                <h3 id="contact-form-title" className="font-display text-2xl md:text-3xl tracking-tightest mt-0.5">
                  Расскажите о проекте
                </h3>
              </div>
              <button
                onClick={close}
                aria-label="Закрыть форму"
                className="grid h-10 w-10 place-items-center text-bone hover:text-acid transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                  <path d="M2 2 L16 16 M16 2 L2 16" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>

            {/* Body */}
            {status === 'success' ? (
              <SuccessState onClose={close} />
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="flex-1 min-h-0 flex flex-col"
              >
                {/* Скроллируемая зона полей. min-h-0 нужен для корректной работы scroll
                    внутри flex-col panel. data-lenis-prevent + touch-action даёт iOS
                    нативный скролл и отключает Lenis-захват жестов. */}
                <div
                  data-lenis-prevent
                  className="flex-1 min-h-0 overflow-y-auto px-5 md:px-10 py-6 md:py-8 flex flex-col gap-5 md:gap-6"
                  style={{
                    WebkitOverflowScrolling: 'touch',
                    overscrollBehavior: 'contain',
                    touchAction: 'pan-y',
                  }}
                >
                  {/* Honeypot — невидимое поле для ботов */}
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    className="absolute left-[-9999px] top-[-9999px]"
                    aria-hidden
                    {...register('website')}
                  />

                  <Field
                    label="Имя"
                    hint="как к вам обращаться"
                    error={touchedFields.name ? errors.name?.message : undefined}
                  >
                    <input
                      {...nameProps}
                      ref={(el) => { nameRef(el); firstFieldRef.current = el; }}
                      type="text"
                      placeholder="Бакыт, Анна, Иван…"
                      className={inputCls(!!errors.name && !!touchedFields.name)}
                    />
                  </Field>

                  <Field
                    label="Контакт"
                    hint="telegram / whatsapp / телефон / почта"
                    error={touchedFields.contact ? errors.contact?.message : undefined}
                  >
                    <input
                      {...register('contact')}
                      type="text"
                      placeholder="@username · +996 700 12 34 56 · you@mail.com"
                      className={inputCls(!!errors.contact && !!touchedFields.contact)}
                    />
                  </Field>

                  <Field
                    label="Бюджет"
                    hint="ориентировочно, в долларах"
                    error={errors.budget?.message}
                  >
                    <div className="flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <button
                          type="button"
                          key={b.value}
                          onClick={() => setValue('budget', b.value, { shouldValidate: true, shouldTouch: true })}
                          className={cn(
                            'rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors',
                            selectedBudget === b.value
                              ? 'border-acid bg-acid text-ink'
                              : 'border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)]',
                          )}
                        >
                          {b.label}
                        </button>
                      ))}
                    </div>
                  </Field>

                  <Field
                    label="Что нужно сделать"
                    hint="как можно конкретнее: задачи, сроки, ссылки"
                    error={touchedFields.message ? errors.message?.message : undefined}
                  >
                    <textarea
                      {...register('message')}
                      rows={5}
                      placeholder="Лендинг для салона, нужно бронирование онлайн, дедлайн — конец месяца. Пример референса: …"
                      className={cn(inputCls(!!errors.message && !!touchedFields.message), 'min-h-[140px] resize-y')}
                    />
                  </Field>

                  {errorMsg && (
                    <div className="rounded-sm border border-acid/40 bg-acid/10 px-4 py-3 font-mono text-xs text-acid">
                      {errorMsg}
                    </div>
                  )}
                </div>

                {/* Sticky footer — кнопка отправки всегда видна, не уезжает вместе со скроллом */}
                <div className="shrink-0 flex flex-col-reverse md:flex-row md:items-center justify-between gap-3 md:gap-4 px-6 md:px-10 py-4 md:py-5 border-t border-[var(--line)] bg-graphite">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
                    отвечу в течение суток
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'sending' || !isValid}
                    className={cn(
                      'rounded-full px-7 md:px-8 py-3 md:py-3.5 font-mono text-xs uppercase tracking-[0.22em] transition-all w-full md:w-auto',
                      status === 'sending'
                        ? 'bg-bone/40 text-ink cursor-progress'
                        : isValid
                          ? 'bg-bone text-ink hover:bg-acid hover:text-bone'
                          : 'bg-bone/20 text-bone/40 cursor-not-allowed',
                    )}
                  >
                    {status === 'sending' ? 'отправляю…' : 'Отправить заявку →'}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const inputCls = (hasError: boolean) =>
  cn(
    'w-full !bg-transparent border-x-0 border-t-0 border-b rounded-none px-0 py-3 font-sans text-base md:text-lg text-bone placeholder:text-bone/30 outline-none transition-colors',
    'focus:!bg-transparent appearance-none',
    hasError ? 'border-acid' : 'border-[var(--line)] focus:border-bone',
  );

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      {/* На мобиле label слева, hint/error снизу следующей строкой —
          иначе на узком экране подсказка наезжает на label. */}
      <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 md:gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
          {label}
        </span>
        {hint && !error && (
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]/60 md:text-right">
            {hint}
          </span>
        )}
        {error && (
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-acid md:text-right">
            {error}
          </span>
        )}
      </div>
      {children}
    </label>
  );
}

function SuccessState({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex-1 px-6 md:px-10 py-12 md:py-20 flex flex-col items-center text-center gap-6 md:gap-8">
      <div className="grid h-16 w-16 place-items-center rounded-full bg-acid">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
          <path
            d="M5 12 L10 17 L19 7"
            stroke="#0A0A0A"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h4 className="font-display text-3xl md:text-5xl tracking-tightest leading-[0.9]">
        Заявка <span className="italic text-acid">отправлена</span>
      </h4>
      <p className="max-w-[42ch] text-[var(--muted)] leading-relaxed">
        Получил ваше сообщение в Telegram. Отвечу в течение суток — обычно намного быстрее.
      </p>
      <button
        onClick={onClose}
        className="rounded-full border border-bone/40 px-6 py-3 font-mono text-xs uppercase tracking-[0.22em] hover:border-bone hover:bg-bone hover:text-ink transition-colors"
      >
        Закрыть
      </button>
    </div>
  );
}
