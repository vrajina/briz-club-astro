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

async function fetchDirectus<T>(path: string): Promise<T | null> {
  if (!DIRECTUS_URL) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1800);
    const headers: Record<string, string> = { Accept: "application/json" };
    if (DIRECTUS_TOKEN) {
      headers.Authorization = `Bearer ${DIRECTUS_TOKEN}`;
    }
    const res = await fetch(`${DIRECTUS_URL}${path}`, { headers, signal: controller.signal });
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
  return remote ? { ...FALLBACK_SETTINGS, ...remote } : FALLBACK_SETTINGS;
}

export async function getHouses(): Promise<HouseItem[]> {
  const remote = await fetchDirectus<HouseItem[]>("/items/houses?sort=price_from");
  return remote && remote.length > 0 ? remote : FALLBACK_HOUSES;
}

export async function getHouseBySlug(slug: string): Promise<HouseItem | undefined> {
  const houses = await getHouses();
  return houses.find((h) => h.slug === slug);
}

export async function getServices(category?: ServiceItem["category"]): Promise<ServiceItem[]> {
  const remote = await fetchDirectus<ServiceItem[]>("/items/services?filter[is_active][_eq]=true&sort=sort");
  const list = remote && remote.length > 0 ? remote : FALLBACK_SERVICES;
  return category ? list.filter((s) => s.category === category) : list;
}

export async function getGallery(): Promise<GalleryItem[]> {
  const remote = await fetchDirectus<GalleryItem[]>("/items/gallery?sort=sort");
  return remote && remote.length > 0 ? remote : FALLBACK_GALLERY;
}

export async function getFaq(pageSlug?: string): Promise<FaqItem[]> {
  const remote = await fetchDirectus<FaqItem[]>("/items/faq?filter[is_active][_eq]=true&sort=sort");
  const list = remote && remote.length > 0 ? remote : FALLBACK_FAQ;
  if (!pageSlug) return list;
  const filtered = list.filter((item) => item.page_slug === pageSlug);
  return filtered.length > 0 ? filtered : list.filter((item) => item.page_slug === "/");
}

export async function getLegalDoc(slug: LegalDoc["slug"]): Promise<LegalDoc> {
  const remote = await fetchDirectus<LegalDoc[]>(`/items/legal_docs?filter[slug][_eq]=${encodeURIComponent(slug)}&limit=1`);
  if (remote && remote[0]) return remote[0];
  return FALLBACK_LEGAL_DOCS.find((d) => d.slug === slug) || FALLBACK_LEGAL_DOCS[0];
}
