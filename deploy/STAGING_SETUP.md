# Настройка тестовой площадки `https://stage.briz.club`

Тестовая площадка работает на той же VM (`178.176.141.237`) в отдельном контейнере `briz-front-stage` (~100 МБ RAM), читает живой Directus и Контур.Отель, но полностью изолирована от боевого кода (`/home/sites/briz/data-stage`), закрыта от индексации (`IS_STAGING=true` + `X-Robots-Tag: noindex, nofollow`) и не отправляет события в Яндекс.Метрику `93154641`.

---

## Шаг 1. DNS

В панели управления DNS домена `briz.club` добавьте A-запись:

- **Имя:** `stage`
- **Тип:** `A`
- **Значение:** `81.200.210.88`

Проверьте, что запись обновилась:
```bash
dig +short stage.briz.club
# Должно вернуть: 81.200.210.88
```

---

## Шаг 2. Клон ветки `staging` и сервис `front-stage` на VM

Подключитесь по SSH к VM (`kadatsky@178.176.141.237`):

```bash
export HOME=/tmp
git clone --branch staging https://github.com/vrajina/briz-club-astro.git /home/sites/briz/data-stage
```

Откройте `/home/sites/briz/docker/docker-compose.yml` и скопируйте блок сервиса `front` в новый сервис **`front-stage`**, поменяв:
- `container_name: briz-front-stage` (если используется)
- `build.context: /home/sites/briz/data-stage`
- переменные окружения:
  ```yaml
  environment:
    IS_STAGING: "true"
    PUBLIC_SITE_URL: "https://stage.briz.club"
    # Остальные переменные (DIRECTUS_INTERNAL_URL, DIRECTUS_STATIC_TOKEN и т.д.) — такие же, как у сервиса `front`
  ```
- если у контейнеров заданы статические IP в сети (как `10.228.23.11` у `briz-node`), выдайте `front-stage` свободный IP (например, `10.228.23.15`) или обращайтесь по Docker DNS имени `front-stage:4321`.

Соберите и запустите контейнер (боевой сайт не затрагивается):
```bash
export HOME=/tmp
cd /home/sites/briz/docker
docker compose -p briz build front-stage
docker compose -p briz up -d --no-deps front-stage
docker logs --tail=30 briz-front-stage
```

---

## Шаг 3. Nginx + SSL Let's Encrypt для `stage.briz.club`

1. Сначала добавьте временный HTTP-блок в `/home/sites/briz/docker/nginx/configs/virtual.conf` для прохождения ACME-челленджа (или выпустите сертификат тем же способом, что и для `briz.club`):

```nginx
server {
    listen 80;
    server_name stage.briz.club;

    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }

    location / {
        return 301 https://stage.briz.club$request_uri;
    }
}
```

Пересоздайте Nginx:
```bash
export HOME=/tmp
cd /home/sites/briz/docker
docker compose -p briz up -d --force-recreate nginx
```

2. Выпустите SSL-сертификат Let's Encrypt для `stage.briz.club` (аналогично скрипту `/home/sites/briz/docker/certbot-renew.sh`):
```bash
docker run --rm \
  -v /home/sites/briz/docker/nginx/letsencrypt:/etc/letsencrypt \
  -v /home/sites/briz/docker/nginx/certbot-www:/var/www/certbot \
  certbot/certbot certonly --webroot -w /var/www/certbot \
  -d stage.briz.club --email info@briz.club --agree-tos --no-eff-email
```
*(Проверьте точный путь к `webroot` в `/home/sites/briz/docker/certbot-renew.sh` и `docker-compose.yml` перед запуском.)*

3. Добавьте HTTPS-блок в `/home/sites/briz/docker/nginx/configs/virtual.conf`:

```nginx
server {
    listen 443 ssl;
    http2 on;
    server_name stage.briz.club;

    ssl_certificate     /etc/letsencrypt/live/stage.briz.club/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/stage.briz.club/privkey.pem;

    client_max_body_size 32M;

    # Жёсткий запрет индексации на уровне веб-сервера (дублирует IS_STAGING=true в Astro)
    add_header X-Robots-Tag "noindex, nofollow" always;

    # Статика фронта Astro
    location ~ ^/assets/(css|js|images|videos)/ {
        proxy_pass http://front-stage:4321;
        proxy_set_header Host $host;
        expires 1h;
    }

    location ^~ /_astro/ {
        proxy_pass http://front-stage:4321;
        proxy_set_header Host $host;
        expires 1d;
    }

    # Медиа-файлы из Directus (чтобы фото из CMS открывались на стейджинге)
    location ^~ /assets/ {
        proxy_pass http://briz-admin:8055;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Основное приложение Astro SSR (стейджинг)
    location / {
        proxy_pass http://front-stage:4321;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```
*(Если в `virtual.conf` для проксирования используются IP вроде `10.228.23.12:8055` вместо `briz-admin:8055`, используйте ту же схему адресов, что и в блоке `briz.club`.)*

Пересоздайте Nginx:
```bash
export HOME=/tmp
cd /home/sites/briz/docker
docker compose -p briz up -d --force-recreate nginx
```

---

## Шаг 4. Проверка работы стейджинга

```bash
# 1. Заголовок noindex
curl -sI https://stage.briz.club | grep -i x-robots-tag
# Ожидается: x-robots-tag: noindex, nofollow

# 2. Закрытый robots.txt
curl -s https://stage.briz.club/robots.txt
# Ожидается: User-agent: * / Disallow: /

# 3. Отсутствие Метрики в HTML
curl -s https://stage.briz.club | grep -c "mc.yandex.ru"
# Ожидается: 0
```

---

## Рабочий процесс после настройки

1. Работаем и пушим в ветку **`staging`** → GitHub Actions ([deploy-staging.yml](../.github/workflows/deploy-staging.yml)) за ~30–40 секунд обновляет **`https://stage.briz.club`**.
2. Проверяем правки на `https://stage.briz.club` (десктоп, мобила, Telegram-браузер, виджет бронирования).
3. Если всё отлично — сливаем `staging` в `main` (`git checkout main && git merge staging && git push origin main`) → GitHub Actions ([deploy.yml](../.github/workflows/deploy.yml)) выкатывает релиз на **`https://briz.club`**.
