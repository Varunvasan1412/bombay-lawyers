import { practiceAreas, insights } from "@/lib/data";

// Static export: this handler runs once at `next build` and is written out as /sitemap.xml.
export const dynamic = "force-static";

const SITE_URL = "https://bombaylawyers.com.au";

type SitemapEntry = {
  path: string;
  lastModified: Date;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
};

function toIsoDate(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime())
    ? new Date().toISOString().slice(0, 10)
    : date.toISOString().slice(0, 10);
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const buildDate = new Date();

  // Non-www, https, trailing slash - matches trailingSlash: true in next.config.ts.
  const staticPages: SitemapEntry[] = [
    { path: "/", lastModified: buildDate, changeFrequency: "weekly", priority: 1.0 },
    { path: "/practice-areas/", lastModified: buildDate, changeFrequency: "monthly", priority: 0.9 },
    { path: "/about/", lastModified: buildDate, changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact/", lastModified: buildDate, changeFrequency: "yearly", priority: 0.7 },
    { path: "/insights/", lastModified: buildDate, changeFrequency: "weekly", priority: 0.7 },
    { path: "/faq/", lastModified: buildDate, changeFrequency: "monthly", priority: 0.6 },
    { path: "/privacy/", lastModified: buildDate, changeFrequency: "yearly", priority: 0.2 },
    { path: "/terms/", lastModified: buildDate, changeFrequency: "yearly", priority: 0.2 },
  ];

  // Every practice area page in lib/data.ts (new ones are picked up automatically).
  const practicePages: SitemapEntry[] = practiceAreas.map((area) => ({
    path: `/practice-areas/${area.slug}/`,
    lastModified: buildDate,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  // Every article in lib/data.ts, using its published date.
  const articlePages: SitemapEntry[] = insights.map((article) => ({
    path: `/insights/${article.slug}/`,
    lastModified: new Date(article.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const urls = [...staticPages, ...practicePages, ...articlePages]
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(`${SITE_URL}${entry.path}`)}</loc>
    <lastmod>${toIsoDate(entry.lastModified)}</lastmod>
    <changefreq>${entry.changeFrequency}</changefreq>
    <priority>${entry.priority.toFixed(1)}</priority>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
