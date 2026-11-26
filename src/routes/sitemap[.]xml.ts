import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { CLOTHING_BRANDS } from "../data/clothing";
import { SKINCARE_BRANDS } from "../data/skincare";
import { PRODUCTS, SUBCATEGORIES } from "../data/footwear";

const BASE_URL = "https://truetoearth.lovable.app";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/community", changefreq: "daily", priority: "0.8" },
          { path: "/clothing", changefreq: "weekly", priority: "0.9" },
          { path: "/clothing/results", changefreq: "weekly", priority: "0.8" },
          { path: "/skincare", changefreq: "weekly", priority: "0.9" },
          { path: "/skincare/results", changefreq: "weekly", priority: "0.8" },
          { path: "/footwear", changefreq: "weekly", priority: "0.9" },
        ];

        for (const b of CLOTHING_BRANDS) {
          entries.push({ path: `/clothing/${b.id}`, changefreq: "monthly", priority: "0.7" });
        }
        for (const b of SKINCARE_BRANDS) {
          entries.push({ path: `/skincare/${b.id}`, changefreq: "monthly", priority: "0.7" });
        }
        for (const s of SUBCATEGORIES) {
          entries.push({ path: `/footwear/${s.id}`, changefreq: "weekly", priority: "0.7" });
        }
        for (const p of PRODUCTS) {
          entries.push({
            path: `/footwear/${p.subcategory}/${p.id}`,
            changefreq: "monthly",
            priority: "0.6",
          });
        }

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
