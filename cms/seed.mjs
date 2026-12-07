/**
 * Идемпотентный скрипт инициализации коллекций, прав чтения и стартовых данных Directus 11 для briz.club.
 * Повторный запуск безопасен: существующие записи и ручные правки не перезаписываются.
 */
const BASE_URL = (process.env.DIRECTUS_INTERNAL_URL || process.env.DIRECTUS_PUBLIC_URL || "http://127.0.0.1:8055").replace(/\/$/, "");
const EMAIL = process.env.DIRECTUS_ADMIN_EMAIL || "info@briz.club";
const PASSWORD = process.env.DIRECTUS_ADMIN_PASSWORD || "briz_admin_change_me";

const COLLECTIONS = [
  "site_settings",
  "pages",
  "houses",
  "services",
  "gallery",
  "faq",
  "legal_docs"
];

const SEED_SITE_SETTINGS = {
  brand_name: "База отдыха «Бриз»",
  site_url: "https://briz.club",
  phone: "+7 (937) 201-44-44",
  phone_raw: "+79372014444",
  email: "info@briz.club",
  vk_url: "https://vk.com/briz.club",
  telegram_url: "https://t.me/briz_club",
  address: "Самарская обл., Волжский р-н, с.п. Курумоч, 81-й квартал Большецаревщинского участкового лесничества, 5Б",
  yandex_metrika_id: "93154641",
  vk_pixel_id: "",
  yandex_webmaster_code: "",
  google_verification_code: "",
  custom_head_html: "",
  custom_body_html: "",
  kontur_hotel_id: "1292",
  kontur_widget_token: "",
  seasonal_banner_enabled: true,
  seasonal_banner_title: "Новый год и\u00A0январские каникулы в\u00A0сосновом лесу на\u00A0берегу Волги",
  seasonal_banner_text: "Заснеженные ели, мерцание праздничных огней и\u00A0аромат хвои! Семейные вечера в\u00A0уютных домах, душевные встречи с\u00A0друзьями у\u00A0камина, горячий сибирский чан под\u00A0звёздным небом и\u00A0тепло бани. Оставьте городскую суету позади, окунитесь в\u00A0волшебство зимнего леса и\u00A0разделите эти мгновения с\u00A0любимыми людьми.",
  seasonal_banner_url: "/new-year"
};

