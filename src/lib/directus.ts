import {
  FALLBACK_FAQ,
  FALLBACK_GALLERY,
  FALLBACK_HOUSES,
  FALLBACK_LEGAL_DOCS,
  FALLBACK_SERVICES,
  FALLBACK_SETTINGS,
  type FaqItem,
  type GalleryItem,
  type HouseItem,
  type LegalDoc,
  type ServiceItem,
  type SiteSettings
} from "../data/fallback";

const DIRECTUS_URL = (process.env.DIRECTUS_INTERNAL_URL || process.env.DIRECTUS_PUBLIC_URL || "").replace(/\/$/, "");
const DIRECTUS_TOKEN = process.env.DIRECTUS_STATIC_TOKEN || "";

const CATEGORY_LABELS: Record<string, string> = {
  spa: "Баня и SPA",
  winter: "Зима",
  summer: "Лето",
  cafe: "Кафе",
  all: "Круглый год",
  "barn-70": "Барн 70",
  "barn-130": "Барн 130",
  territory: "Территория",
  banya: "Баня и чан"
};

function cleanPatch<T extends Record<string, unknown>>(obj: Partial<T>): Partial<T> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== null && v !== undefined && v !== "") {
      out[k] = v;
    }
  }
  return out as Partial<T>;
}

async function fetchDirectus<T>(path: string): Promise<T | null> {
  if (!DIRECTUS_URL) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1800);
    const headers: Record<string, string> = { Accept: "application/json" };
    if (DIRECTUS_TOKEN) {
      headers.Authorization = `Bearer ${DIRECTUS_TOKEN}`;
    }
    const res = await fetch(`${DIRECTUS_URL}${path}`, {
      headers,
      cache: "no-store",
      signal: controller.signal
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = await res.json();
    return (json?.data ?? null) as T | null;
  } catch {
    return null;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const remote = await fetchDirectus<Partial<SiteSettings>>("/items/site_settings");
  if (!remote) return FALLBACK_SETTINGS;
  const cleaned = cleanPatch(remote);
  if (typeof remote.seasonal_banner_enabled === "boolean") {
    cleaned.seasonal_banner_enabled = remote.seasonal_banner_enabled;
  }
  return { ...FALLBACK_SETTINGS, ...cleaned };
}

export async function getHouses(): Promise<HouseItem[]> {
  const remote = await fetchDirectus<Partial<HouseItem>[]>("/items/houses?sort=price_from");
  if (!remote || remote.length === 0) return FALLBACK_HOUSES;
  return remote.map((item) => {
    const base = FALLBACK_HOUSES.find((h) => h.slug === item.slug) || FALLBACK_HOUSES[0];
    return {
      ...base,
      ...cleanPatch(item),
      price_from: Number(item.price_from ?? base.price_from),
      count: Number(item.count ?? base.count),
      max_guests: Number(item.max_guests ?? base.max_guests)
    };
  });
}

export async function getHouseBySlug(slug: string): Promise<HouseItem | undefined> {
  const houses = await getHouses();
  return houses.find((h) => h.slug === slug);
}

function resolveMediaUrl(photoId?: string | null, fallbackPath?: string | null, defaultUrl = "/assets/images/hero-winter.jpg"): string {
  if (photoId && typeof photoId === "string" && photoId.length > 10) {
    return `/assets/${photoId}?format=webp&quality=82&width=1400`;
  }
  if (fallbackPath && typeof fallbackPath === "string") {
    return fallbackPath.startsWith("/") || fallbackPath.startsWith("http")
      ? fallbackPath
      : `/assets/${fallbackPath}`;
  }
  return defaultUrl;
}

export async function getServices(category?: ServiceItem["category"]): Promise<ServiceItem[]> {
  const remote = await fetchDirectus<Array<Partial<ServiceItem> & { photo?: string }>>("/items/services?filter[is_active][_eq]=true&sort=sort");
  const list: ServiceItem[] =
    remote && remote.length > 0
      ? remote.map((item) => {
          const base = FALLBACK_SERVICES.find((s) => s.slug === item.slug);
          const cat = (item.category || base?.category || "all") as ServiceItem["category"];
          return {
            slug: item.slug || base?.slug || "service",
            title: item.title || base?.title || "",
            category: cat,
            category_label: CATEGORY_LABELS[cat] || base?.category_label || "Услуга",
            price_label: item.price_label || base?.price_label || "",
            description: item.description || base?.description || "",
            image: resolveMediaUrl(item.photo, item.image || base?.image),
            alt: item.alt || item.title || base?.alt || ""
          };
        })
      : FALLBACK_SERVICES;
  return category ? list.filter((s) => s.category === category) : list;
}

export async function getGallery(): Promise<GalleryItem[]> {
  const remote = await fetchDirectus<Array<{ title?: string; alt?: string; category?: string; photo?: string; image?: string }>>("/items/gallery?sort=sort");
  if (!remote || remote.length === 0) return FALLBACK_GALLERY;
  return remote
    .filter((item) => item.photo || item.image)
    .map((item) => {
      const cat = (item.category || "territory") as GalleryItem["category"];
      return {
        src: resolveMediaUrl(item.photo, item.image),
        title: item.title || "",
        alt: item.alt || item.title || "База отдыха Бриз",
        category: cat,
        category_label: CATEGORY_LABELS[cat] || "Территория"
      };
    });
}

export async function getFaq(pageSlug?: string): Promise<FaqItem[]> {
  const remote = await fetchDirectus<FaqItem[]>("/items/faq?filter[is_active][_eq]=true&sort=sort");
  const list = remote && remote.length > 0 ? remote : FALLBACK_FAQ;
  if (!pageSlug) return list;
  const filtered = list.filter((item) => item.page_slug === pageSlug);
  return filtered.length > 0 ? filtered : list.filter((item) => item.page_slug === "/");
}

export async function getLegalDoc(slug: LegalDoc["slug"]): Promise<LegalDoc & { content_html?: string }> {
  const remote = await fetchDirectus<Array<Partial<LegalDoc> & { content_html?: string }>>(
    `/items/legal_docs?filter[slug][_eq]=${encodeURIComponent(slug)}&limit=1`
  );
  const base = FALLBACK_LEGAL_DOCS.find((d) => d.slug === slug) || FALLBACK_LEGAL_DOCS[0];
  if (remote && remote[0]) {
    return {
      ...base,
      ...cleanPatch(remote[0]),
      content_html: remote[0].content_html || undefined
    };
  }
  return base;
}
