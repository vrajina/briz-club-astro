# Перенос проекта «Бриз» (`briz.club`) на домашний ПК и старт в Antigravity

Актуальная инструкция по переносу боевого сайта **База отдыха «Бриз» (`https://briz.club`)** на новый компьютер и быстрому восстановлению контекста в **Antigravity**.

> [!IMPORTANT]
> Боевой репозиторий теперь — **`https://github.com/vrajina/briz-club-astro`** (ветка `main`).
> Прежний статический репозиторий `vrajina/briz-club` (Vercel-прототип) оставлен как архив первой фазы и в продакшене не используется.

---

## 1. Быстрый старт на домашнем ПК

Требуется установленный **Node.js 20+** и **Git**. Docker на локальном ПК **не обязателен** — Astro запускается локально с встроенным fallback-каталогом и/или чтением живого Directus.

```bash
git clone https://github.com/vrajina/briz-club-astro.git briz-club
cd briz-club
npm install
```

### Локальный запуск разработки

- **macOS / Linux:**
  ```bash
  ASTRO_TELEMETRY_DISABLED=1 npm run dev
  ```
- **Windows (PowerShell):** если политика скриптов блокирует `npm.ps1`, используйте `npm.cmd`:
  ```powershell
  $env:ASTRO_TELEMETRY_DISABLED="1"
  npm.cmd run dev
  ```
  Сайт откроется на `http://localhost:4321`.

- **Локальный запуск с живыми данными из боевой админки Directus (`https://briz.club`):**
  ```powershell
  $env:ASTRO_TELEMETRY_DISABLED="1"
  $env:DIRECTUS_INTERNAL_URL="https://briz.club"
  npm.cmd run dev
  ```

### Проверка продакшен-сборки перед пушем

```powershell
$env:ASTRO_TELEMETRY_DISABLED="1"
npm.cmd run build
```

### Автодеплой на боевой сервер