const SEED_HOUSES = [
  {
    slug: "barn-70",
    kontur_room_type_id: "254819",
    name: "«Барн-Хаус», 70",
    count: 8,
    area_m2: "70 м²",
    max_guests: 5,
    price_from: 8000,
    summary: "Уютный двухэтажный барнхаус с\u00A0панорамными окнами, где так приятно начать день с\u00A0чашки кофе, любоваться Волгой и\u00A0проводить время с\u00A0близкими. На\u00A0первом этаже\u00A0— стильная спальня и\u00A0кухня, на\u00A0втором\u00A0— светлая мансарда. Отличный вариант для\u00A0семьи или небольшой компании до\u00A04\u00A0человек.",
    description: "Стильный барнхаус, куда приезжают всей семьёй, приглашают вторую половинку или наслаждаются отдыхом соло. Продуманная планировка, бытовая техника и\u00A0хорошая шумоизоляция делают дом комфортным для\u00A0проживания как на\u00A0несколько дней, так и\u00A0на\u00A0более долгий срок.\n\nВнизу находится кухня с\u00A0обеденной зоной, где с\u00A0большим удовольствием готовят кулинарные шедевры и\u00A0ещё с\u00A0большим удовольствием съедают их за\u00A0общим столом. Здесь же можно «раствориться» в\u00A0интересной книге, поиграть в\u00A0настольные игры или просто насладиться природной красотой, открывающейся через панорамные окна. На\u00A0этом же этаже расположены комната с\u00A0двуспальной кроватью и\u00A0просторный санузел с\u00A0душем. Наверху\u00A0— открытая мансарда с\u00A0двумя односпальными кроватями: их можно сдвинуть или оставить отдельно. Если гостей больше, мы можем добавить одно дополнительное место\u00A0— кресло-кровать или матрас.",
    utp_bullets: "Стиральная машина\nКухня с плитой и СВЧ\nТерраса и гриль",
    highlights: "70 м² · 4 основных + 1 доп. место (до 5 гостей)\nЗавтрак включён в стоимость проживания\nСпальня на 1 этаже + мансарда на 2 этаже + кухня-гостиная\nТерраса и собственная мангальная зона у дома\nСанузел с душем, стиральная машина, фен, полотенца\nБесплатная парковка, Wi-Fi, кондиционер и тёплые полы",
    amenities: "Панорамное остекление в сосновый лес\nДвуспальная кровать King-size + спальные места на мансарде\nКухня: варочная панель, холодильник, чайник, СВЧ, набор посуды\nSmart TV и стабильный Wi-Fi\nСтиральная машина, гладильные принадлежности, фен\nИндивидуальная мангальная зона и уличная мебель на террасе"
  },
  {
    slug: "barn-130",
    kontur_room_type_id: "254820",
    name: "«Барн-хаус», 130",
    count: 5,
    area_m2: "130 м²",
    max_guests: 8,
    price_from: 11500,
    summary: "Просторный, уютный дом с\u00A0двусветной гостиной и\u00A0дровяным камином, где приятно собираться за\u00A0неспешными завтраками, смотреть любимые фильмы и\u00A0разговаривать до\u00A0поздней ночи. Три отдельные комнаты для\u00A0сна и\u00A0два санузла\u00A0— чтобы с\u00A0удовольствием проводить время вместе, сохраняя личное пространство каждого.",
    description: "Просторный двухэтажный дом среди сосен на\u00A0берегу Волги\u00A0— место, где приятно собраться всей семьёй или провести несколько дней в\u00A0компании друзей.\n\nНачните утро с\u00A0чашечки кофе, любуясь природой через панорамные окна, приготовьте любимые блюда на\u00A0огне, а\u00A0вечером соберитесь у\u00A0камина за\u00A0душевными разговорами и\u00A0настольными играми.\n\nНа\u00A0первом этаже расположены кухня с\u00A0обеденной зоной, гостиная с\u00A0камином, просторный санузел с\u00A0душем и\u00A0отдельная комната с\u00A0двуспальным раскладным диваном, которую можно использовать как спальню или кабинет.\n\nНа\u00A0втором этаже\u00A0— две уютные спальни и\u00A0отдельный туалет.\n\nУ\u00A0каждого из\u00A0пяти домов есть собственная мангальная зона с\u00A0шампурами и\u00A0решёткой для\u00A0барбекю. Хорошая шумоизоляция и\u00A0вся необходимая бытовая техника сделают комфортным как отдых на\u00A0выходных, так и\u00A0длительное проживание.",
    utp_bullets: "Дровяной камин\n2 санузла и халаты\nТерраса и пергола",
    highlights: "130 м² · 6 основных + 2 доп. места (до 8 гостей)\nДвусветная гостиная с настоящим дровяным камином\n2 изолированные спальни на 2 этаже + комната на 1 этаже\n2 санузла, махровые халаты, посудомоечная и стиральная машины\nКрытая пергола с мангальной зоной и обеденным столом\nЗавтрак включён в стоимость проживания",
    amenities: "Дровяной камин в двусветной гостиной\nДве изолированные спальни на втором этаже + комната на первом\nДва санузла (душ + отдельный санузел на 2 этаже)\nХалаты, тапочки, фен, косметические принадлежности\nПолноразмерная кухня с посудой на 8 персон\nКрытая пергола и мангальная зона у дома"
  }
];

