import type { APIRoute } from "astro";
import { getSiteSettings } from "../lib/directus";

export const GET: APIRoute = async () => {
  if (process.env.IS_STAGING === "true") {
    return new Response("User-agent: *\nDisallow: /\n", {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow"
      }
    });
  }

  const settings = await getSiteSettings();
  const baseUrl = settings.site_url.replace(/\/$/, "");
  const host = baseUrl.replace(/^https?:\/\//, "");

  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /api/",
    "Clean-param: date&nights&adults&room-type&arrival&departure&paymentId&utm_source&utm_medium&utm_campaign&utm_content&utm_term&yclid&gclid /booking",
    "Clean-param: utm_source&utm_medium&utm_campaign&utm_content&utm_term&yclid&gclid&fbclid /",
    "",
    `Host: ${host}`,
    `Sitemap: ${baseUrl}/sitemap.xml`,
    ""
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
};
