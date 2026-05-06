export interface CaseSection {
  heading: string;
  body: string;
  /** Если задано — внутри секции рисуется собственная иллюстрация. */
  illustration?: 'booking' | 'admin' | 'monorepo' | 'leads' | 'docker' | 'map' | 'antispam';
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  year: number;
  /** Тех-стек, ключевыми тегами */
  tags: string[];
  /** Короткое описание для главной */
  description: string;
  /** Цвет акцента под этот кейс */
  accent: string;
  /** Дополнительные мета-поля для кейс-страницы */
  role: string;
  duration: string;
  /** Длинный лонгрид кейса */
  longread: {
    intro: string;
    sections: CaseSection[];
    nextSlug?: string;
  };
}

export const projects: Project[] = [
  {
    slug: 'mira-beauty',
    title: 'Mira Beauty',
    client: 'Mira Beauty Studio · Кыргызстан',
    year: 2025,
    role: 'Full-stack · Design Engineering',
    duration: '6 недель',
    tags: ['Next.js 15', 'Prisma · Postgres', 'NextAuth', 'GSAP · Lenis', 'next-intl'],
    description:
      'Премиум-платформа бьюти-салона: лендинг с анимациями, онлайн-запись с расчётом свободных слотов, личный кабинет клиента и админка для мастеров.',
    accent: '#E63A1F',
    longread: {
      intro:
        'Студии нужен был не просто сайт-визитка, а инструмент: чтобы клиент сам выбирал мастера, услугу и время — без созвонов и WhatsApp-флуда. Параллельно — лендинг, по которому отличишь "очередной салон" от премиума с первой секунды.',
      sections: [
        {
          heading: 'Бронирование',
          body:
            'Booking-визард: услуга → мастер → дата/слот → подтверждение. Расчёт свободных слотов на лету учитывает длительность услуги, перерывы и индивидуальный график мастера. Состояние держит Zustand, валидация — Zod, формы — RHF.',
          illustration: 'booking',
        },
        {
          heading: 'Личный кабинет и админка',
          body:
            'Для клиента — история, отмена и перенос, повторный заказ в один клик. Для салона — расписание, статусы, отметка прихода, заметки по клиенту. NextAuth v5 + credentials, готов к OAuth и magic-link.',
          illustration: 'admin',
        },
        {
          heading: 'Производительность · мульти-язык',
          body:
            'Lenis + GSAP-skeleton’ы для плавности, Server Components — для SEO лендинга. Локализация RU / KG / EN через next-intl: строки в JSON, контент в БД с полем locale. Docker-compose поднимает postgres + redis + adminer одной командой.',
          illustration: 'docker',
        },
      ],
      nextSlug: 'jelez-beton',
    },
  },

  {
    slug: 'jelez-beton',
    title: 'Jelez Beton',
    client: 'Производитель ЖБИ · Кыргызстан',
    year: 2025,
    role: 'Архитектура · Full-stack',
    duration: '8 недель',
    tags: ['Monorepo', 'NestJS · Prisma', 'JWT', 'Next.js · Admin', 'Docker · Nginx'],
    description:
      'Production monorepo для производителя железобетонных изделий: клиентский сайт с лидогенерацией и каталогом, NestJS API, отдельная админ-панель.',
    accent: '#9AA0A6',
    longread: {
      intro:
        'Завод хотел уйти с Excel-таблиц и чатов. Я собрал monorepo, в котором живут три приложения: клиент, админ и сервер — с общими типами и одной prisma-схемой.',
      sections: [
        {
          heading: 'Каталог · лидогенерация',
          body:
            'Каталог продукции с фильтром по типам ЖБИ, расчёт грубой стоимости заказа, форма заявки. Каждая заявка падает в админку и улетает в Telegram-чат отдела продаж — менеджер видит её до того, как клиент закроет вкладку.',
          illustration: 'leads',
        },
        {
          heading: 'Админ-панель',
          body:
            'Управление товарами, заявками, статусами, прайсом. Доступ через JWT, разделение по ролям. История изменений товара, мягкое удаление. Отдельный Next.js-app, чтобы клиентский бандл не тащил админку.',
          illustration: 'admin',
        },
        {
          heading: 'Инфраструктура',
          body:
            'Docker Compose: postgres + nginx + три приложения. Multi-stage build, non-root контейнеры, healthchecks. Nginx раздаёт статику и проксирует API под одним доменом.',
          illustration: 'monorepo',
        },
      ],
      nextSlug: 'trashmap',
    },
  },

  {
    slug: 'trashmap',
    title: 'TrashMap',
    client: 'Социальный пет-проект',
    year: 2025,
    role: 'Идея · Продукт · Код',
    duration: '3 недели',
    tags: ['Next.js', 'Leaflet · OSM', 'Geo-clusters', 'Anti-spam', 'Realtime'],
    description:
      'Соцсеть на карте: пользователи лепят короткие сообщения к точкам мира. Кластеризация, лайки, комментарии, тонкий анти-спам, чтобы лайки оставались мгновенными.',
    accent: '#7AE65E',
    longread: {
      intro:
        'Эксперимент: что если Twitter лежит на карте мира, а не в ленте? Каждый пост привязан к координате, виден только в радиусе и живёт 48 часов, если не набрал 3 лайка. Получилось вирусно и быстро.',
      sections: [
        {
          heading: 'Карта · кластеризация',
          body:
            'Leaflet + OpenStreetMap, supercluster для группировок на zoom-out. Подгрузка постов по bounding-box: на экран подаются только те маркеры, что в видимом прямоугольнике. На максимальном зуме — открывается карточка с лайками и комментариями.',
          illustration: 'map',
        },
        {
          heading: 'Анти-спам',
          body:
            'Многоуровневые лимиты: 3 поста на IP в сутки, 30s cooldown на пост, 10s на коммент, 0.8s на лайк. После 5 жалоб пост скрывается, после 48h без 3 лайков — удаляется. Лайки идут отдельным быстрым роутом, чтобы не тормозились rate-limiter-ом постов.',
          illustration: 'antispam',
        },
      ],
      nextSlug: 'craftbar',
    },
  },

  {
    slug: 'craftbar',
    title: 'CraftBar',
    client: 'Крафтовый бар · Кыргызстан',
    year: 2025,
    role: 'Full-stack · Продукт',
    duration: '5 недель',
    tags: ['Next.js 14', 'NestJS · Prisma', 'Telegram Bot', 'Booking · POS', 'Docker'],
    description:
      'Платформа крафтового бара: сайт-витрина с меню и афишей, онлайн-бронь столиков и ивентов, Telegram-бот для гостей и админка для бара.',
    accent: '#D9871F',
    longread: {
      intro:
        'Бару нужен был не очередной "сайт с инстаграмом и часами работы", а инструмент: меню обновляется один раз и сразу видно везде, бронь идёт без созвонов, ивенты выкатываются за 2 минуты до публикации. Решено как платформа: сайт + бот + админка на одной БД.',
      sections: [
        {
          heading: 'Меню · афиша',
          body:
            'Меню разбито по категориям (крафт-разлив, классика, авторские коктейли, кухня) с фото и описанием. Афиша — события с обратным отсчётом до начала, лимитом мест, ссылкой на бронь. Контент тащится из админки, без хардкода в коде. ISR — обновление кеша каждые 60 секунд.',
          illustration: 'admin',
        },
        {
          heading: 'Бронирование',
          body:
            'Гость выбирает дату, число гостей, столик. Расчёт доступности на лету учитывает длительность брони, бакфер на уборку и приоритет залов. Подтверждение приходит и гостю в Telegram, и хостес в админский чат.',
          illustration: 'booking',
        },
        {
          heading: 'Telegram-бот · POS',
          body:
            'Бот для гостей — меню, акции, история заказов, повторение. Бот для бара — заявки, статусы, дневной отчёт по бронированию и популярным позициям. NestJS + nestjs-telegraf держит обе роли через scenes.',
          illustration: 'docker',
        },
      ],
      nextSlug: 'viking-pub',
    },
  },

  {
    slug: 'viking-pub',
    title: 'The Viking Pub',
    client: 'Крафтовый паб · Кыргызстан',
    year: 2025,
    role: 'Full-stack · Продукт',
    duration: '5 недель',
    tags: ['Next.js 15', 'Prisma 6', 'Radix UI', 'Reservations', 'Events'],
    description:
      'Платформа крафтового паба: меню разлива и кухни, онлайн-бронь столиков по типам залов и регистрация на ивенты. Клиентский сайт + админка на одной БД.',
    accent: '#9DC2D8',
    longread: {
      intro:
        'Пабу нужен был не просто сайт-визитка с меню, а инструмент: бронь столиков с учётом типа зала, ивенты с лимитом мест и регистрацией, обновление меню без программиста. Сделано как Next.js 15 + Prisma на одной БД с админкой — без отдельного API-сервиса.',
      sections: [
        {
          heading: 'Меню · ивенты',
          body:
            'Меню разбито на разделы (разлив, классика, авторские коктейли, кухня) с фотографиями и метаданными. Ивенты — отдельная сущность с типом, датой, лимитом мест, обратным отсчётом и собственной регистрацией. Server Actions Next 15 — никаких ручных API-ручек.',
          illustration: 'admin',
        },
        {
          heading: 'Бронь столиков',
          body:
            'Гость выбирает дату, число гостей и тип столика (бар, кабинка, основной зал). Расчёт доступности на лету учитывает длительность брони, ёмкость зала и параллельные ивенты. Подтверждение — на сайте и опционально в Telegram. Статусы: pending → confirmed → seated → completed / cancelled.',
          illustration: 'booking',
        },
        {
          heading: 'Архитектура',
          body:
            'Single-app: Next.js 15 (App Router, turbopack) + Prisma 6 + Postgres. Radix UI + RHF + Zod в формах. Docker Compose поднимает Postgres локально, в проде — managed Postgres. Никакого NestJS, никакой второй базы — паб не нуждается в монорепо.',
          illustration: 'docker',
        },
      ],
      nextSlug: 'mira-beauty',
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