const SEED_SERVICES = [
  {
    slug: "sibirskiy-chan",
    title: "Сибирский банный чан на дровах",
    category: "spa",
    price_label: "5 000 ₽ / сеанс",
    description: "Парение под открытым небом среди сосен. Подготовим воду 40 °C, добавим пихтовые ветки и цитрусы.",
    image: "/assets/images/banya-chan.jpg",
    sort: 1,
    is_active: true
  },
  {
    slug: "russkaya-banya",
    title: "Русская баня с панорамным окном",
    category: "spa",
    price_label: "от 3 000 ₽ / 2 ч",
    description: "Отдельный сруб на дровах, комната отдыха, травяной самовар, берёзовые и дубовые веники. От 2 часов.",
    image: "/assets/images/service-banya.jpg",
    sort: 2,
    is_active: true
  },
  {
    slug: "kupel-u-terrasy",
    title: "Подогреваемая купель у террасы",
    category: "spa",
    price_label: "4 500 ₽ / вечер",
    description: "Тёплая купель к вашему вечернему отдыху — идеально после прогулки по морозному берегу.",
    image: "/assets/images/service-kupel.jpg",
    sort: 3,
    is_active: true
  },
  {
    slug: "winter-rental",
    title: "Прокат лыж, коньков и тюбингов",
    category: "winter",
    price_label: "от 350 ₽ / час",
    description: "Готовая лесная трасса прямо от территории базы, детские и взрослые размеры ботинок.",
    image: "/assets/images/winter-active.jpg",
    sort: 4,
    is_active: true
  },
  {
    slug: "bbq-set",
    title: "Дрова, уголь, решётки и розжиг",
    category: "winter",
    price_label: "от 900 ₽ / набор",
    description: "Всё для ужина на огне у вашего коттеджа и поддержания живого огня в камине весь вечер.",
    image: "/assets/images/service-bbq.jpg",
    sort: 5,
    is_active: true
  },
  {
    slug: "summer-rental",
    title: "SUP-борды, каяки, лодки и велосипеды",
    category: "summer",
    price_label: "от 500 ₽ / час",
    description: "Выход на тихую волжскую протоку с собственного пирса, спасжилеты и маршруты вдоль Жигулёвских гор.",
    image: "/assets/images/service-sup.jpg",
    sort: 6,
    is_active: true
  }
];

const SEED_GALLERY = [
  { title: "Зимние барнхаусы в сосновом лесу", alt: "Вечерние барнхаусы базы отдыха Бриз зимой", category: "winter", image: "/assets/images/hero-winter.jpg", sort: 1 },
  { title: "Первая линия Волги с высоты", alt: "Панорама базы отдыха Бриз с высоты птичьего полёта", category: "territory", image: "/assets/images/aerial-winter.jpg", sort: 2 },
  { title: "Тишина волжского берега", alt: "Вид на сосновый лес и берег Волги", category: "territory", image: "/assets/images/philosophy-volga-wide.jpg", sort: 3 },
  { title: "Сибирский чан на дровах", alt: "Сибирский банный чан на дровах среди сосен", category: "banya", image: "/assets/images/banya-chan.jpg", sort: 4 },
  { title: "Русская баня на дровах", alt: "Русская баня с панорамным окном", category: "banya", image: "/assets/images/service-banya.jpg", sort: 5 },
  { title: "Подогреваемая купель", alt: "Подогреваемая купель у террасы", category: "banya", image: "/assets/images/service-kupel.jpg", sort: 6 },
  { title: "Барн-Хаус 70 — фасад", alt: "Коттедж Барн-Хаус 70 снаружи", category: "barn-70", image: "/assets/images/house-exterior-5.jpg", sort: 7 },
  { title: "Панорамная гостиная Барн 70", alt: "Гостиная с панорамным окном Барн-Хаус 70", category: "barn-70", image: "/assets/images/house-living-window.jpg", sort: 8 },
  { title: "Спальня в Барн 70", alt: "Спальня первого этажа Барн-Хаус 70", category: "barn-70", image: "/assets/images/house-bedroom-1.jpg", sort: 9 },
  { title: "Уютная мансарда Барн 70", alt: "Мансарда Барн-Хаус 70", category: "barn-70", image: "/assets/images/house-mezzanine.jpg", sort: 10 },
  { title: "Барн-хаус 130 и пергола", alt: "Барн-хаус 130 с крытой перголой", category: "barn-130", image: "/assets/images/house-pergola.jpg", sort: 11 },
  { title: "Гостиная с камином Барн 130", alt: "Двусветная гостиная с камином Барн-хаус 130", category: "barn-130", image: "/assets/images/house-living-top.jpg", sort: 12 },
  { title: "Второй этаж Барн 130", alt: "Второй этаж Барн-хаус 130", category: "barn-130", image: "/assets/images/house-second-floor.jpg", sort: 13 },
  { title: "Спальня Барн 130", alt: "Изолированная спальня Барн-хаус 130", category: "barn-130", image: "/assets/images/house-bedroom-loft.jpg", sort: 14 },
  { title: "Утренний кофе на террасе", alt: "Терраса с видом на сосновый лес", category: "territory", image: "/assets/images/real-terrace.jpg", sort: 15 },
  { title: "Летние прогулки на SUP-бордах", alt: "Прогулки на SUP-бордах по Волге", category: "summer", image: "/assets/images/service-sup.jpg", sort: 16 },
  { title: "Зимние прогулки и лыжи", alt: "Зимний отдых и лыжи в сосновом лесу", category: "winter", image: "/assets/images/winter-active.jpg", sort: 17 }
];

