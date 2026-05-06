import { NextResponse } from 'next/server';
import { z } from 'zod';

export const runtime = 'nodejs';

// Валидация на сервере (клиентская — в форме). На сервере дублируем,
// чтобы не доверять клиенту.
const ContactSchema = z.object({
  name:      z.string().trim().min(2, 'мин. 2 символа').max(80),
  contact:   z.string().trim().min(3, 'оставьте контакт').max(120),
  budget:    z.enum(['<500', '500-1500', '1500-5000', '5000+']),
  message:   z.string().trim().min(10, 'мин. 10 символов').max(2000),
  // honeypot — невидимое поле; боты заполняют, люди — нет
  website:   z.string().max(0).optional(),
});

type Payload = z.infer<typeof ContactSchema>;

const budgetLabel: Record<Payload['budget'], string> = {
  '<500':      'до $500',
  '500-1500':  '$500 — $1500',
  '1500-5000': '$1500 — $5000',
  '5000+':     '$5000+',
};

// Простейший in-memory rate-limit. Для прода стоит подменить на Redis
// или Upstash, но для портфолио хватает per-process.
const recent = new Map<string, number>();
const RL_WINDOW = 60_000; // 1 минута
const RL_MAX    = 3;

function rateLimit(key: string) {
  const now = Date.now();
  // чистим старые
  for (const [k, t] of recent) {
    if (now - t > RL_WINDOW) recent.delete(k);
  }
  const entries = [...recent.entries()].filter(([k]) => k.startsWith(key));
  if (entries.length >= RL_MAX) return false;
  recent.set(`${key}:${now}`, now);
  return true;
}

function escape(s: string) {
  // экранируем только безопасные ключевые символы для MarkdownV2
  return s.replace(/([\\_*\[\]()~`>#+\-=|{}.!])/g, '\\$1');
}

export async function POST(req: Request) {
  // IP — для rate-limit
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    req.headers.get('x-real-ip') ||
    'anon';

  if (!rateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: 'too-many-requests' },
      { status: 429 },
    );
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid-json' }, { status: 400 });
  }

  const parsed = ContactSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'validation', issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  // Honeypot: если заполнено — тихо принимаем и не шлём
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const { name, contact, budget, message } = parsed.data;
  const token  = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  // Если бот не сконфигурен — логируем и возвращаем "ок", чтобы dev-форма работала.
  if (!token || !chatId) {
    console.warn('[contact] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID не заданы. Заявка:');
    console.warn({ name, contact, budget, message, ip });
    return NextResponse.json({ ok: true, dev: true });
  }

  // Отправка в Telegram
  const text =
    `*Новая заявка с folio*\n\n` +
    `*Имя:* ${escape(name)}\n` +
    `*Контакт:* ${escape(contact)}\n` +
    `*Бюджет:* ${escape(budgetLabel[budget])}\n\n` +
    `*Сообщение:*\n${escape(message)}\n\n` +
    `_ip:_ \`${escape(ip)}\` · _ts:_ \`${escape(new Date().toISOString())}\``;

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'MarkdownV2',
        disable_web_page_preview: true,
      }),
    });

    if (!res.ok) {
      const j = await res.json().catch(() => null);
      console.error('[contact] Telegram error:', res.status, j);
      return NextResponse.json({ ok: false, error: 'telegram' }, { status: 502 });
    }
  } catch (e) {
    console.error('[contact] fetch failed:', e);
    return NextResponse.json({ ok: false, error: 'network' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
