import type { APIRoute } from "astro";
import { getSiteSettings } from "../lib/directus";

const STATIC_ROUTES = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/barn-70", priority: "0.9", changefreq: "weekly" },
  { path: "/barn-130", priority: "0.9", changefreq: "weekly" },
  { path: "/new-year", priority: "0.9", changefreq: "weekly" },
  { path: "/booking", priority: "0.9", changefreq: "daily" },
  { path: "/banya-i-chan", priority: "0.8", changefreq: "monthly" },
  { path: "/services", priority: "0.8", changefreq: "monthly" },
  { path: "/cafebriz", priority: "0.7", changefreq: "monthly" },
  { path: "/photogallery", priority: "0.8", changefreq: "monthly" },
  { path: "/about", priority: "0.8", changefreq: "monthly" },
  { path: "/contacts", priority: "0.8", changefreq: "monthly" },
  { path: "/policy", priority: "0.3", changefreq: "yearly" },
  { path: "/offer", priority: "0.3", changefreq: "yearly" },
  { path: "/rules", priority: "0.4", changefreq: "yearly" },
  { path: "/consent", priority: "0.3", changefreq: "yearly" }
];

export const GET: APIRoute = async () => {
  if (process.env.IS_STAGING === "true") {
    return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n', {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow"
      }
    });
  }

  const settings = await getSiteSettings();
  const baseUrl = settings.site_url.replace(/\/$/, "");
  const lastmod = new Date().toISOString().slice(0, 10);

  const urls = STATIC_ROUTES.map(
    (r) =>
      `  <url>\n    <loc>${baseUrl}${r.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
  ).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
};