const SEED_FAQ = [
  { question: "Что включено в стоимость проживания?", answer: "Проживание в выбранном коттедже, утренний завтрак, постельное бельё, полотенца, вся кухонная техника и посуда, индивидуальная мангальная зона с шампурами и решёткой, Wi-Fi и охраняемая парковка.", page_slug: "/", sort: 1, is_active: true },
  { question: "Во сколько заезд и выезд?", answer: "Стандартный заезд — после 14:00, выезд — до 12:00. Ранний заезд и поздний выезд возможны по предварительному согласованию при наличии свободных домов.", page_slug: "/", sort: 2, is_active: true },
  { question: "Можно ли приехать с домашним питомцем?", answer: "Размещение с воспитанными небольшими питомцами возможно по предварительному согласованию с администрацией до оформления бронирования.", page_slug: "/", sort: 3, is_active: true },
  { question: "За сколько времени нужно заказывать баню или сибирский чан?", answer: "Рекомендуем бронировать сеанс заранее при выборе дома: сибирский чан на дровах готовится индивидуально около 3 часов до температуры 40 °C с пихтовыми ветками и цитрусами.", page_slug: "/", sort: 4, is_active: true },
  { question: "Как организовано питание на базе?", answer: "Завтрак уже входит в стоимость проживания. Для обедов и ужинов в каждом доме оборудована полноценная кухня с плитой, микроволновкой и холодильником, а у террасы есть собственный мангал.", page_slug: "/", sort: 5, is_active: true },
  { question: "Нужно ли заранее бронировать баню и сибирский чан?", answer: "Да, рекомендуем заказывать баню и сибирский чан минимум за 3–4 часа (а на выходные и праздники — при бронировании коттеджа), так как растопка чана на дровах занимает около 3 часов.", page_slug: "banya-i-chan", sort: 6, is_active: true },
  { question: "Какие даты доступны на Новый год 2027 и январские каникулы?", answer: "Основной праздничный заезд — с 31 декабря по 3 января, рождественские каникулы — с 3 по 8 января. Актуальную занятость и стоимость по каждому барнхаусу можно посмотреть в режиме реального времени на странице /booking.", page_slug: "new-year", sort: 7, is_active: true }
];

