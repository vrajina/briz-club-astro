# База отдыха «Бриз» (`https://briz.club`) — Astro 5 SSR + Directus 11 + PostgreSQL

Боевой сайт базы отдыха **«Бриз»** (Самарская обл., с.п. Курумоч, 1-я линия Волги, 13 коттеджей) с админкой Directus, SEO/GEO/AI-разметкой, живой интеграцией Контур.Отеля (`bookonline24.ru` v2), SSL Let's Encrypt и заделом под AI-консьержа (`pgvector`).

- **Боевой сайт:** `https://briz.club/`
- **Админка (Directus 11):** `https://briz.club/admin/`
- **Перенос на новый ПК и старт в Antigravity:** [`docs/HANDOFF.md`](docs/HANDOFF.md)
- **Правила и карта кода для AI-агентов:** [`AGENTS.md`](AGENTS.md)
- **История продуктовых решений:** [`docs/CONVERSATION_HISTORY.md`](docs/CONVERSATION_HISTORY.md)
- **Архитектура и чек-лист запуска:** [`docs/PHASE2_ARCHITECTURE_AND_LAUNCH.md`](docs/PHASE2_ARCHITECTURE_AND_LAUNCH.md)

> Архивный статический прототип первой фазы сохранён отдельно в [`vrajina/briz-club`](https://github.com/vrajina/briz-club).

---

## Стек

- **Фронтенд + SSR + API:** [Astro 5](https://astro.build/) (`@astrojs/node`, standalone)
- **Админка (Headless CMS):** [Directus 11](https://directus.io/) (`/admin/`, 7 коллекций)
- **База данных:** PostgreSQL 16 + `pgvector` (`pgvector/pgvector:pg16`)
- **Веб-сервер / SSL / 301-редиректы:** Nginx 1.31 Alpine + Let's Encrypt с автопродлением
- **Оркестрация и CI/CD:** Docker Compose (проект `briz` на VM `178.176.141.237`) + автодеплой GitHub Actions (`.github/workflows/deploy.yml`) по `git push` в `main`

## Реализованные маршруты

- **Страницы:** `/`, `/new-year`, `/booking`, `/barn-70`, `/barn-130`, `/banya-i-chan`, `/services`, `/cafebriz`, `/photogallery`, `/contacts`, `/404`
- **Юридические документы (ООО «Лагуна»):** `/policy`, `/offer`, `/rules`, `/consent`
- **SEO / AI / API:** `/sitemap.xml`, `/robots.txt` (с `Clean-param` для Яндекса), `/llms.txt`, JSON-LD (`Resort`, `HotelRoom`+`Offer`, `Event`, `FAQPage`, `BreadcrumbList`), `/api/kontur`
- **301-редиректы:** `http://` / `www.briz.club` / `briz.ourgold.ru` → `https://briz.club`, а также старые URL (`/newyear`, `/rent`, `/entertainment`, `/price`, `/blog/*`, `/page128218606.html` и др.)

---

## Локальный запуск (без Docker)

```bash
git clone https://github.com/vrajina/briz-club-astro.git briz-club
cd briz-club
npm install
ASTRO_TELEMETRY_DISABLED=1 npm run dev
```

На Windows (PowerShell, если блокируется `npm.ps1`):

```powershell
$env:ASTRO_TELEMETRY_DISABLED="1"
npm.cmd run dev
```

Чтобы локально подтягивать живые данные из боевого Directus:

```powershell
$env:DIRECTUS_INTERNAL_URL="https://briz.club"
npm.cmd run dev
```

Перед пушем проверяйте сборку: `npm.cmd run build`. Подробная инструкция по переносу на другой компьютер и обслуживанию VM — в [`docs/HANDOFF.md`](docs/HANDOFF.md).
