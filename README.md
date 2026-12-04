# База отдыха «Бриз» (`briz.club`) — Astro SSR + Directus + PostgreSQL

Боевая версия сайта базы отдыха **«Бриз»** (Самарская обл., с.п. Курумоч, 1-я линия Волги, 13 коттеджей) с лёгкой админкой, SEO/GEO/AI-разметкой, интеграцией Контур.Отеля и заделом под ИИ-консьержа (`pgvector`).

> Статический прототип-превью сохранён в отдельном репозитории [`vrajina/briz-club`](https://github.com/vrajina/briz-club) (`https://briz-club.vercel.app/`).  
> Полная архитектурная спецификация, SEO-аудит, разбор Метрики и чеклист ПНР — в [`docs/PHASE2_ARCHITECTURE_AND_LAUNCH.md`](docs/PHASE2_ARCHITECTURE_AND_LAUNCH.md).

---

## Стек

- **Фронтенд + SSR + API-прокси:** [Astro 5](https://astro.build/) (`@astrojs/node`, standalone)
- **Админка (Headless CMS):** [Directus 11](https://directus.io/) (`/admin/`)
- **База данных:** PostgreSQL 16 + `pgvector` (`pgvector/pgvector:pg16`)
- **Веб-сервер / SSL / 301-редиректы:** Nginx (`deploy/nginx.conf`)
- **Оркестрация и CI/CD:** Docker Compose (`docker-compose.yml`) + GitHub Actions (`.github/workflows/deploy.yml`)

## Реализованные маршруты

- **Основные и внутренние страницы:** `/`, `/new-year`, `/booking`, `/barn-70`, `/barn-130`, `/banya-i-chan`, `/services`, `/cafebriz`, `/photogallery`, `/contacts`
- **Юридические документы (ООО «Лагуна»):** `/policy`, `/offer`, `/rules`, `/consent`
- **SEO / AI / API:** `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/api/kontur`
- **301-редиректы со старых URL `briz.club`:** настроены в `deploy/nginx.conf` (`/newyear → /new-year`, `/blog/*`, `/page128218606.html`, `/rent` и др.)

---

## Локальный запуск (без Docker — режим fallback)

Если Directus не запущен, сайт автоматически работает на встроенных данных из `src/data/fallback.ts`:

```bash
npm install
ASTRO_TELEMETRY_DISABLED=1 npm run dev
```

Откройте `http://localhost:4321/` и `http://localhost:4321/new-year`.

## Запуск всего стека в Docker (ВМ / прод)

1. Скопируйте `.env.example` в `.env` и заполните секреты (`POSTGRES_PASSWORD`, `DIRECTUS_SECRET`, `DIRECTUS_ADMIN_PASSWORD`, `KONTUR_WIDGET_TOKEN`, `PUBLIC_KONTUR_WIDGET_SCRIPT`).
2. Поднимите контейнеры и инициализируйте коллекции Directus:

```bash
docker compose up -d --build
npm run cms:seed
```

- Сайт: `http://<SERVER_IP>/` (после переключения DNS — `https://briz.club/`)
- Админка Directus: `http://<SERVER_IP>/admin/` (`https://briz.club/admin/`)