const SEED_LEGAL_DOCS = [
  {
    slug: "policy",
    title: "Политика конфиденциальности — База отдыха «Бриз»",
    h1: "Политика конфиденциальности и обработки персональных данных",
    updated_at: "01.12.2026",
    content_html: "<h2>1. Общие положения</h2><p>Настоящая Политика определяет порядок обработки и защиты персональных данных пользователей сайта https://briz.club оператором ООО «Лагуна» (ИНН 6316275130, ОГРН 1216300052352, юридический адрес: 443031, Самарская область, г. Самара, ул. Солнечная, зд. 60, пом. 3Н) в соответствии с Федеральным законом № 152-ФЗ «О персональных данных».</p><h2>2. Состав и цели обработки</h2><p>Обрабатываются ФИО, телефон, e-mail, сведения о бронировании и обезличенные данные аналитики (Яндекс.Метрика) в целях оказания гостиничных услуг, обратной связи и соблюдения требований законодательства РФ.</p><h2>3. Контакты оператора</h2><p>Хранение и обработка данных граждан РФ осуществляются на территории РФ. По вопросам отзыва согласия обращайтесь на info@briz.club или +7 (937) 201-44-44.</p>"
  },
  {
    slug: "offer",
    title: "Договор публичной оферты — База отдыха «Бриз»",
    h1: "Договор публичной оферты на оказание услуг размещения",
    updated_at: "01.12.2026",
    content_html: "<h2>1. Предмет договора</h2><p>ООО «Лагуна» предлагает заключить договор на оказание услуг временного размещения в коттеджах базы отдыха «Бриз» (Самарская обл., Волжский р-н, с.п. Курумоч, 81-й квартал Большецаревщинского участкового лесничества, 5Б).</p><h2>2. Оплата и отмена</h2><p>Актуальная стоимость, размер предоплаты и условия отмены отображаются в модуле онлайн-бронирования https://briz.club/booking до оплаты. По стандартному тарифу бесплатная отмена возможна за 24 часа до заезда (до 14:00 предыдущего дня).</p><h2>3. Реквизиты Исполнителя</h2><p>ООО «Лагуна», ИНН 6316275130, ОГРН 1216300052352, 443031, Самарская область, г. Самара, ул. Солнечная, зд. 60, пом. 3Н. Тел.: +7 (937) 201-44-44, e-mail: info@briz.club.</p>"
  },
  {
    slug: "rules",
    title: "Правила проживания — База отдыха «Бриз»",
    h1: "Правила проживания и пребывания на территории базы отдыха «Бриз»",
    updated_at: "01.12.2026",
    content_html: "<h2>1. Заезд и выезд</h2><p>Заезд — после 14:00, выезд — до 12:00. При заселении необходим паспорт РФ. Вместимость: до 5 человек (Барн-Хаус 70) и до 8 человек (Барн-хаус 130).</p><h2>2. Режим тишины</h2><p>Режим тишины на открытом воздухе действует с 22:00 до 09:00. Курение внутри коттеджей и запуск пиротехники на территории соснового леса запрещены.</p><h2>3. Пожарная безопасность</h2><p>Открытый огонь допускается только в оборудованных мангальных зонах. Не оставляйте горящий камин или мангал без присмотра.</p>"
  },
  {
    slug: "consent",
    title: "Согласие на обработку персональных данных — База отдыха «Бриз»",
    h1: "Согласие на обработку персональных данных",
    updated_at: "01.12.2026",
    content_html: "<h2>Текст согласия</h2><p>Оставляя данные на сайте https://briz.club и в модуле онлайн-бронирования, пользователь даёт согласие ООО «Лагуна» (ИНН 6316275130, ОГРН 1216300052352) на обработку персональных данных в целях бронирования и оказания гостиничных услуг. Согласие может быть отозвано письмом на info@briz.club.</p>"
  }
];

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
      await req(`/fields/${collection}`, {
        method: "POST",
        body: JSON.stringify(field)
      }, token);
    }
  }
}

async function ensurePublicReadPermissions(token) {
  // В Directus 11 публичная политика имеет стандартный UUID abf8a154-5b1c-4a46-ac9c-7300570f4f17
  const policiesRes = await req("/policies?limit=50", { method: "GET" }, token);
  const policies = policiesRes.json?.data || [];
  const publicPolicy =
    policies.find((p) => p.id === "abf8a154-5b1c-4a46-ac9c-7300570f4f17") ||
    policies.find((p) => String(p.name || "").toLowerCase().includes("public"));

  if (!publicPolicy) {
    console.warn("! Public policy not found — skipping public read permissions");
    return;
  }

  const existingPermsRes = await req(`/permissions?filter[policy][_eq]=${publicPolicy.id}&limit=200`, { method: "GET" }, token);
  const existing = existingPermsRes.json?.data || [];

  for (const col of [...COLLECTIONS, "directus_files"]) {
    const hasRead = existing.some((p) => p.collection === col && p.action === "read");
    if (!hasRead) {
      const r = await req("/permissions", {
        method: "POST",
        body: JSON.stringify({
          policy: publicPolicy.id,
          collection: col,
          action: "read",
          fields: ["*"]
        })
      }, token);
      if (r.ok) {
        console.log(`+ Granted public read on: ${col}`);
      }
    }
  }
}

