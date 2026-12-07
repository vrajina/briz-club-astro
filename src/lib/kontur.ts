/**
 * Серверный клиент получения минимальных цен «от» из Контур.Отеля (Frontdesk24 / bookonline24)
 * с кэшированием на 15 минут и безопасным fallback на цены из Directus.
 */

interface PriceCacheEntry {
  expiresAt: number;
  prices: Record<string, number>;
}

const CACHE_TTL_MS = 15 * 60 * 1000;
let priceCache: PriceCacheEntry | null = null;

function formatDateISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getNextWeekdayPair(): { from: string; to: string } {
  const now = new Date();
  // Ищем ближайший вторник-среду (будний тариф = минимальная цена «от»)
  const day = now.getDay();
  const delta = ((2 - day + 7) % 7) || 7;
  const from = new Date(now.getFullYear(), now.getMonth(), now.getDate() + delta);
  const to = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1);
  return { from: formatDateISO(from), to: formatDateISO(to) };
}

function extractPricesFromUnknown(payload: unknown): Record<string, number> {
  const result: Record<string, number> = {};
  if (!payload || typeof payload !== "object") return result;

  const visit = (node: unknown) => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      for (const item of node) visit(item);
      return;
    }
    const obj = node as Record<string, unknown>;
    const rawId = obj.roomTypeId ?? obj.roomCategoryId ?? obj.categoryId ?? obj.id;
    const rawName = String(obj.name ?? obj.roomTypeName ?? obj.title ?? "").toLowerCase();
    const rawPrice = Number(obj.minPrice ?? obj.price ?? obj.totalPrice ?? obj.cost ?? 0);

    if (rawPrice >= 1000 && rawPrice < 500000) {
      let mappedId = "";
      if (String(rawId) === "254819" || String(rawId) === "51242" || rawName.includes("70")) {
        mappedId = "254819";
      } else if (String(rawId) === "254820" || String(rawId) === "51241" || rawName.includes("130")) {
        mappedId = "254820";
      }
      if (mappedId && (!result[mappedId] || rawPrice < result[mappedId])) {
        result[mappedId] = Math.round(rawPrice);
      }
    }

    for (const val of Object.values(obj)) {
      if (val && typeof val === "object") visit(val);
    }
  };

  visit(payload);
  return result;
}

export async function getKonturMinPrices(token?: string): Promise<Record<string, number>> {
  const effectiveToken = token || process.env.KONTUR_WIDGET_TOKEN || "";
  if (!effectiveToken) return {};

  const now = Date.now();
  if (priceCache && priceCache.expiresAt > now) {
    return priceCache.prices;
  }

  const { from, to } = getNextWeekdayPair();
  const prices: Record<string, number> = {};

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);

    const res = await fetch("https://pms.frontdesk24.ru/api/online/getVariants", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        token: effectiveToken,
        language: "ru",
        currency: "RUB",
        dateFrom: from,
        dateTo: to,
        rooms: [{ adults: 2, kids: 0, kidsAges: [] }]
      }),
      signal: controller.signal
    });
    clearTimeout(timer);

    if (res.ok) {
      const json = await res.json();
      Object.assign(prices, extractPricesFromUnknown(json));
    }
  } catch {
    // Тихий fallback на цены из Directus при таймауте/недоступности Контура
  }

  priceCache = {
    expiresAt: now + CACHE_TTL_MS,
    prices
  };
  return prices;
}
