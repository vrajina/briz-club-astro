/**
 * Серверный клиент получения актуальных минимальных цен «от» из Контур.Отеля (bookonline24.ru v1 API)
 * с кэшированием на 6 часов (автообновление 4 раза в сутки) и безопасным fallback на цены из Directus.
 */

interface PriceCacheEntry {
  expiresAt: number;
  prices: Record<string, number>;
}

const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 часов
const DEFAULT_BOOKONLINE_HOTEL_ID = "5d5510f5-d1cc-4ac8-bb20-cb3d457d330a";

let priceCache: PriceCacheEntry | null = null;
let lastKnownGoodPrices: Record<string, number> = {};

function formatDateISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getSearchWindow(): { fromDate: string; toDate: string } {
  const from = new Date();
  const to = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 60);
  return {
    fromDate: formatDateISO(from),
    toDate: formatDateISO(to)
  };
}

function mapEntityToRoomTypeId(name: string): string {
  const lower = (name || "").toLowerCase();
  if (lower.includes("70")) return "254819";
  if (lower.includes("130")) return "254820";
  return "";
}

async function fetchJsonWithTimeout<T>(url: string, init: RequestInit, timeoutMs = 8000): Promise<T | null> {
  for (let attempt = 0; attempt < 2; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { ...init, signal: controller.signal });
      if (res.ok) return (await res.json()) as T;
    } catch {
      // retry once on transient timeout/network hiccup
    } finally {
      clearTimeout(timer);
    }
  }
  return null;
}

export async function getKonturMinPrices(_token?: string): Promise<Record<string, number>> {
  const now = Date.now();
  if (priceCache && priceCache.expiresAt > now) {
    return priceCache.prices;
  }

  const hotelId = process.env.PUBLIC_KONTUR_BOOKONLINE_ID || DEFAULT_BOOKONLINE_HOTEL_ID;
  const origin = "https://briz.club";
  const headers: Record<string, string> = {
    Origin: origin,
    Referer: `${origin}/`,
    Accept: "application/json",
    "Content-Type": "application/json"
  };

  const prices: Record<string, number> = {};

  try {
    const entities = await fetchJsonWithTimeout<Array<{ id?: string; name?: string }>>(
      `https://bookonline24.ru/widget/api/v1/daily/${hotelId}/entities`,
      { method: "GET", headers },
      8000
    );

    if (Array.isArray(entities) && entities.length > 0) {
      const { fromDate, toDate } = getSearchWindow();

      await Promise.all(
        entities.map(async (entity) => {
          if (!entity?.id) return;
          const mappedId = mapEntityToRoomTypeId(entity.name || "");
          if (!mappedId) return;

          const daily = await fetchJsonWithTimeout<Record<string, { price?: { roubles?: number } }>>(
            `https://bookonline24.ru/widget/api/v1/availabilities/${hotelId}/daily`,
            {
              method: "POST",
              headers,
              body: JSON.stringify({
                roomCategoryId: entity.id,
                fromDate,
                toDate,
                adultsCount: 2,
                children: []
              })
            },
            8000
          );

          if (!daily || typeof daily !== "object") return;
          let minPrice = Infinity;
          for (const dayEntry of Object.values(daily)) {
            const roubles = Number(dayEntry?.price?.roubles ?? 0);
            if (roubles >= 1000 && roubles < minPrice) {
              minPrice = roubles;
            }
          }
          if (Number.isFinite(minPrice)) {
            prices[mappedId] = Math.round(minPrice);
          }
        })
      );
    }
  } catch {
    // Тихий fallback на последний удачный кэш или цены из Directus
  }

  if (Object.keys(prices).length > 0) {
    lastKnownGoodPrices = { ...prices };
    priceCache = {
      expiresAt: now + CACHE_TTL_MS,
      prices: lastKnownGoodPrices
    };
    return lastKnownGoodPrices;
  }

  // Если Контур временно недоступен — повторяем через 5 минут, отдавая последний удачный кэш (если был)
  priceCache = {
    expiresAt: now + 5 * 60 * 1000,
    prices: lastKnownGoodPrices
  };
  return lastKnownGoodPrices;
}
