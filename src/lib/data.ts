/**
 * Data access layer. THE ONLY place that knows where content comes from.
 *
 * Server-only. Never import this file from a client component.
 */
import { z } from "zod";

import {
  collectionsSchema,
  couponsSchema,
  faqsSchema,
  legalSchema,
  productsSchema,
  siteSchema,
  statsSchema,
  teamSchema,
  testimonialsSchema,
  trustBadgesSchema,
  type Collection,
  type Coupon,
  type Faq,
  type LegalKey,
  type LegalPage,
  type Product,
  type Site,
  type Stat,
  type TeamMember,
  type Testimonial,
  type TrustBadge,
  type UiStrings,
} from "./schema";
import { fillTemplate } from "./template";

function parse<T extends z.ZodType>(file: string, schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid content in ${file}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

function once<T>(load: () => Promise<T>): () => Promise<T> {
  let cached: Promise<T> | undefined;
  return () => {
    cached ??= load().catch((error: unknown) => {
      cached = undefined;
      throw error;
    });
    return cached;
  };
}

const loadSite = once(async () =>
  parse("content/site.json", siteSchema, (await import("@content/site.json")).default),
);
const loadLegal = once(async () =>
  parse("content/legal.json", legalSchema, (await import("@content/legal.json")).default),
);
const loadCollections = once(async () =>
  parse("data/collections.json", collectionsSchema, (await import("@data/collections.json")).default),
);
const loadProducts = once(async () =>
  parse("data/products.json", productsSchema, (await import("@data/products.json")).default),
);
const loadCoupons = once(async () =>
  parse("data/coupons.json", couponsSchema, (await import("@data/coupons.json")).default),
);
const loadTrustBadges = once(async () =>
  parse("data/trust-badges.json", trustBadgesSchema, (await import("@data/trust-badges.json")).default),
);
const loadTeam = once(async () =>
  parse("data/team.json", teamSchema, (await import("@data/team.json")).default),
);
const loadTestimonials = once(async () =>
  parse("data/testimonials.json", testimonialsSchema, (await import("@data/testimonials.json")).default),
);
const loadFaqs = once(async () =>
  parse("data/faqs.json", faqsSchema, (await import("@data/faqs.json")).default),
);
const loadStats = once(async () =>
  parse("data/stats.json", statsSchema, (await import("@data/stats.json")).default),
);

export async function getSite(): Promise<Site> {
  return loadSite();
}

export async function getUi(): Promise<UiStrings> {
  return (await loadSite()).ui;
}

export async function getCollections(): Promise<Collection[]> {
  return loadCollections();
}

export async function getFeaturedCollections(): Promise<Collection[]> {
  return (await loadCollections()).filter((c) => c.featured);
}

export async function getCollection(slug: string): Promise<Collection | undefined> {
  return (await loadCollections()).find((c) => c.slug === slug);
}

export async function getProducts(): Promise<Product[]> {
  return loadProducts();
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return (await loadProducts()).filter((p) => p.featured);
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return (await loadProducts()).find((p) => p.slug === slug);
}

export async function getProductsByCollection(collectionSlug: string): Promise<Product[]> {
  return (await loadProducts()).filter((p) => p.collection === collectionSlug);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const all = await loadProducts();
  if (product.relatedSlugs?.length) {
    const map = new Map(all.map((p) => [p.slug, p]));
    const picked: Product[] = [];
    for (const s of product.relatedSlugs) {
      const match = map.get(s);
      if (match && match.slug !== product.slug) picked.push(match);
    }
    if (picked.length > 0) return picked.slice(0, limit);
  }
  const sameCollection = all.filter((p) => p.slug !== product.slug && p.collection === product.collection);
  if (sameCollection.length >= limit) return sameCollection.slice(0, limit);
  const rest = all.filter((p) => p.slug !== product.slug && p.collection !== product.collection);
  return [...sameCollection, ...rest].slice(0, limit);
}

export async function getCoupons(): Promise<Coupon[]> {
  return loadCoupons();
}

export async function getTrustBadges(): Promise<TrustBadge[]> {
  return loadTrustBadges();
}

export async function getTeam(): Promise<TeamMember[]> {
  return loadTeam();
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return loadTestimonials();
}

export async function getFaqs(): Promise<Faq[]> {
  return loadFaqs();
}

export async function getStats(): Promise<Stat[]> {
  return loadStats();
}

function legalPlaceholders(site: Site): Record<string, string> {
  const a = site.contact.address;
  const fullAddress = [a.street, a.locality, a.city, a.region, a.postalCode, a.country]
    .filter(Boolean)
    .join(", ");
  const officer = site.compliance.grievanceOfficer;
  return {
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    url: site.url,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    address: fullAddress,
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "grievance.name": officer ? officer.name : site.business.name,
    "grievance.email": officer ? officer.email : site.contact.email,
  };
}

export async function getLegalPages(): Promise<LegalPage[]> {
  const [site, legal] = await Promise.all([loadSite(), loadLegal()]);
  const vars = legalPlaceholders(site);
  const enabled = site.compliance.legalPages;

  return legal.pages
    .filter((page) => enabled[page.key satisfies LegalKey])
    .map((page) => ({
      ...page,
      description: fillTemplate(page.description, vars),
      intro: page.intro.map((p) => fillTemplate(p, vars)),
      sections: page.sections.map((section) => ({
        heading: fillTemplate(section.heading, vars),
        paragraphs: section.paragraphs.map((p) => fillTemplate(p, vars)),
        list: section.list.map((item) => fillTemplate(item, vars)),
      })),
    }));
}

export async function getLegalPage(slug: string): Promise<LegalPage | undefined> {
  return (await getLegalPages()).find((page) => page.slug === slug);
}
