import type { APIRoute } from "astro";
import { getFaq, getHouses, getServices, getSiteSettings } from "../lib/directus";

export const GET: APIRoute = async () => {
  const [settings, houses, services, faq] = await Promise.all([
    getSiteSettings(),
    getHouses(),
    getServices(),
    getFaq()
  ]);

  const baseUrl = settings.site_url.replace(/\/$/, "");
  const lines = [
    `# ${settings.brand_name} (${baseUrl})`,
    "",
    "> Камерная база отдыха на первой линии Волги в сосновом лесу (30 минут от Самары, с.п. Курумоч). Всего 13 отдельных тёплых барнхаусов, завтрак включён, русская баня, сибирский чан на дровах.",
    "",
    "## Контакты и локация",
    `- Сайт: ${baseUrl}`,
    `- Онлайн-бронирование: ${baseUrl}/booking`,
    `- Телефон: ${settings.phone}`,
    `- Почта: ${settings.email}`,
    `- Адрес: ${settings.address}`,
    `- Координаты: ${settings.geo_lat}, ${settings.geo_lng}`,
    `- Администрация: ${settings.work_hours}; заезд ${settings.checkin_time}, выезд ${settings.checkout_time}`,
    `- Юридическое лицо: ${settings.legal_entity}, ИНН ${settings.legal_inn}, ОГРН ${settings.legal_ogrn}`,
    "",
    "## Номерной фонд (13 коттеджей)",
    ...houses.map(
      (h) => `- ${h.name} (${baseUrl}/${h.slug}): ${h.count} домов, ${h.area_m2}, до ${h.max_guests} гостей, от ${h.price_from} ₽/сутки (завтрак включён). Прямое бронирование: ${baseUrl}/booking?room-type=${h.kontur_room_type_id}`
    ),
    "",
    "## Услуги и отдых",
    ...services.map((s) => `- ${s.title} (${s.category_label}): ${s.price_label} — ${s.description}`),
    "",
    "## Ключевые страницы",
    `- Новый год 2027 и январские каникулы: ${baseUrl}/new-year`,
    `- Баня, сибирский чан и купель: ${baseUrl}/banya-i-chan`,
    `- Услуги и прокат: ${baseUrl}/services`,
    `- Кафе «Бриз»: ${baseUrl}/cafebriz`,
    `- Фотогалерея: ${baseUrl}/photogallery`,
    `- О нас (архитектура и философия): ${baseUrl}/about`,
    `- Контакты и проезд: ${baseUrl}/contacts`,
    "",
    "## Частые вопросы",
    ...faq.map((f) => `- **${f.question}** ${f.answer}`),
    ""
  ];

  const isStaging = process.env.IS_STAGING === "true";
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": isStaging ? "no-store" : "public, max-age=3600",
      ...(isStaging ? { "X-Robots-Tag": "noindex, nofollow" } : {})
    }
  });
};
