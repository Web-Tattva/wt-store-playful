import type { MetadataRoute } from "next";

import { getCollections, getLegalPages, getProducts, getSite } from "@/lib/data";
import { collectionPath, productPath, STATIC_ROUTES } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site-utils";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, collections, products, legalPages] = await Promise.all([
    getSite(),
    getCollections(),
    getProducts(),
    getLegalPages(),
  ]);
  if (site.seo.noindex) return [];

  const lastModified = new Date();
  return [
    ...STATIC_ROUTES.map((path) => ({
      url: absoluteUrl(site, path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...collections.map((c) => ({
      url: absoluteUrl(site, collectionPath(c.slug)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...products.map((p) => ({
      url: absoluteUrl(site, productPath(p.slug)),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...legalPages.map((page) => ({
      url: absoluteUrl(site, `/legal/${page.slug}`),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
