# m/folio — creative developer portfolio

Портфолио уровня Awwwards SOTD / FWA. Next.js 14 + TypeScript, Three.js + кастомные GLSL-шейдеры, GSAP + ScrollTrigger, Framer Motion, Lenis smooth scroll.

> Референсы: [shredbx](https://shredbx.com), [igloo.inc](https://igloo.inc), [active-theory](https://active-theory.com), [lusion](https://lusion.co), [oddstudio](https://oddstudio.co).

## Что внутри

```
src/
├─ app/                          # Next.js App Router
│  ├─ layout.tsx                 # шрифты, провайдеры, метатеги
│  ├─ page.tsx                   # главная (Hero, About, Works, Skills, Playground, Contact)
│  ├─ globals.css                # дизайн-токены + утилиты
│  ├─ not-found.tsx              # кастомный 404 с шейдером
│  ├─ robots.ts / sitemap.ts     # SEO
│  └─ work/[slug]/page.tsx       # кейс-страница с longread
├─ components/
│  ├─ providers/                 # Theme, Cursor, Lenis runner
│  ├─ sections/                  # Hero, About, Works, Skills, Playground, Contact
│  ├─ three/                     # R3F: HeroScene, DistortedSphere
│  ├─ Cursor.tsx                 # реактивный курсор (default / link / image / view / text)
│  ├─ DistortionImage.tsx        # картинка с GLSL hover-distortion (RGB shift + ripple)
│  ├─ Marquee.tsx                # бесконечная лента
│  ├─ MagneticButton.tsx         # magnetic effect
│  ├─ SplitTextReveal.tsx        # самодельный SplitText reveal
│  ├─ Counter.tsx                # tween-счётчик при попадании в viewport
│  ├─ CaseStudy.tsx              # рендер кейса
│  ├─ PageTransition.tsx         # переходы между страницами
│  ├─ Nav.tsx / Footer.tsx / ThemeToggle.tsx / LocalTime.tsx / Preloader.tsx
├─ hooks/
│  ├─ useLenis.ts                # глобальный Lenis-инстанс
│  ├─ useScrollReveal.ts         # GSAP/ScrollTrigger reveal
│  ├─ useMagnetic.ts             # magnetic-эффект для CTA
│  └─ useReducedMotion.ts
├─ context/
│  ├─ CursorContext.tsx
│  └─ ThemeContext.tsx
├─ shaders/
│  ├─ noise.glsl.ts              # 3D simplex noise (Ashima)
│  ├─ distortedSphere.ts         # vertex/fragment для hero-сферы
│  ├─ imageDistortion.ts         # ripple + RGB shift на ховер
│  └─ backgroundPlane.ts         # фоновый шум-флоу
├─ data/projects.ts              # список кейсов (slug, обложка, longread)
├─ styles/fonts.ts               # next/font: Instrument Serif (display), Inter, JetBrains Mono
└─ lib/utils.ts                  # cn / lerp / map / clamp
```

## Дизайн-принципы

- **Тайпографика — герой.** Дисплейный шрифт через `clamp()` вплоть до `20vw`. Контрастный курсивный антиква (Instrument Serif как стэндин для Migra/PP Editorial New) + sans + mono.
- **Палитра.** Монохром (off-white `#F2F0EB` или near-black `#0A0A0A`) + один акцент `#E63A1F` (vermillion). Никаких градиентов «AI».
- **Сетка.** Асимметричная, рваная. Текст залезает на изображения, элементы выходят за viewport.
- **Курсор.** 6 состояний: `default / hover-link / hover-image / hover-text / hover-view / hover-drag`. На ссылках — magnetic.
- **Изображения.** Каждая — через `DistortionImage`: SSR-friendly `next/image` снизу, на ховер сверху включается WebGL-канвас с RGB-shift + ripple-шейдером.
- **Скролл.** Lenis глобально, ScrollTrigger подписан на его события. SplitText reveal на словах, clip-path reveal на изображениях, parallax в кейсах.

## GLSL-стек

- **`shaders/noise.glsl.ts`** — каноничный 3D simplex noise (Ashima/McEwan, MIT).
- **`shaders/distortedSphere.ts`** — vertex displacement по нормали (двухслойный шум + реакция на курсор + scroll), fragment с fresnel rim в акцентном цвете.
- **`shaders/imageDistortion.ts`** — ripple от точки курсора + RGB-shift на ховере.
- **`shaders/backgroundPlane.ts`** — фон-флоу с радиальным "тяготением" к курсору.
- В `Playground.tsx` — три самостоятельных мини-демо: fluid noise, particle field (6k точек), animated voronoi cells.

## Производительность

- На мобиле сцены упрощаются: меньше DPR (`[1, 1.4]`), меньше displacement, меньше сегментов в icosahedron.
- Прелоадер блокирует Lenis, чтобы вход не мигал.
- `prefers-reduced-motion` респектится: курсор отключается, GSAP/Lenis не стартуют, grain снимается.
- next/image с AVIF/WebP, lazy.
- Шейдеры импортятся как template strings — webpack-loader не используется в рантайме.

## SEO / Acc

- Метатеги, OG, Twitter card в `layout.tsx`.
- `robots.ts` + `sitemap.ts` (App Router metadata routes).
- `lang="ru"`, semantic landmarks (`<header>`, `<main>`, `<footer>`, `<article>`, `<section>`).
- Контраст соблюдён в обеих темах. Toggle в `Nav` — кнопка с `aria-label`.

## Запуск

```bash
# 1) Зависимости
npm install

# 2) Дев-сервер
npm run dev
# → http://localhost:3000

# 3) Прод-билд + старт
npm run build
npm start

# 4) Type-check без билда
npm run type-check
```

Node ≥ 18.17. Если у вас Windows + OneDrive путь с пробелами — собирайте через `cmd.exe`/`PowerShell`, не через `bash` (next/swc иногда подвисает на git-bash в OneDrive).

## Форма заявки → Telegram

Кнопка «Начать проект» в секции Contact открывает форму (имя, контакт, бюджет, описание). Заявка через `POST /api/contact` уходит в твой Telegram-бот.

**Настройка:**
1. Создай бота через [@BotFather](https://t.me/BotFather) → `/newbot` → получи токен.
2. Узнай `chat_id`:
   - напиши боту `/start`
   - открой `https://api.telegram.org/bot<TOKEN>/getUpdates`
   - в JSON-ответе `message.chat.id` — твой ID.
3. Скопируй `.env.local.example` → `.env.local`, подставь значения.
4. Перезапусти `npm run dev`.

Если переменные не заданы — форма работает в dev-режиме: заявка пишется в консоль сервера, в Telegram не уходит. Это удобно для локальной разработки без реального бота.

Защита от спама:
- in-memory rate-limit: 3 заявки на IP в минуту
- honeypot-поле `website` (невидимое для людей, ловит ботов)
- серверная Zod-валидация дублирует клиентскую

В проде in-memory rate-limit лучше заменить на Upstash Redis или похожее.

## База данных

В этой версии БД не используется — всё статично, проекты лежат в `src/data/projects.ts` (4 кейса, `generateStaticParams` соберёт их статически на билде).

Если позже понадобится PostgreSQL (например, для CMS-кейсов или формы контакта), поднимаем через docker:

```bash
docker run --name myportfol-db \
  -e POSTGRES_PASSWORD=portfol \
  -e POSTGRES_USER=portfol \
  -e POSTGRES_DB=portfol \
  -p 5432:5432 -d postgres:16
```

И добавляем `DATABASE_URL=postgresql://portfol:portfol@localhost:5432/portfol` в `.env.local`.

## Что заменить перед продом

- **Шрифты.** Instrument Serif → лицензионный PP Neue Montreal / Migra / Editorial New через `@font-face` в `globals.css`.
- **Картинки.** `picsum.photos` плейсхолдеры → реальные кадры в `public/images/works/<slug>/`.
- **Видео-превью.** `project.video` пока не используется — добавляем `<video autoplay muted loop>` в `WorkItem` поверх изображения.
- **`metadataBase`** в `app/layout.tsx` → ваш домен.
- **`og.jpg`** в `public/` → 1200×630, статичный кадр.

## Лицензия

Личный проект. Шрифты Google Fonts по их лицензиям. Шейдер simplex noise — MIT (Ashima Arts / Stefan Gustavson).