Деплой на `https://briz.club` полностью автоматизирован через GitHub Actions ([`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml)):
- делаете правки локально → проверяете `npm run build` → `git commit` → `git push origin main`;
- через ~30–40 секунд GitHub Actions сам подключается к VM, подтягивает `main`, пересобирает контейнер `briz-node` и перезапускает сайт без простоя базы и админки.

---

## 2. Актуальная боевая архитектура (`https://briz.club`)

| Компонент | Стек / расположение | Назначение |
| :--- | :--- | :--- |
| **Фронтенд (SSR)** | **Astro 5** (`@astrojs/node`), контейнер `briz-node` (`10.228.23.11:4321`) | 14 посадочных страниц + `404.astro` + `/sitemap.xml` + `/robots.txt` + `/llms.txt` + JSON-LD |
| **Админка (CMS)** | **Directus 11**, контейнер `briz-admin` (`10.228.23.12:8055`) | Админка `https://briz.club/admin/` — 7 коллекций (`site_settings`, `pages`, `houses`, `services`, `gallery`, `faq`, `legal_docs`) |
| **База данных** | **PostgreSQL 16** (`pgvector/pgvector:pg16`), контейнер `briz-db` | Хранение контента Directus + готовность под векторный поиск / AI-консьержа |
| **Веб-сервер и SSL** | **Nginx 1.31 Alpine**, контейнер `briz-nginx-1` | HTTPS (`HTTP/2`, `HSTS`), Let's Encrypt SSL (`briz.club` + `www.briz.club`), 301-редиректы, кэширование статики |
| **Бронирование** | **Контур.Отель (`bookonline24.ru` v2)** | Встроенный виджет на `/booking` (`hotelId: 5d5510f5-d1cc-4ac8-bb20-cb3d457d330a`) + автоподстановка дат и выбор домика + растяжка календаря на 100% |
| **Живые цены «от»** | [`src/lib/kontur.ts`](../src/lib/kontur.ts) | Серверная автосинхронизация минимальных цен с `bookonline24.ru/widget/api/v1` на 60 дней вперёд (кэш 6 часов, ретрай + таймаут 8с, fallback на Directus) |
| **Аналитика и карты** | Яндекс.Метрика `93154641`, Яндекс Карты `227400604591` | Вебвизор, цели (`dates_search`, `booking_open`, `booking_success`, клики по телефону/мессенджерам), живой виджет отзывов и карта проезда |
| **Шрифты, иконки и медиа** | Локальные (self-hosted), оптимизированы | Шрифт `Onest` (`400/500/600`) в `public/assets/css/fonts/`; квадратные `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`; зимняя карта территории в `WebP` (`250 КБ`) + `mozjpeg` с 17 пинами; крупные JPG сжаты `mozjpeg` |

---

## 3. Сервер, пути на VM и доступы

> [!NOTE]
> Пароли и секреты **не хранятся в Git**. Они сохранены в GitHub Actions Secrets (`SSH_HOST`, `SSH_USER`, `SSH_PASSWORD`), на сервере в `/home/sites/briz/docker/docker-compose.yml` и в личном менеджере паролей владельца.

- **Боевой сайт:** `https://briz.club`
- **Админка Directus:** `https://briz.club/admin/` (логин `info@briz.club`)
- **Редиректы доменов:** `http://briz.club`, `https://www.briz.club` и старый стейджинг `https://briz.ourgold.ru` отдают `301` → `https://briz.club`.
- **VM (SSH):** пользователь `kadatsky`, IP `178.176.141.237` (домен `briz.club` направлен через внешний IP `81.200.210.88` на эту же VM).
- **Важная особенность VM:** домашняя директория `/home/kadatsky` на сервере не создана — перед командами `docker` и `git` на сервере всегда выполняйте `export HOME=/tmp`.
- **Пути на VM:**
  - `/home/sites/briz/data` — Git-клон `vrajina/briz-club-astro` (используется для сборки `briz-node`);
  - `/home/sites/briz/docker/docker-compose.yml` — продакшен-конфиг контейнеров (имя Docker-проекта: **`briz`**, т.е. `docker compose -p briz ...`);
  - `/home/sites/briz/docker/nginx/configs/virtual.conf` — продакшен-конфиг Nginx (SSL, 301-редиректы, прокси Astro и Directus);
  - `/home/sites/briz/docker/nginx/letsencrypt/` — сертификаты Let's Encrypt (`briz.club` + `www.briz.club`);
  - `/home/sites/briz/docker/certbot-renew.sh` — скрипт автопродления SSL (стоит в `cron` на каждый понедельник `03:30`);
  - `/home/sites/briz/_db/postgres` — том PostgreSQL.

### Полезные команды на сервере (если понадобится ручное обслуживание)

```bash
export HOME=/tmp
cd /home/sites/briz/docker

# Статус контейнеров
docker ps --format "table {{.Names}}\t{{.Status}}"

# Логи фронта или админки
docker logs --tail=80 briz-node
docker logs --tail=80 briz-admin

# Пересоздать Nginx после правки virtual.conf (обязательно --force-recreate при смене inode)
docker compose -p briz up -d --force-recreate nginx

# Ручной тест продления SSL
/home/sites/briz/docker/certbot-renew.sh
```

---

## 4. Карта ключевых файлов репозитория

- [`src/layouts/BaseLayout.astro`](../src/layouts/BaseLayout.astro) — общий шаблон: шапка, мобильное меню, подвал, фавиконки, OpenGraph, Метрика `93154641`, локальный шрифт `Onest`, версионирование CSS/JS (`?v=23` / `?v=25`).
- [`src/components/InnerPageHero.astro`](../src/components/InnerPageHero.astro) — единая шапка внутренних страниц с эмблемой и слотом под `BookingStrip` (на 100% высоты шапки без серой полосы).
- [`src/components/BookingStrip.astro`](../src/components/BookingStrip.astro) — деревянная полоса выбора дат и гостей.
- [`src/components/HousePageView.astro`](../src/components/HousePageView.astro) — шаблон страниц коттеджей `/barn-70` и `/barn-130`.
- [`src/pages/booking.astro`](../src/pages/booking.astro) — страница онлайн-бронирования с официальным виджетом `bookonline24.ru`, автоподстановкой дат, автовыбором домика (`<= 5` гостей → Барн 70, `> 5` → Барн 130) и 100% шириной календаря.
- [`src/pages/index.astro`](../src/pages/index.astro), [`src/pages/new-year.astro`](../src/pages/new-year.astro), [`src/pages/404.astro`](../src/pages/404.astro) — главная, новогодняя страница и кастомная 404.
- [`src/pages/robots.txt.ts`](../src/pages/robots.txt.ts), [`src/pages/sitemap.xml.ts`](../src/pages/sitemap.xml.ts), [`src/pages/llms.txt.ts`](../src/pages/llms.txt.ts) — SEO и AI-индексация (включая `Clean-param` для Яндекса).
- [`src/lib/directus.ts`](../src/lib/directus.ts) — SSR-клиент Directus 11 с подмешиванием живых цен из Контура.
- [`src/lib/kontur.ts`](../src/lib/kontur.ts) — клиент живых минимальных цен из `bookonline24.ru/widget/api/v1`.
- [`src/lib/seo.ts`](../src/lib/seo.ts) — генераторы JSON-LD (`Resort`, `HotelRoom` + `Offer`, `Event`, `FAQPage`, `BreadcrumbList`).
- [`src/data/fallback.ts`](../src/data/fallback.ts) — полные резервные данные (тексты Маргариты, фото, FAQ, юридические документы ООО «Лагуна»).
- [`public/assets/css/styles.css`](../public/assets/css/styles.css) и [`public/assets/css/inner.css`](../public/assets/css/inner.css) — все стили сайта (при правке поднимайте `?v=N` в `BaseLayout.astro`).
- [`public/assets/js/site.js`](../public/assets/js/site.js) — фронтенд-логика: видео Hero, докинг полосы бронирования, слайдеры, лайтбокс, карта территории, цели Метрики.

---

## 5. Что НЕ хранится в Git (`.gitignore`)

Все рабочие оптимизированные фото (`public/assets/images/`), видео (`public/assets/videos/`), локальные шрифты (`public/assets/css/fonts/`) и фавиконки **уже в Git** — после `git clone` ничего дополнительно копировать не нужно.

На рабочем ПК оставлены только тяжёлые сырые исходники (если понадобятся в оригинале — перенести вручную на флешке/диске):
- `Бриз.zip`, `BRIZE.zip`, `BRIZE_2711.zip` — исходные бренд-материалы и необработанные видео-мастера;
- `Тексты.docx` — исходный документ с текстами от Маргариты (уже перенесены в Directus и `fallback.ts`);
- `Карта Отеля.png`, папка `фото внутри домов/`, `photo_*.jpg` — несжатые исходники фото;
- локальные `.env` / `node_modules/` / `dist/`.

---

## 6. Открытый бэклог (следующие улучшения после запуска)

1. **Вебмастер и индексация:** добавить коды верификации Яндекс.Вебмастера и Google Search Console в Directus (`Настройки сайта`), отправить `https://briz.club/sitemap.xml`, отключить/закрыть от индексации старое превью `briz-club.vercel.app`.
2. **Оптимизация Hero-видео (Core Web Vitals):**
   - пережать Hero-видео (`hero-desktop.mp4` 12,4 МБ и `hero-mobile.mp4` 11,8 МБ → цель 2–3,5 МБ через `ffmpeg`);
   - *(статичные фото и карта территории уже оптимизированы в коммите `2958b57`: `territory-map.webp` 250 КБ + прогрессивные `mozjpeg`).*
3. **Мелкая сверка контента:** проверить актуальность `ratingCount: "180"` в [`src/lib/seo.ts`](../src/lib/seo.ts) (по Яндекс Картам), проверить приём почты на `info@briz.club`, проверить цели Метрики `93154641` с `?_ym_debug=1`.
4. **Дальнейшее развитие (Phase 3):** AI-консьерж по базе отдыха поверх `pgvector`, расширение раздела услуг/кафе через Directus, сезонные лендинги (весна/лето 2027).

---

## 7. Стартовый промпт для Antigravity на домашнем ПК

Клонируйте `https://github.com/vrajina/briz-club-astro.git`, откройте папку в **Antigravity** и отправьте в новом чате:

```text
Я перенёс боевой проект сайта базы отдыха «Бриз» (https://briz.club) на домашний ПК из репозитория https://github.com/vrajina/briz-club-astro.git.
Перед началом работы прочитай:
1. `docs/HANDOFF.md` — актуальный стек (Astro 5 SSR + Directus 11 + PostgreSQL + Nginx + Let's Encrypt на https://briz.club), автодеплой GitHub Actions, карта файлов и открытый бэклог;
2. `AGENTS.md` — доменные реквизиты, русская типографика и дизайн-инварианты (учти, что боевой проект уже переехал со статики на Astro + Directus, описанные в `docs/HANDOFF.md`);
3. `docs/CONVERSATION_HISTORY.md` — история продуктовых решений и согласований с заказчиком.

Проверь `git status`, кратко подтверди готовность и жди мою первую задачу.
```
