import type { APIRoute } from "astro";
import { getSiteSettings } from "../lib/directus";

const STATIC_ROUTES = [
  { path: "/", priority: "1.0", changefreq: "weekly", lastmod: "2027-01-02" },
  { path: "/barn-70", priority: "0.9", changefreq: "weekly", lastmod: "2027-01-02" },
  { path: "/barn-130", priority: "0.9", changefreq: "weekly", lastmod: "2027-01-02" },
  { path: "/new-year", priority: "0.9", changefreq: "weekly", lastmod: "2027-01-02" },
  { path: "/booking", priority: "0.9", changefreq: "daily", lastmod: "2027-01-02" },
  { path: "/banya-i-chan", priority: "0.8", changefreq: "monthly", lastmod: "2026-12-31" },
  { path: "/services", priority: "0.8", changefreq: "monthly", lastmod: "2026-12-31" },
  { path: "/cafebriz", priority: "0.7", changefreq: "monthly", lastmod: "2026-12-20" },
  { path: "/photogallery", priority: "0.8", changefreq: "monthly", lastmod: "2026-12-31" },
  { path: "/about", priority: "0.8", changefreq: "monthly", lastmod: "2027-01-02" },
  { path: "/contacts", priority: "0.8", changefreq: "monthly", lastmod: "2026-12-20" },
  { path: "/policy", priority: "0.3", changefreq: "yearly", lastmod: "2026-12-01" },
  { path: "/offer", priority: "0.3", changefreq: "yearly", lastmod: "2026-12-01" },
  { path: "/rules", priority: "0.4", changefreq: "yearly", lastmod: "2026-12-01" },
  { path: "/consent", priority: "0.3", changefreq: "yearly", lastmod: "2026-12-01" }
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

  const urls = STATIC_ROUTES.map(
    (r) =>
      `  <url>\n    <loc>${baseUrl}${r.path}</loc>\n    <lastmod>${r.lastmod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
  ).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
};
