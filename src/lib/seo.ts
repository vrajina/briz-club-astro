import type { FaqItem, GalleryItem, HouseItem, ServiceItem, SiteSettings } from "../data/fallback";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildResortSchema(settings: SiteSettings) {
  const baseUrl = settings.site_url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Resort",
    "@id": `${baseUrl}/#resort`,
    name: settings.brand_name,
    url: baseUrl,
    image: `${baseUrl}/assets/images/hero-winter.jpg`,
    logo: `${baseUrl}/assets/images/logo-briz-green.png`,
    telephone: settings.phone,
    email: settings.email,
    priceRange: "₽₽₽",
    checkinTime: "14:00",
    checkoutTime: "12:00",
    numberOfRooms: 13,
    address: {
      "@type": "PostalAddress",
      addressCountry: "RU",
      addressRegion: "Самарская область",
      addressLocality: "с.п. Курумоч",
      streetAddress: "81-й квартал Большецаревщинского участкового лесничества, 5Б"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: settings.geo_lat,
      longitude: settings.geo_lng
    },
    sameAs: [
      settings.vk_url,
      settings.telegram_url,
      `https://yandex.ru/maps/org/briz/${settings.yandex_org_id}/`
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      bestRating: "5",
      worstRating: "1",
      ratingCount: "180"
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Русская баня на дровах", value: true },
      { "@type": "LocationFeatureSpecification", name: "Сибирский банный чан", value: true },
      { "@type": "LocationFeatureSpecification", name: "Завтрак включён", value: true },
      { "@type": "LocationFeatureSpecification", name: "Бесплатная парковка", value: true },
      { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Первая линия Волги", value: true }
    ]
  };
}

export function buildBreadcrumbSchema(baseUrl: string, items: BreadcrumbItem[]) {
  const cleanBase = baseUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${cleanBase}${item.url}`
    }))
  };
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

export function buildHouseOfferSchema(settings: SiteSettings, house: HouseItem) {
  const baseUrl = settings.site_url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    name: `${house.name} — ${settings.brand_name}`,
    description: house.description,
    url: `${baseUrl}/${house.slug}`,
    image: house.photos.map((p) => `${baseUrl}${p.src}`),
    occupancy: {
      "@type": "QuantitativeValue",
      minValue: 1,
      maxValue: house.max_guests
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "RUB",
      price: house.price_from,
      availability: "https://schema.org/InStock",
      url: `${baseUrl}/booking?room-type=${house.kontur_room_type_id}`
    }
  };
}

export function buildNewYearEventSchema(settings: SiteSettings) {
  const baseUrl = settings.site_url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Новый год 2027 и январские каникулы на базе отдыха «Бриз»",
    startDate: "2026-12-31T14:00:00+04:00",
    endDate: "2027-01-08T12:00:00+04:00",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    image: [`${baseUrl}/assets/images/hero-winter.jpg`],
    description: "Встреча Нового года 2027 (31 декабря — 3 января) и рождественские каникулы (3–8 января) в тёплых барнхаусах на берегу Волги под Самарой.",
    location: {
      "@type": "Place",
      name: settings.brand_name,
      address: settings.address
    },
    organizer: {
      "@type": "Organization",
      name: settings.legal_entity,
      url: baseUrl
    }
  };
}

export function buildServicesCatalogSchema(settings: SiteSettings, services: ServiceItem[]) {
  const baseUrl = settings.site_url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `Услуги и сезонный прокат — ${settings.brand_name}`,
    url: `${baseUrl}/services`,
    itemListElement: services.map((s, idx) => ({
      "@type": "Offer",
      position: idx + 1,
      itemOffered: {
        "@type": "Service",
        name: s.title,
        description: s.description,
        image: s.image.startsWith("http") ? s.image : `${baseUrl}${s.image}`,
        provider: {
          "@type": "Resort",
          "@id": `${baseUrl}/#resort`,
          name: settings.brand_name
        }
      }
    }))
  };
}

export function buildGallerySchema(settings: SiteSettings, gallery: GalleryItem[]) {
  const baseUrl = settings.site_url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `Фотогалерея — ${settings.brand_name}`,
    url: `${baseUrl}/photogallery`,
    associatedMedia: gallery.slice(0, 24).map((item) => ({
      "@type": "ImageObject",
      contentUrl: item.src.startsWith("http") ? item.src : `${baseUrl}${item.src}`,
      name: item.title,
      description: item.alt
    }))
  };
}