async function seedItemsIfEmpty(token, collection, items) {
  const check = await req(`/items/${collection}?limit=1`, { method: "GET" }, token);
  const current = check.json?.data;
  if (Array.isArray(current) && current.length > 0) {
    console.log(`= Data already exists in ${collection} (${current.length}+ rows)`);
    return;
  }
  const r = await req(`/items/${collection}`, {
    method: "POST",
    body: JSON.stringify(items)
  }, token);
  if (r.ok) {
    console.log(`+ Seeded ${items.length} rows into ${collection}`);
  } else {
    console.error(`! Failed seeding ${collection}:`, r.json);
  }
}

async function seedSingletonIfEmpty(token, collection, payload) {
  const check = await req(`/items/${collection}`, { method: "GET" }, token);
  const current = check.json?.data;
  if (current && current.brand_name) {
    console.log(`= Singleton ${collection} already configured`);
    return;
  }
  const r = await req(`/items/${collection}`, {
    method: "PATCH",
    body: JSON.stringify(payload)
  }, token);
  if (r.ok) {
    console.log(`+ Seeded singleton: ${collection}`);
  } else {
    console.error(`! Failed seeding singleton ${collection}:`, r.json);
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
    { field: "phone_raw", type: "string", meta: { interface: "input" } },
    { field: "email", type: "string", meta: { interface: "input" } },
    { field: "vk_url", type: "string", meta: { interface: "input" } },
    { field: "telegram_url", type: "string", meta: { interface: "input" } },
    { field: "address", type: "text", meta: { interface: "input-multiline" } },
    { field: "yandex_metrika_id", type: "string", meta: { interface: "input" } },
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

  await ensureCollection(token, "houses", { icon: "cabin", note: "Коттеджи (Барн 70, Барн 130): УТП, превью-фото и резервная цена (живая цена тянется из Контур.Отеля)" }, [
    { field: "slug", type: "string", meta: { interface: "input", required: true } },
    { field: "kontur_room_type_id", type: "string", meta: { interface: "input", note: "ID категории в Контур.Отеле (254819 / 254820)" } },
    { field: "name", type: "string", meta: { interface: "input" } },
    { field: "count", type: "integer", meta: { interface: "input" } },
    { field: "area_m2", type: "string", meta: { interface: "input" } },
    { field: "max_guests", type: "integer", meta: { interface: "input" } },
    { field: "price_from", type: "integer", meta: { interface: "input", note: "Резервная цена «от» (живая цена автоматически подтягивается из Контур.Отеля)" } },
    { field: "summary", type: "text", meta: { interface: "input-multiline" } },
    { field: "description", type: "text", meta: { interface: "input-multiline" } },
    { field: "utp_bullets", type: "text", meta: { interface: "input-multiline", note: "Короткие УТП-буллиты для карточки на главной (по одному на строку)" } },
    { field: "highlights", type: "text", meta: { interface: "input-multiline", note: "Ключевые параметры на странице дома (по одному на строку)" } },
    { field: "amenities", type: "text", meta: { interface: "input-multiline", note: "Оснащение и комфорт на странице дома (по одному на строку)" } },
    { field: "preview_photo_1", type: "uuid", meta: { interface: "file-image", special: ["file"], note: "Выделенное превью-фото #1 (обложка страницы дома и 1-е фото в карточке на главной)" }, schema: { foreign_key_table: "directus_files", foreign_key_column: "id" } },
    { field: "preview_photo_2", type: "uuid", meta: { interface: "file-image", special: ["file"], note: "Выделенное превью-фото #2 (2-е фото рядом в карточке на главной; остальные тянутся из Gallery по категории дома)" }, schema: { foreign_key_table: "directus_files", foreign_key_column: "id" } }
  ]);

  await ensureCollection(token, "services", { icon: "spa", note: "Баня, чан, прокат и услуги" }, [
    { field: "slug", type: "string", meta: { interface: "input" } },
    { field: "title", type: "string", meta: { interface: "input" } },
    { field: "category", type: "string", meta: { interface: "select-dropdown", options: { choices: [{ text: "Баня и SPA", value: "spa" }, { text: "Зимний прокат", value: "winter" }, { text: "Вода и лето", value: "summer" }, { text: "Круглый год", value: "all" }] } } },
    { field: "price_label", type: "string", meta: { interface: "input" } },
    { field: "description", type: "text", meta: { interface: "input-multiline" } },
    { field: "photo", type: "uuid", meta: { interface: "file-image", special: ["file"], note: "Загрузите фото с ПК (приоритетнее текстового пути ниже)" }, schema: { foreign_key_table: "directus_files", foreign_key_column: "id" } },
    { field: "image", type: "string", meta: { interface: "input", note: "Резервный путь к статическому файлу (/assets/images/...)" } },
    { field: "sort", type: "integer", meta: { interface: "input" } },
    { field: "is_active", type: "boolean", schema: { default_value: true }, meta: { interface: "boolean" } }
  ]);

  await ensureCollection(token, "gallery", { icon: "photo_library", note: "Фотогалерея /photogallery" }, [
    { field: "title", type: "string", meta: { interface: "input" } },
    { field: "alt", type: "string", meta: { interface: "input" } },
    { field: "category", type: "string", meta: { interface: "select-dropdown", options: { choices: [{ text: "Барн 70", value: "barn-70" }, { text: "Барн 130", value: "barn-130" }, { text: "Баня и чан", value: "banya" }, { text: "Территория", value: "territory" }, { text: "Зима", value: "winter" }, { text: "Лето", value: "summer" }] } } },
    { field: "photo", type: "uuid", meta: { interface: "file-image", special: ["file"], note: "Загрузите фото с ПК (автоматически конвертируется в WebP)" }, schema: { foreign_key_table: "directus_files", foreign_key_column: "id" } },
    { field: "image", type: "string", meta: { interface: "input", note: "Резервный путь к статическому файлу (/assets/images/...)" } },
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

  await ensurePublicReadPermissions(token);
  await seedSingletonIfEmpty(token, "site_settings", SEED_SITE_SETTINGS);
  await seedItemsIfEmpty(token, "houses", SEED_HOUSES);
  const syncCopy = process.env.SYNC_COPY === "1";
  if (syncCopy) {
    await req("/items/site_settings", {
      method: "PATCH",
      body: JSON.stringify({
        seasonal_banner_title: SEED_SITE_SETTINGS.seasonal_banner_title,
        seasonal_banner_text: SEED_SITE_SETTINGS.seasonal_banner_text
      })
    }, token);
    console.log("+ Synced seasonal banner copy in site_settings");
  }

  // Дозаполняем новые поля УТП (и при SYNC_COPY=1 обновляем тексты) у существующих домов
  const existingHousesRes = await req("/items/houses?limit=20", { method: "GET" }, token);
  for (const row of existingHousesRes.json?.data || []) {
    const template = SEED_HOUSES.find((h) => h.slug === row.slug);
    if (!template) continue;
    const patch = {};
    if (!row.utp_bullets) patch.utp_bullets = template.utp_bullets;
    if (!row.highlights) patch.highlights = template.highlights;
    if (!row.amenities) patch.amenities = template.amenities;
    if (syncCopy) {
      patch.summary = template.summary;
      patch.description = template.description;
    }
    if (Object.keys(patch).length > 0) {
      await req(`/items/houses/${row.id}`, { method: "PATCH", body: JSON.stringify(patch) }, token);
      console.log(`+ Patched fields for house: ${row.slug}`);
    }
  }
  await seedItemsIfEmpty(token, "services", SEED_SERVICES);
  await seedItemsIfEmpty(token, "gallery", SEED_GALLERY);
  await seedItemsIfEmpty(token, "faq", SEED_FAQ);
  await seedItemsIfEmpty(token, "legal_docs", SEED_LEGAL_DOCS);

  console.log("Directus schema + data + public permissions seed complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
