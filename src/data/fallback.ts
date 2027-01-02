export interface SiteSettings {
  brand_name: string;
  site_url: string;
  phone: string;
  phone_raw: string;
  email: string;
  vk_url: string;
  telegram_url: string;
  address: string;
  geo_lat: number;
  geo_lng: number;
  yandex_org_id: string;
  yandex_metrika_id: string;
  vk_pixel_id: string;
  yandex_webmaster_code: string;
  google_verification_code: string;
  custom_head_html: string;
  custom_body_html: string;
  legal_entity: string;
  legal_inn: string;
  legal_ogrn: string;
  legal_address: string;
  work_hours: string;
  checkin_time: string;
  checkout_time: string;
  kontur_hotel_id: string;
  kontur_widget_token: string;
  seasonal_banner_enabled: boolean;
  seasonal_banner_badge: string;
  seasonal_banner_title: string;
  seasonal_banner_text: string;
  seasonal_banner_url: string;
}

export interface HouseItem {
  slug: string;
  kontur_room_type_id: string;
  name: string;
  short_name: string;
  count: number;
  area_m2: string;
  base_guests: number;
  max_guests: number;
  rooms_label: string;
  price_from: number;
  badge: string;
  summary: string;
  description: string;
  utp_bullets: string[];
  highlights: string[];
  amenities: string[];
  photos: { src: string; alt: string }[];
  seo: {
    title: string;
    description: string;
    h1: string;
    hero_subtitle: string;
  };
}

export interface ServiceItem {
  slug: string;
  title: string;
  category: "spa" | "winter" | "summer" | "cafe" | "all";
  category_label: string;
  price_label: string;
  description: string;
  image: string;
  alt: string;
  gallery?: { src: string; alt: string }[];
  featured_on_home?: boolean;
}

export interface GalleryItem {
  src: string;
  alt: string;
  title: string;
  category: "barn-70" | "barn-130" | "territory" | "banya" | "winter" | "summer";
  category_label: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  page_slug: string;
}

