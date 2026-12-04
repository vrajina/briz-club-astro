/**
 * Идемпотентный скрипт инициализации коллекций Directus 11 для briz.club.
 * Запуск на сервере после `docker compose up -d`:
 *   DIRECTUS_PUBLIC_URL=http://127.0.0.1:8055 DIRECTUS_ADMIN_EMAIL=... DIRECTUS_ADMIN_PASSWORD=... npm run cms:seed
 */
const BASE_URL = (process.env.DIRECTUS_INTERNAL_URL || process.env.DIRECTUS_PUBLIC_URL || "http://127.0.0.1:8055").replace(/\/$/, "");
const EMAIL = process.env.DIRECTUS_ADMIN_EMAIL || "info@briz.club";
const PASSWORD = process.env.DIRECTUS_ADMIN_PASSWORD || "briz_admin_change_me";

async function req(path, opts = {}, token = "") {
  const headers = { "Content-Type": "application/json", ...(opts.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${BASE_URL}${path}`, { ...opts, headers });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = { raw: text };
  }
  return { ok: res.ok, status: res.status, json };
}

async function ensureCollection(token, collection, meta, fields) {
  const exists = await req(`/collections/${collection}`, { method: "GET" }, token);
  if (!exists.ok) {
    const created = await req("/collections", {
      method: "POST",
      body: JSON.stringify({ collection, meta, schema: {} })
    }, token);
    if (!created.ok) {
      console.error(`Failed creating collection ${collection}:`, created.json);
      return;
    }
    console.log(`+ Created collection: ${collection}`);
  } else {
    console.log(`= Collection exists: ${collection}`);
  }

  for (const field of fields) {
    const fExists = await req(`/fields/${collection}/${field.field}`, { method: "GET" }, token);
    if (!fExists.ok) {
      const fRes = await req(`/fields/${collection}`, {
        method: "POST",
        body: JSON.stringify(field)
      }, token);
      if (!fRes.ok) {
        console.warn(`  ! Field ${collection}.${field.field}:`, fRes.json?.errors?.[0]?.message || fRes.status);
      }
    }
  }
}

async function main() {
  console.log(`Connecting to Directus at ${BASE_URL}...`);
  const auth = await req("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: EMAIL, password: PASSWORD })
  });
  if (!auth.ok || !auth.json?.data?.access_token) {
    console.error("Directus login failed:", auth.json);
    process.exit(1);
  }
  const token = auth.json.data.access_token;

  await ensureCollection(token, "site_settings", { singleton: true, icon: "settings", note: "Глобальные настройки, контакты, Метрика и SEO" }, [
    { field: "brand_name", type: "string", meta: { interface: "input" } },
    { field: "site_url", type: "string", meta: { interface: "input" } },
    { field: "phone", type: "string", meta: { interface: "input" } },
    { field: "email", type: "string", meta: { interface: "input" } },
    { field: "vk_url", type: "string", meta: { interface: "input" } },
    { field: "telegram_url", type: "string", meta: { interface: "input" } },
    { field: "address", type: "text", meta: { interface: "input-multiline" } },
    { field: "yandex_metrika_id", type: "string", meta: { interface: "input", note: "ID счётчика Яндекс.Метрики (93154641)" } },
    { field: "vk_pixel_id", type: "string", meta: { interface: "input" } },
    { field: "yandex_webmaster_code", type: "string", meta: { interface: "input" } },
    { field: "google_verification_code", type: "string", meta: { interface: "input" } },
    { field: "custom_head_html", type: "text", meta: { interface: "input-code" } },
    { field: "custom_body_html", type: "text", meta: { interface: "input-code" } },
    { field: "kontur_hotel_id", type: "string", meta: { interface: "input" } },
    { field: "kontur_widget_token", type: "string", meta: { interface: "input" } },
    { field: "seasonal_banner_enabled", type: "boolean", meta: { interface: "boolean" } },
    { field: "seasonal_banner_title", type: "string", meta: { interface: "input" } },
    { field: "seasonal_banner_text", type: "text", meta: { interface: "input-multiline" } },
    { field: "seasonal_banner_url", type: "string", meta: { interface: "input" } }
  ]);

  await ensureCollection(token, "pages", { icon: "article", note: "SEO-страницы и сезонные посадочные" }, [
    { field: "slug", type: "string", meta: { interface: "input", required: true } },
    { field: "status", type: "string", schema: { default_value: "published" }, meta: { interface: "select-dropdown" } },
    { field: "h1", type: "string", meta: { interface: "input" } },
    { field: "hero_subtitle", type: "text", meta: { interface: "input-multiline" } },
    { field: "meta_title", type: "string", meta: { interface: "input" } },
    { field: "meta_description", type: "text", meta: { interface: "input-multiline" } },
    { field: "canonical_url", type: "string", meta: { interface: "input" } },
    { field: "robots", type: "string", schema: { default_value: "index,follow" }, meta: { interface: "input" } },
    { field: "og_image", type: "string", meta: { interface: "input" } },
    { field: "body_html", type: "text", meta: { interface: "input-rich-text-html" } }
  ]);

  await ensureCollection(token, "houses", { icon: "cabin", note: "Коттеджи (Барн 70, Барн 130)" }, [
    { field: "slug", type: "string", meta: { interface: "input", required: true } },
    { field: "kontur_room_type_id", type: "string", meta: { interface: "input" } },
    { field: "name", type: "string", meta: { interface: "input" } },
    { field: "count", type: "integer", meta: { interface: "input" } },
    { field: "area_m2", type: "string", meta: { interface: "input" } },
    { field: "max_guests", type: "integer", meta: { interface: "input" } },
    { field: "price_from", type: "integer", meta: { interface: "input" } },
    { field: "summary", type: "text", meta: { interface: "input-multiline" } },
    { field: "description", type: "text", meta: { interface: "input-multiline" } }
  ]);

  await ensureCollection(token, "services", { icon: "spa", note: "Баня, чан, прокат и услуги" }, [
    { field: "slug", type: "string", meta: { interface: "input" } },
    { field: "title", type: "string", meta: { interface: "input" } },
    { field: "category", type: "string", meta: { interface: "input" } },
    { field: "price_label", type: "string", meta: { interface: "input" } },
    { field: "description", type: "text", meta: { interface: "input-multiline" } },
    { field: "image", type: "string", meta: { interface: "input" } },
    { field: "sort", type: "integer", meta: { interface: "input" } },
    { field: "is_active", type: "boolean", schema: { default_value: true }, meta: { interface: "boolean" } }
  ]);

  await ensureCollection(token, "gallery", { icon: "photo_library", note: "Фотогалерея /photogallery" }, [
    { field: "title", type: "string", meta: { interface: "input" } },
    { field: "alt", type: "string", meta: { interface: "input" } },
    { field: "category", type: "string", meta: { interface: "input" } },
    { field: "image", type: "string", meta: { interface: "input" } },
    { field: "sort", type: "integer", meta: { interface: "input" } }
  ]);

  await ensureCollection(token, "faq", { icon: "help", note: "Частые вопросы (и база знаний ИИ-консьержа)" }, [
    { field: "question", type: "string", meta: { interface: "input" } },
    { field: "answer", type: "text", meta: { interface: "input-multiline" } },
    { field: "page_slug", type: "string", schema: { default_value: "/" }, meta: { interface: "input" } },
    { field: "sort", type: "integer", meta: { interface: "input" } },
    { field: "is_active", type: "boolean", schema: { default_value: true }, meta: { interface: "boolean" } }
  ]);

  await ensureCollection(token, "legal_docs", { icon: "gavel", note: "Юридические документы ООО «Лагуна»" }, [
    { field: "slug", type: "string", meta: { interface: "input" } },
    { field: "title", type: "string", meta: { interface: "input" } },
    { field: "h1", type: "string", meta: { interface: "input" } },
    { field: "updated_at", type: "string", meta: { interface: "input" } },
    { field: "content_html", type: "text", meta: { interface: "input-rich-text-html" } }
  ]);

  console.log("Directus schema seed complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
