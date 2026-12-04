import type { APIRoute } from "astro";
import { getSiteSettings } from "../../lib/directus";

const PMS_BASE = "https://pms.frontdesk24.ru/api/online";

async function postJson(endpoint: string, body: Record<string, unknown>) {
  const res = await fetch(`${PMS_BASE}/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    throw new Error(`Frontdesk24 ${endpoint} responded with ${res.status}`);
  }
  return res.json();
}

export const GET: APIRoute = async ({ url }) => {
  const settings = await getSiteSettings();
  const token = process.env.KONTUR_WIDGET_TOKEN || settings.kontur_widget_token || "";

  if (!token) {
    return new Response(
      JSON.stringify({
        ok: false,
        configured: false,
        message: "Set KONTUR_WIDGET_TOKEN in .env or Directus site_settings to enable live PMS sync"
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store"
        }
      }
    );
  }

  try {
    const arrival = url.searchParams.get("arrival");
    const departure = url.searchParams.get("departure");
    const adults = Math.max(1, parseInt(url.searchParams.get("adults") || "2", 10));

    if (arrival && departure) {
      const freeData = await postJson("getFreeRooms", {
        token,
        arrivalDate: arrival,
        departureDate: departure,
        adults
      });
      return new Response(
        JSON.stringify({ ok: true, source: "pms.frontdesk24.ru/getFreeRooms", data: freeData }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=180"
          }
        }
      );
    }

    const paramsData = await postJson("getHotelParams", { token });
    return new Response(
      JSON.stringify({ ok: true, source: "pms.frontdesk24.ru/getHotelParams", data: paramsData }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "public, max-age=300"
        }
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: err instanceof Error ? err.message : "Kontur PMS request failed"
      }),
      {
        status: 502,
        headers: { "Content-Type": "application/json; charset=utf-8" }
      }
    );
  }
};