export interface LegalDoc {
  slug: "policy" | "offer" | "rules" | "consent";
  title: string;
  h1: string;
  description: string;
  updated_at: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const FALLBACK_SETTINGS: SiteSettings = {
  brand_name: "База отдыха «Бриз»",
  site_url: process.env.PUBLIC_SITE_URL || "https://briz.club",
  phone: "+7 (937) 201-44-44",
  phone_raw: "+79372014444",
  email: process.env.SITE_EMAIL || "info@briz.club",
  vk_url: "https://vk.com/briz.club",
  telegram_url: "https://t.me/briz_club",
  address: "Самарская обл., Волжский р-н, с.п. Курумоч, 81-й квартал Большецаревщинского участкового лесничества, 5Б",
  geo_lat: 53.4718,
  geo_lng: 50.0384,
  yandex_org_id: "227400604591",
  yandex_metrika_id: process.env.PUBLIC_YANDEX_METRIKA_ID || "93154641",
  vk_pixel_id: "",
  yandex_webmaster_code: "",
  google_verification_code: "",
  custom_head_html: "",
  custom_body_html: "",
  legal_entity: "ООО «Лагуна»",
  legal_inn: "6316275130",
  legal_ogrn: "1216300052352",
  legal_address: "443031, Самарская область, г. Самара, ул. Солнечная, зд. 60, пом. 3Н",
  work_hours: "Ежедневно 09:00–21:00",
  checkin_time: "после 14:00",
  checkout_time: "до 12:00",
  kontur_hotel_id: process.env.KONTUR_HOTEL_ID || "1292",
  kontur_widget_token: process.env.KONTUR_WIDGET_TOKEN || "",
  seasonal_banner_enabled: true,
  seasonal_banner_badge: "🎄 Новый год 2027 · 31 декабря — 8 января",
  seasonal_banner_title: "Новый год и\u00A0январские каникулы в\u00A0сосновом лесу на\u00A0берегу Волги",
  seasonal_banner_text: "Заснеженные ели, мерцание праздничных огней и\u00A0аромат хвои! Семейные вечера в\u00A0уютных домах, душевные встречи с\u00A0друзьями у\u00A0камина, горячий сибирский чан под\u00A0звёздным небом и\u00A0тепло бани. Оставьте городскую суету позади, окунитесь в\u00A0волшебство зимнего леса и\u00A0разделите эти мгновения с\u00A0любимыми людьми.",
  seasonal_banner_url: "/new-year"
};

export const FALLBACK_HOUSES: HouseItem[] = [
  {
    slug: "barn-70",
    kontur_room_type_id: "254819",
    name: "«Барн-Хаус», 70",
    short_name: "Барн 70",
    count: 8,
    area_m2: "70 м²",
    base_guests: 4,
    max_guests: 5,
    rooms_label: "3 комнаты (2 спальни + кухня-гостиная)",
    price_from: 8000,
    badge: "8 коттеджей · до 5 гостей",
    summary: "Уютный двухэтажный барнхаус с\u00A0панорамными окнами, где так приятно начать день с\u00A0чашки кофе, любоваться Волгой и\u00A0проводить время с\u00A0близкими. На\u00A0первом этаже\u00A0— стильная спальня и\u00A0кухня, на\u00A0втором\u00A0— светлая мансарда. Отличный вариант для\u00A0семьи или небольшой компании до\u00A04\u00A0человек.",
    description: "Стильный барнхаус, куда приезжают всей семьёй, приглашают вторую половинку или наслаждаются отдыхом соло. Продуманная планировка, бытовая техника и\u00A0хорошая шумоизоляция делают дом комфортным для\u00A0проживания как на\u00A0несколько дней, так и\u00A0на\u00A0более долгий срок.\n\nВнизу находится кухня с\u00A0обеденной зоной, где с\u00A0большим удовольствием готовят кулинарные шедевры и\u00A0ещё с\u00A0большим удовольствием съедают их за\u00A0общим столом. Здесь же можно «раствориться» в\u00A0интересной книге, поиграть в\u00A0настольные игры или просто насладиться природной красотой, открывающейся через панорамные окна. На\u00A0этом же этаже расположены комната с\u00A0двуспальной кроватью и\u00A0просторный санузел с\u00A0душем. Наверху\u00A0— открытая мансарда с\u00A0двумя односпальными кроватями: их можно сдвинуть или оставить отдельно. Если гостей больше, мы можем добавить одно дополнительное место\u00A0— кресло-кровать или матрас.",
    utp_bullets: [
      "Стиральная машина",
      "Кухня с плитой и СВЧ",
      "Терраса и гриль"
    ],
    highlights: [
      "70 м² · 4 основных + 1 доп. место (до 5 гостей)",
      "Завтрак включён в стоимость проживания",
      "Спальня на 1 этаже + мансарда на 2 этаже + кухня-гостиная",
      "Терраса и собственная мангальная зона у дома",
      "Санузел с душем, стиральная машина, фен, полотенца",
      "Бесплатная парковка, Wi-Fi, кондиционер и тёплые полы"
    ],
    amenities: [
      "Панорамное остекление в сосновый лес",
      "Двуспальная кровать King-size + спальные места на мансарде",
      "Кухня: варочная панель, холодильник, чайник, СВЧ, набор посуды",
      "Smart TV и стабильный Wi-Fi",
      "Стиральная машина, гладильные принадлежности, фен",
      "Индивидуальная мангальная зона и уличная мебель на террасе"
    ],
    photos: [
      { src: "/assets/images/barn70-winter-day-1.jpg", alt: "Коттедж Барн-Хаус 70 днём зимой" },
      { src: "/assets/images/barn70-winter-day-2.jpg", alt: "Барн-Хаус 70 в зимнем сосновом лесу" },
      { src: "/assets/images/house-bedroom-1.jpg?v=2", alt: "Спальня на первом этаже Барн-Хаус 70" },
      { src: "/assets/images/house-bedroom-loft.jpg?v=2", alt: "Спальня Барн-Хаус 70" },
      { src: "/assets/images/barn70-bedroom-2f.jpg", alt: "Спальня второго этажа Барн-Хаус 70" },
      { src: "/assets/images/barn70-pergola-1.jpg", alt: "Крытая пергола у коттеджа Барн-Хаус 70" },
      { src: "/assets/images/barn70-mansard-new.jpg", alt: "Уютная мансарда Барн-Хаус 70" },
      { src: "/assets/images/barn70-bathroom-1.jpg", alt: "Санузел с душем в Барн-Хаус 70" },
      { src: "/assets/images/barn70-stairs.jpg", alt: "Лестница на второй этаж Барн-Хаус 70" },
      { src: "/assets/images/barn70-window-view.jpg", alt: "Зимний вид из окна Барн-Хаус 70" },
      { src: "/assets/images/barn70-winter-day.jpg", alt: "Фасад коттеджа Барн-Хаус 70 днём зимой" },
      { src: "/assets/images/barn70-winter-evening.jpg", alt: "Коттедж Барн-Хаус 70 зимой в вечерней подсветке среди сосен" },
      { src: "/assets/images/house-living-window.jpg", alt: "Панорамная гостиная в Барн-Хаус 70" },
      { src: "/assets/images/house-kitchen.jpg", alt: "Кухня-гостиная с полным оснащением в Барн-Хаус 70" },
      { src: "/assets/images/house-mezzanine.jpg", alt: "Уютная мансарда второго этажа Барн-Хаус 70" },
      { src: "/assets/images/house-exterior-5.jpg", alt: "Фасад коттеджа Барн-Хаус 70 в сосновом лесу базы отдыха Бриз" },
      { src: "/assets/images/house-bathroom.jpg", alt: "Санузел с душем и стиральной машиной в Барн-Хаус 70" },
      { src: "/assets/images/real-terrace.jpg", alt: "Терраса и зона отдыха у дома Барн-Хаус 70" }
    ],
    seo: {
      title: "Барн-Хаус 70 (до 5 гостей) — снять домик на Волге | База «Бриз»",
      description: "Аренда тёплого коттеджа Барн-Хаус 70 м² в сосновом лесу под Самарой (Курумоч, 1-я линия Волги). До 5 гостей, завтрак включён, терраса и мангал, от 8 000 ₽/сутки.",
      h1: "Коттедж «Барн-Хаус», 70",
      hero_subtitle: "70 м² · до 5 гостей · завтрак включён · терраса и мангальная зона в сосновом лесу"
    }
  },
  {
    slug: "barn-130",
    kontur_room_type_id: "254820",
    name: "«Барн-хаус», 130",
    short_name: "Барн 130",
    count: 5,
    area_m2: "130 м²",
    base_guests: 6,
    max_guests: 8,
    rooms_label: "4 комнаты (2 изолированные спальни + кабинет + двусветная гостиная)",
    price_from: 12000,
    badge: "5 коттеджей · до 8 гостей · камин",
    summary: "Просторный, уютный дом с\u00A0двусветной гостиной и\u00A0дровяным камином, где приятно собираться за\u00A0неспешными завтраками, смотреть любимые фильмы и\u00A0разговаривать до\u00A0поздней ночи. Три отдельные комнаты для\u00A0сна и\u00A0два санузла\u00A0— чтобы с\u00A0удовольствием проводить время вместе, сохраняя личное пространство каждого.",
    description: "Просторный двухэтажный дом среди сосен на\u00A0берегу Волги\u00A0— место, где приятно собраться всей семьёй или провести несколько дней в\u00A0компании друзей.\n\nНачните утро с\u00A0чашечки кофе, любуясь природой через панорамные окна, приготовьте любимые блюда на\u00A0огне, а\u00A0вечером соберитесь у\u00A0камина за\u00A0душевными разговорами и\u00A0настольными играми.\n\nНа\u00A0первом этаже расположены кухня с\u00A0обеденной зоной, гостиная с\u00A0камином, просторный санузел с\u00A0душем и\u00A0отдельная комната с\u00A0двуспальным раскладным диваном, которую можно использовать как спальню или кабинет.\n\nНа\u00A0втором этаже\u00A0— две уютные спальни и\u00A0отдельный туалет.\n\nУ\u00A0каждого из\u00A0пяти домов есть собственная мангальная зона с\u00A0шампурами и\u00A0решёткой для\u00A0барбекю. Хорошая шумоизоляция и\u00A0вся необходимая бытовая техника сделают комфортным как отдых на\u00A0выходных, так и\u00A0длительное проживание.",
    utp_bullets: [
      "Дровяной камин",
      "2 санузла и халаты",
      "Терраса и мангальная зона"
    ],
    highlights: [
      "130 м² · 6 основных + 2 доп. места (до 8 гостей)",
      "Двусветная гостиная с настоящим дровяным камином",
      "2 изолированные спальни на 2 этаже + комната на 1 этаже",
      "2 санузла, махровые халаты, посудомоечная и стиральная машины",
      "Собственная уличная мангальная зона с шампурами и решёткой",
      "Завтрак включён в стоимость проживания"
    ],
    amenities: [
      "Дровяной камин в двусветной гостиной",
      "Две изолированные спальни на втором этаже + комната на первом",
      "Два санузла (душ + отдельный санузел на 2 этаже)",
      "Халаты, тапочки, фен, косметические принадлежности",
      "Полноразмерная кухня с посудой на 8 персон",
      "Терраса и уличная мангальная зона у дома"
    ],
    photos: [
      { src: "/assets/images/barn130-new-1.jpg", alt: "Коттеджи Барн-хаус 130 в зимнем солнце" },
      { src: "/assets/images/barn130-new-2.jpg", alt: "Барн-хаус 130 и детская площадка рядом с домом" },
      { src: "/assets/images/barn130-kitchen-1.jpg", alt: "Кухня-гостиная в Барн-хаус 130" },
      { src: "/assets/images/barn130-bedroom-2f-1.jpg", alt: "Спальня на втором этаже Барн-хаус 130" },
      { src: "/assets/images/barn130-sofa-room-1.jpg", alt: "Комната с раскладным диваном в Барн-хаус 130" },
      { src: "/assets/images/barn130-shower-1.jpg", alt: "Душевая в Барн-хаус 130" },
      { src: "/assets/images/barn130-winter-day.jpg", alt: "Коттеджи Барн-хаус 130 зимой днём с дымоходом камина и террасой" },
      { src: "/assets/images/barn130-winter-evening.jpg", alt: "Панорамный фасад коттеджа Барн-хаус 130 в вечерних огнях" },
      { src: "/assets/images/barn130-lights.jpg", alt: "Вечерний вид на Барн-хаус 130 и праздничную ель" },
      { src: "/assets/images/barn130-pine-evening.jpg", alt: "Коттедж Барн-хаус 130 среди светящихся сосен" },
      { src: "/assets/images/barn130-kitchen-partial.jpg", alt: "Новогодний интерьер и часть кухни в Барн-хаус 130" }
    ],
    seo: {
      title: "Барн-хаус 130 с камином (до 8 гостей) — коттедж на Волге | «Бриз»",
      description: "Просторный двухэтажный коттедж Барн-хаус 130 м² на берегу Волги в Курумоче: до 8 гостей, дровяной камин, 2 санузла, мангальная зона, завтрак включён, от 12 000 ₽/сутки.",
      h1: "Коттедж «Барн-хаус», 130",
      hero_subtitle: "130 м² · до 8 гостей · дровяной камин · 2 санузла · мангальная зона у дома"
    }
  }
];

export const FALLBACK_SERVICES: ServiceItem[] = [
  {
    slug: "rink",
    title: "Каток под открытым небом",
    category: "winter",
    category_label: "Зима",
    price_label: "Прокат коньков от 300 ₽ / час",
    description: "Расчищенный открытый каток на территории базы с тёплыми вечерними гирляндами и помощником фигуриста для детей.",
    image: "/assets/images/service-rink-1.jpg",
    alt: "Вечерний каток под открытым небом на базе отдыха Бриз",
    gallery: [
      { src: "/assets/images/service-rink-1.jpg", alt: "Каток с помощником фигуриста и вечерними гирляндами" },
      { src: "/assets/images/service-rink-2.jpg", alt: "Вечерний каток на территории базы отдыха Бриз" },
      { src: "/assets/images/service-rink-3.jpg", alt: "Ледовая площадка в огнях на базе отдыха Бриз" }
    ],
    featured_on_home: true
  },
  {
    slug: "tubing",
    title: "Прокат тюбингов",
    category: "winter",
    category_label: "Зима",
    price_label: "от 300 ₽ / час",
    description: "Зимние ватрушки для детей и взрослых — прокат доступен у администрации ежедневно.",
    image: "/assets/images/service-tubing-1.jpg",
    alt: "Прокат тюбингов на базе отдыха Бриз",
    featured_on_home: true
  },
  {
    slug: "grill-dome",
    title: "Гриль-купол с барбекю",
    category: "all",
    category_label: "Круглый год",
    price_label: "По записи у администратора",
    description: "Панорамная прозрачная купольная беседка с очагом-барбекю, вытяжкой и гирляндами — уютные ужины у живого огня в любую погоду.",
    image: "/assets/images/service-dome-2.jpg",
    alt: "Панорамный гриль-купол с барбекю в вечерних огнях на базе отдыха Бриз",
    gallery: [
      { src: "/assets/images/service-dome-2.jpg", alt: "Гриль-купол с барбекю снаружи в вечерней подсветке" },
      { src: "/assets/images/service-dome-1.jpg", alt: "Очаг-барбекю и уютная зона отдыха внутри гриль-купола" }
    ],
    featured_on_home: true
  },
  {
    slug: "russkaya-banya",
    title: "Русская баня и сибирский банный чан",
    category: "spa",
    category_label: "Баня и SPA",
    price_label: "от 3 000 ₽ / 2 часа",
    description: "Уютная баня на берёзовых дровах с мягким паром, ароматными вениками и чаепитием в комнате отдыха — идеально в паре с горячим сибирским чаном.",
    image: "/assets/images/banya-chan.jpg?v=2",
    alt: "Русская баня и сибирский банный чан на деревянном настиле у Волги",
    featured_on_home: true
  },
  {
    slug: "sibirskiy-chan",
    title: "Сибирский банный чан на дровах",
    category: "spa",
    category_label: "Баня и SPA",
    price_label: "5 000 ₽ / 3 часа",
    description: "Парение под открытым небом среди сосен с хвойным или цитрусовым запариванием. Вода прогревается до комфортных 38–42 °C на берёзовых дровах.",
    image: "/assets/images/service-kupel.jpg?v=2",
    alt: "Сибирский банный чан на дровах в вечерних гирляндах среди сосен",
    featured_on_home: true
  },
  {
    slug: "bbq-set",
    title: "Дрова, уголь, решётки и розжиг",
    category: "all",
    category_label: "Круглый год",
    price_label: "от 350 ₽",
    description: "У каждого барнхауса — своя мангальная зона. Берёзовые дрова для камина, уголь, решётки, шампуры и розжиг всегда есть у администратора.",
    image: "/assets/images/service-bbq.jpg",
    alt: "Мангальная зона с дровами и углём у коттеджа",
    featured_on_home: true
  }
];

export const FALLBACK_GALLERY: GalleryItem[] = [
  // === НОВЫЕ ФОТО (поставлены первыми по всем категориям) ===
  // Барн 70 — новые и обновлённые спальни
  { src: "/assets/images/barn70-winter-day-1.jpg", alt: "Коттедж Барн-Хаус 70 днём зимой", title: "Барн-Хаус 70 — зимний день", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-winter-day-2.jpg", alt: "Барн-Хаус 70 среди заснеженных сосен днём", title: "Барн-Хаус 70 — зимний день", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-winter-day-3.jpg", alt: "Зимний фасад коттеджа Барн-Хаус 70", title: "Барн-Хаус 70 — зимний день", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-winter-day-4.jpg", alt: "Коттеджи Барн-Хаус 70 в ясный зимний день", title: "Барн-Хаус 70 — зимний день", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/house-bedroom-1.jpg?v=2", alt: "Спальня первого этажа Барн-Хаус 70", title: "Спальня в\u00A0Барн\u00A070", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/house-bedroom-loft.jpg?v=2", alt: "Спальня Барн-Хаус 70", title: "Спальня Барн\u00A070", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-bedroom-2f.jpg", alt: "Спальня на втором этаже Барн-Хаус 70", title: "Спальня 2\u00A0этаж Барн\u00A070", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-mansard-new.jpg", alt: "Уютная мансарда второго этажа Барн-Хаус 70", title: "Уютная мансарда Барн\u00A070", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-window-view.jpg", alt: "Зимний вид из панорамного окна Барн-Хаус 70", title: "Зимний вид из\u00A0окна Барн\u00A070", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-stairs.jpg", alt: "Деревянная лестница на второй этаж в Барн-Хаус 70", title: "Лестница Барн\u00A070", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-bathroom-1.jpg", alt: "Санузел с душевой в Барн-Хаус 70", title: "Уборная Барн\u00A070", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-bathroom-2.jpg", alt: "Интерьер санузла в Барн-Хаус 70", title: "Уборная Барн\u00A070", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-pergola-1.jpg", alt: "Крытая пергола у коттеджа Барн-Хаус 70 зимой", title: "Пергола Барн\u00A070", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-pergola-2.jpg", alt: "Зона отдыха под перголой у Барн-Хаус 70", title: "Пергола Барн\u00A070", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-pergola-3.jpg", alt: "Пергола и мангальная зона у Барн-Хаус 70", title: "Пергола Барн\u00A070", category: "barn-70", category_label: "Барн 70" },

  // Барн 130 — новые фото
  { src: "/assets/images/barn130-new-1.jpg", alt: "Коттеджи Барн-хаус 130 в зимнем солнце", title: "Барн-хаус 130 — зимний день", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-new-2.jpg", alt: "Коттедж Барн-хаус 130 и детская площадка", title: "Барн-хаус 130 и\u00A0детская площадка", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-kitchen-1.jpg", alt: "Оборудованная кухня в коттедже Барн-хаус 130", title: "Кухня Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-kitchen-2.jpg", alt: "Кухонная зона и обеденный стол Барн-хаус 130", title: "Кухня Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-bedroom-2f-1.jpg", alt: "Спальня на втором этаже Барн-хаус 130", title: "Спальня 2\u00A0этаж Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-bedroom-2f-2.jpg", alt: "Интерьер спальни второго этажа Барн-хаус 130", title: "Спальня 2\u00A0этаж Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-bedroom-2f-3.jpg", alt: "Уютная спальня на втором этаже Барн-хаус 130", title: "Спальня 2\u00A0этаж Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-bedroom-2f-4.jpg", alt: "Спальная комната на 2 этаже в Барн-хаус 130", title: "Спальня 2\u00A0этаж Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-bedroom-2f-5.jpg", alt: "Вторая изолированная спальня Барн-хаус 130", title: "Спальня 2\u00A0этаж Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-bedroom-2f-6.jpg", alt: "Светлая спальня второго этажа Барн-хаус 130", title: "Спальня 2\u00A0этаж Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-bedroom-2f-7.jpg", alt: "Детали интерьера спальни Барн-хаус 130", title: "Спальня 2\u00A0этаж Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-sofa-room-1.jpg", alt: "Отдельная комната с раскладным диваном в Барн-хаус 130", title: "Комната с\u00A0раскладным диваном Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-sofa-room-2.jpg", alt: "Комната-кабинет с раскладным диваном на 1 этаже Барн-хаус 130", title: "Комната с\u00A0раскладным диваном Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-shower-1.jpg", alt: "Просторный санузел с душевой в Барн-хаус 130", title: "Душевая Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-shower-2.jpg", alt: "Душевая зона в коттедже Барн-хаус 130", title: "Душевая Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-shower-3.jpg", alt: "Ванная комната с душем Барн-хаус 130", title: "Душевая Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-shower-4.jpg", alt: "Оснащение душевой комнаты Барн-хаус 130", title: "Душевая Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-wc-2f-1.jpg", alt: "Отдельный санузел на втором этаже Барн-хаус 130", title: "Санузел 2\u00A0этаж Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-wc-2f-2.jpg", alt: "Санузел второго этажа коттеджа Барн-хаус 130", title: "Санузел 2\u00A0этаж Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-hallway.jpg", alt: "Прихожая коттеджа Барн-хаус 130", title: "Прихожая Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-pets-1.jpg", alt: "Лежанка и миски для домашних питомцев в Барн-хаус 130", title: "Для пушистых — Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-pets-2.jpg", alt: "Уголок для питомцев в коттедже Барн-хаус 130", title: "Для пушистых — Барн\u00A0130", category: "barn-130", category_label: "Барн 130" },

  // Баня и чан — новое фото
  { src: "/assets/images/banya-chan-gazebo.jpg", alt: "Сибирский банный чан на дровах рядом с беседкой", title: "Сибирский чан с\u00A0беседкой", category: "banya", category_label: "Баня и чан" },

  // Территория — новые фото
  { src: "/assets/images/territory-admin-new.jpg", alt: "Здание администрации базы отдыха Бриз зимой", title: "Администрация базы «Бриз»", category: "territory", category_label: "Территория" },
  { src: "/assets/images/territory-winter-1.jpg", alt: "Зимняя территория базы отдыха Бриз среди сосен", title: "Территория базы «Бриз»", category: "territory", category_label: "Территория" },
  { src: "/assets/images/territory-winter-2.jpg", alt: "Заснеженные дорожки и коттеджи базы отдыха Бриз", title: "Территория базы «Бриз»", category: "territory", category_label: "Территория" },
  { src: "/assets/images/territory-winter-3.jpg", alt: "Прогулочная зона базы отдыха Бриз зимой", title: "Территория базы «Бриз»", category: "territory", category_label: "Территория" },
  { src: "/assets/images/territory-winter-4.jpg", alt: "Зимний пейзаж территории базы отдыха Бриз", title: "Территория базы «Бриз»", category: "territory", category_label: "Территория" },
  { src: "/assets/images/territory-winter-5.jpg", alt: "Сосновый лес и территория базы отдыха Бриз", title: "Территория базы «Бриз»", category: "territory", category_label: "Территория" },
  { src: "/assets/images/territory-evening-1.jpg", alt: "Вечерняя сказка на базе отдыха Бриз в огнях", title: "Вечерняя сказка", category: "territory", category_label: "Территория" },
  { src: "/assets/images/territory-evening-2.jpg", alt: "Зимний вечер и огни на базе отдыха Бриз", title: "Вечерняя сказка", category: "territory", category_label: "Территория" },
  { src: "/assets/images/service-dome-2.jpg", alt: "Гриль-купол в вечерней подсветке на базе отдыха Бриз", title: "Вечерняя сказка — гриль-купол", category: "territory", category_label: "Территория" },
  { src: "/assets/images/territory-evening-3.jpg", alt: "Вечерняя подсветка территории среди сосен", title: "Вечерняя сказка", category: "territory", category_label: "Территория" },
  { src: "/assets/images/service-rink-2.jpg", alt: "Вечерний каток в огнях на базе отдыха Бриз", title: "Вечерняя сказка — каток", category: "territory", category_label: "Территория" },
  { src: "/assets/images/territory-evening-4.jpg", alt: "Вечерние огни базы отдыха Бриз зимой", title: "Вечерняя сказка", category: "territory", category_label: "Территория" },
  { src: "/assets/images/territory-gates.jpg", alt: "Главные ворота базы отдыха Бриз", title: "Главные ворота «Бриза»", category: "territory", category_label: "Территория" },

  // === ПРЕЖНИЕ ФОТО ===
  { src: "/assets/images/hero-winter.jpg?v=2", alt: "Вечерние барнхаусы базы отдыха Бриз зимой", title: "Зимние барнхаусы в сосновом лесу", category: "winter", category_label: "Зима" },
  { src: "/assets/images/aerial-winter.jpg?v=3", alt: "Панорама базы отдыха Бриз с высоты птичьего полёта", title: "Первая линия Волги с высоты", category: "territory", category_label: "Территория" },
  { src: "/assets/images/banya-chan.jpg?v=2", alt: "Русская баня и сибирский банный чан на берегу Волги", title: "Баня и сибирский чан", category: "banya", category_label: "Баня и чан" },
  { src: "/assets/images/service-kupel.jpg?v=2", alt: "Сибирский банный чан на дровах в вечерних гирляндах", title: "Сибирский чан в вечерних огнях", category: "banya", category_label: "Баня и чан" },
  { src: "/assets/images/house-exterior-5.jpg", alt: "Коттедж Барн-Хаус 70 снаружи", title: "Барн-Хаус 70 — фасад", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/house-living-window.jpg", alt: "Гостиная с панорамным окном Барн-Хаус 70", title: "Панорамная гостиная Барн 70", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/house-mezzanine.jpg", alt: "Мансарда Барн-Хаус 70", title: "Уютная мансарда Барн 70", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/house-pergola.jpg", alt: "Крытая пергола у коттеджа Барн-Хаус 70", title: "Пергола Барн 70", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/house-living-top.jpg", alt: "Гостиная Барн-Хаус 70 вид сверху", title: "Гостиная Барн 70", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/house-second-floor.jpg", alt: "Второй этаж и мансарда Барн-Хаус 70", title: "Второй этаж Барн 70", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn130-kitchen-partial.jpg", alt: "Новогодний интерьер и часть кухни в Барн-хаус 130", title: "Кухня Барн-хаус 130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/real-terrace.jpg", alt: "Терраса с видом на сосновый лес", title: "Утренний кофе на террасе", category: "territory", category_label: "Территория" },
  { src: "/assets/images/service-sup.jpg", alt: "Прогулки на SUP-бордах по Волге", title: "Летние прогулки на SUP-бордах", category: "summer", category_label: "Лето" },
  { src: "/assets/images/winter-active.jpg?v=2", alt: "Вечерняя зимняя аллея базы отдыха Бриз в огнях", title: "Вечерняя аллея в огнях", category: "winter", category_label: "Зима" },
  { src: "/assets/images/barn70-winter-evening.jpg", alt: "Барн-Хаус 70 зимой в вечерней подсветке с ёлкой", title: "Барн-Хаус 70 — зимний вечер", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-winter-day.jpg", alt: "Фасад коттеджа Барн-Хаус 70 днём среди заснеженных сосен", title: "Барн-Хаус 70 — зимний день", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-lights.jpg", alt: "Вечерние коттеджи Барн-Хаус 70 с тёплым светом", title: "Огни Барн-Хаусов 70", category: "barn-70", category_label: "Барн 70" },
  { src: "/assets/images/barn70-tree-evening.jpg", alt: "Наряженная ель у крыльца Барн-Хаус 70", title: "Ель у Барн-Хаус 70", category: "winter", category_label: "Зима" },
  { src: "/assets/images/barn130-winter-evening.jpg", alt: "Вечерний панорамный фасад коттеджа Барн-хаус 130", title: "Барн-хаус 130 — зимний вечер", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-winter-day.jpg", alt: "Большие коттеджи Барн-хаус 130 с трубой камина зимой", title: "Барн-хаус 130 — зимний день", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-lights.jpg", alt: "Барн-хаус 130 в вечерней иллюминации", title: "Подсветка Барн-хауса 130", category: "barn-130", category_label: "Барн 130" },
  { src: "/assets/images/barn130-pine-evening.jpg", alt: "Коттедж Барн-хаус 130 среди светящихся сосен", title: "Барн-хаус 130 среди сосен", category: "winter", category_label: "Зима" },
  { src: "/assets/images/banya-venik.jpg", alt: "Дубовый веник и банные принадлежности в бане Бриз", title: "Веники и пар в бане", category: "banya", category_label: "Баня и чан" },
  { src: "/assets/images/banya-tea.jpg", alt: "Чаепитие в комнате отдыха после бани", title: "Травяной чай после бани", category: "banya", category_label: "Баня и чан" },
  { src: "/assets/images/territory-arch.jpg", alt: "Праздничная фотозона-арка с логотипом Бриз и креслами", title: "Зимняя фотозона «Бриз»", category: "winter", category_label: "Зима" },
  { src: "/assets/images/territory-alley.jpg", alt: "Заснеженная аллея базы отдыха Бриз с вечерними огнями", title: "Вечерняя прогулка по базе", category: "territory", category_label: "Территория" },
  { src: "/assets/images/territory-admin.jpg", alt: "Здание администрации и навигационная стела базы Бриз", title: "Администрация и навигация", category: "territory", category_label: "Территория" },
  { src: "/assets/images/territory-neon.jpg", alt: "Светящаяся вывеска Бриз и новогодняя ель", title: "Вывеска «Бриз» зимой", category: "winter", category_label: "Зима" },
  { src: "/assets/images/service-games.jpg", alt: "Коллекция настольных игр на ресепшене базы Бриз", title: "Настольные игры для гостей", category: "territory", category_label: "Территория" }
];

export const FALLBACK_FAQ: FaqItem[] = [
  {
    question: "Во сколько заезд и выезд? Можно ли приехать раньше?",
    answer: "Заезд — после 14:00, выезд — до 12:00. Ранний заезд и поздний выезд возможны по предварительному согласованию с администратором при наличии свободных домов.",
    page_slug: "/"
  },
  {
    question: "Включён ли завтрак в стоимость проживания?",
    answer: "Да, сытный домашний завтрак включён в базовый тариф проживания для основных гостей. Также в каждом барнхаусе есть полностью оборудованная кухня и собственная мангальная зона.",
    page_slug: "/"
  },
  {
    question: "Сколько домов на базе и не будет ли шумно?",
    answer: "На территории всего 13 отдельных коттеджей (8 Барн-Хаусов 70 и 5 Барн-хаусов 130), расположенных среди сосен на приличном расстоянии друг от друга. У нас действует режим тишины после 22:00 — это место для спокойного отдыха.",
    page_slug: "/"
  },
  {
    question: "Как добраться от Самары и какая дорога зимой?",
    answer: "База находится в 30 минутах езды от Самары (с.п. Курумоч, 81-й квартал Большецаревщинского лесничества, 5Б). До самого въезда проложена ровная асфальтовая дорога, зимой подъезд регулярно чистится.",
    page_slug: "/"
  },
  {
    question: "Как работает бронирование и отмена?",
    answer: "Онлайн-бронирование проходит напрямую на сайте на странице /booking с мгновенным подтверждением и чеком по 54-ФЗ. По стандартному тарифу действует бесплатная отмена за 24 часа до заезда (до 14:00 предыдущего дня).",
    page_slug: "/"
  },
  {
    question: "Можно ли приехать с домашним питомцем?",
    answer: "Да, размещение с воспитанными питомцами возможно по предварительному согласованию с администратором до оформления бронирования — уточните детали по телефону +7 (937) 201-44-44.",
    page_slug: "/"
  },
  {
    question: "Чем заняться на базе отдыха зимой и летом?",
    answer: "Зимой гостей ждут открытый каток под гирляндами, прокат коньков и тюбингов, панорамный гриль-купол с барбекю, прогулки по сосновому лесу, русская баня на дровах и горячий сибирский чан. Летом — первая линия Волги, пирс, прогулки на SUP-бордах, каяках, лодках и велосипедах.",
    page_slug: "/"
  },
  {
    question: "Нужно ли заранее бронировать баню и сибирский чан?",
    answer: "Да, рекомендуем заказывать баню и сибирский чан минимум за 3–4 часа (а на выходные и праздники — при бронировании коттеджа), так как растопка чана на дровах занимает около 3 часов.",
    page_slug: "banya-i-chan"
  },
  {
    question: "Какие даты доступны на Новый год 2027 и январские каникулы?",
    answer: "Основной праздничный заезд — с 31 декабря по 3 января, рождественские каникулы — с 3 по 8 января. Актуальную занятость и стоимость по каждому барнхаусу можно посмотреть в режиме реального времени на странице /booking.",
    page_slug: "new-year"
  },
  {
    question: "Включены ли баня и сибирский чан в новогоднее проживание?",
    answer: "Баня и сибирский чан оплачиваются отдельно и требуют предварительного бронирования у администратора: на всю территорию базы они в единственном экземпляре, поэтому на праздничные даты рекомендуем закрепить удобное время сразу при бронировании коттеджа.",
    page_slug: "new-year"
  }
];

export const FALLBACK_LEGAL_DOCS: LegalDoc[] = [
  {
    slug: "policy",
    title: "Политика конфиденциальности — База отдыха «Бриз»",
    h1: "Политика конфиденциальности и обработки персональных данных",
    description: "Политика ООО «Лагуна» (база отдыха «Бриз», briz.club) в отношении обработки и защиты персональных данных в соответствии с 152-ФЗ.",
    updated_at: "01.12.2026",
    sections: [
      {
        heading: "1. Общие положения",
        paragraphs: [
          "Настоящая Политика определяет порядок обработки и защиты персональных данных пользователей сайта https://briz.club оператором ООО «Лагуна» (ИНН 6316275130, ОГРН 1216300052352, юридический адрес: 443031, Самарская область, г. Самара, ул. Солнечная, зд. 60, пом. 3Н) в соответствии с Федеральным законом № 152-ФЗ «О персональных данных».",
          "Использование сайта и оформление бронирования означает безоговорочное согласие пользователя с условиями настоящей Политики."
        ]
      },
      {
        heading: "2. Состав и цели обработки данных",
        paragraphs: [
          "Обрабатываемые данные: фамилия, имя, отчество, номер телефона, адрес электронной почты, данные о выбранных датах проживания и количестве гостей, а также обезличенные технические данные (файлы cookie, параметры посещения в Яндекс.Метрике).",
          "Цели обработки: оформление и исполнение договора бронирования и оказания гостиничных услуг, обратная связь с гостем, выполнение требований законодательства РФ (включая 54-ФЗ и регистрационный учёт), улучшение качества сервиса."
        ]
      },
      {
        heading: "3. Хранение, защита и контакты оператора",
        paragraphs: [
          "Хранение и обработка персональных данных граждан РФ осуществляются с использованием баз данных, расположенных на территории Российской Федерации.",
          "По вопросам отзыва согласия или уточнения данных направляйте обращение на электронную почту info@briz.club или по телефону +7 (937) 201-44-44."
        ]
      }
    ]
  },
  {
    slug: "offer",
    title: "Договор публичной оферты — База отдыха «Бриз»",
    h1: "Договор публичной оферты на оказание услуг размещения",
    description: "Публичная оферта ООО «Лагуна» на бронирование и оказание услуг проживания на базе отдыха «Бриз».",
    updated_at: "01.12.2026",
    sections: [
      {
        heading: "1. Предмет договора",
        paragraphs: [
          "ООО «Лагуна» (Исполнитель) предлагает любому дееспособному физическому или юридическому лицу (Заказчику) заключить договор на оказание услуг временного размещения в коттеджах базы отдыха «Бриз» (Самарская обл., Волжский р-н, с.п. Курумоч, 81-й квартал Большецаревщинского участкового лесничества, 5Б).",
          "Акцептом оферты является оформление заявки и внесение предоплаты через модуль онлайн-бронирования на странице https://briz.club/booking или по реквизитам Исполнителя."
        ]
      },
      {
        heading: "2. Порядок бронирования, оплаты и отмены",
        paragraphs: [
          "Актуальная стоимость, условия тарифа, размер предоплаты и сроки бесплатной отмены отображаются непосредственно в модуле онлайн-бронирования до момента оплаты.",
          "По стандартному тарифу бесплатная отмена бронирования возможна не позднее чем за 24 часа до расчётного часа заезда (до 14:00 предыдущего дня). Для праздничных периодов могут действовать особые условия возврата, указанные в тарифе."
        ]
      },
      {
        heading: "3. Реквизиты Исполнителя",
        paragraphs: [
          "ООО «Лагуна», ИНН 6316275130, ОГРН 1216300052352, адрес: 443031, Самарская область, г. Самара, ул. Солнечная, зд. 60, пом. 3Н. Телефон: +7 (937) 201-44-44, e-mail: info@briz.club."
        ]
      }
    ]
  },
  {
    slug: "rules",
    title: "Правила проживания — База отдыха «Бриз»",
    h1: "Правила проживания и пребывания на территории базы отдыха «Бриз»",
    description: "Время заезда и выезда, режим тишины, пожарная безопасность и правила комфортного отдыха в барнхаусах «Бриз».",
    updated_at: "01.12.2026",
    sections: [
      {
        heading: "1. Заезд, выезд и регистрация",
        paragraphs: [
          "Расчётный час заезда — после 14:00, выезда — до 12:00. При заселении необходимо предъявить документ, удостоверяющий личность (паспорт РФ).",
          "Количество проживающих гостей не должно превышать максимальную вместимость выбранного коттеджа (до 5 человек для Барн-Хаус 70 и до 8 человек для Барн-хаус 130)."
        ]
      },
      {
        heading: "2. Режим тишины и бережное отношение к природе",
        paragraphs: [
          "«Бриз» — территория спокойного семейного и камерного отдыха. Просим соблюдать режим тишины на открытом воздухе с 22:00 до 09:00 и не использовать уличную акустику, мешающую соседям.",
          "Запрещено курение любых табачных изделий, кальянов и вейпов внутри коттеджей, а также запуск фейерверков и пиротехники на территории соснового леса."
        ]
      },
      {
        heading: "3. Безопасность у мангала и камина",
        paragraphs: [
          "Приготовление пищи на открытом огне допускается исключительно в оборудованных мангальных зонах. Разведение костров на грунте и оставление горящего камина или мангала без присмотра запрещено."
        ]
      }
    ]
  },
  {
    slug: "consent",
    title: "Согласие на обработку персональных данных — База отдыха «Бриз»",
    h1: "Согласие на обработку персональных данных",
    description: "Текст согласия пользователя сайта briz.club на обработку персональных данных ООО «Лагуна».",
    updated_at: "01.12.2026",
    sections: [
      {
        heading: "Текст согласия",
        paragraphs: [
          "Оставляя данные на сайте https://briz.club и в модуле онлайн-бронирования, пользователь свободно, своей волей и в своём интересе даёт согласие ООО «Лагуна» (ИНН 6316275130, ОГРН 1216300052352) на обработку персональных данных (ФИО, телефон, e-mail, сведения о бронировании, cookie) с использованием средств автоматизации и без них.",
          "Согласие действует до момента достижения целей обработки или его отзыва путём направления письменного уведомления на адрес электронной почты info@briz.club."
        ]
      }
    ]
  }
];
