/**
 * pnpm validate
 *
 * Validates content/*.json and data/*.json against the zod schemas in src/lib/schema.ts,
 * then runs cross-file checks. Exits with code 1 on any error. Runs before every build.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { z } from "zod";

import { STATIC_ROUTES } from "../src/lib/routes";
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
  type ImageData,
} from "../src/lib/schema";
import { fillTemplate } from "../src/lib/template";

const root = process.cwd();
const errors: string[] = [];
const warnings: string[] = [];

function load<T extends z.ZodType>(file: string, schema: T): z.output<T> | undefined {
  const path = join(root, file);
  if (!existsSync(path)) {
    errors.push(`${file}: file is missing`);
    return undefined;
  }
  let json: unknown;
  try {
    json = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    errors.push(`${file}: invalid JSON: ${(error as Error).message}`);
    return undefined;
  }
  const result = schema.safeParse(json);
  if (!result.success) {
    errors.push(`${file}:\n${z.prettifyError(result.error)}`);
    return undefined;
  }
  return result.data;
}

const site = load("content/site.json", siteSchema);
const legal = load("content/legal.json", legalSchema);
const collections = load("data/collections.json", collectionsSchema);
const products = load("data/products.json", productsSchema);
const coupons = load("data/coupons.json", couponsSchema);
const trustBadges = load("data/trust-badges.json", trustBadgesSchema);
const team = load("data/team.json", teamSchema);
const testimonials = load("data/testimonials.json", testimonialsSchema);
const faqs = load("data/faqs.json", faqsSchema);
const stats = load("data/stats.json", statsSchema);

function duplicates(values: string[]): string[] {
  return [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];
}

function checkImage(file: string, image: ImageData | undefined) {
  if (!image || !image.src.startsWith("/")) return;
  if (!existsSync(join(root, "public", image.src))) {
    errors.push(`${file}: image not found in /public: ${image.src}`);
  }
}

if (site && legal && collections && products && coupons && trustBadges && team && testimonials && faqs && stats) {
  const live = !site.demoBadge.enabled;

  // Slugs and uniqueness
  for (const slug of duplicates(collections.map((c) => c.slug))) {
    errors.push(`data/collections.json: duplicate slug "${slug}"`);
  }
  for (const slug of duplicates(products.map((p) => p.slug))) {
    errors.push(`data/products.json: duplicate slug "${slug}"`);
  }
  for (const sku of duplicates(products.map((p) => p.sku))) {
    errors.push(`data/products.json: duplicate sku "${sku}"`);
  }
  for (const code of duplicates(coupons.map((c) => c.code.toUpperCase()))) {
    errors.push(`data/coupons.json: duplicate code "${code}"`);
  }
  for (const slug of duplicates(legal.pages.map((p) => p.slug))) {
    errors.push(`content/legal.json: duplicate slug "${slug}"`);
  }
  for (const q of duplicates(faqs.map((f) => f.question))) {
    errors.push(`data/faqs.json: duplicate question "${q}"`);
  }

  // Cross-file collection & related product checks
  const collectionSlugs = new Set(collections.map((c) => c.slug));
  const productSlugs = new Set(products.map((p) => p.slug));
  for (const p of products) {
    if (!collectionSlugs.has(p.collection)) {
      errors.push(`data/products.json "${p.slug}": unknown collection "${p.collection}"`);
    }
    for (const rel of p.relatedSlugs ?? []) {
      if (!productSlugs.has(rel)) {
        errors.push(`data/products.json "${p.slug}": unknown relatedSlug "${rel}"`);
      }
    }
  }

  // Internal links must point at real pages
  const enabledLegal = legal.pages.filter((p) => site.compliance.legalPages[p.key]);
  const knownRoutes = new Set<string>([
    ...STATIC_ROUTES,
    ...collections.map((c) => `/collections/${c.slug}`),
    ...products.map((p) => `/product/${p.slug}`),
    ...enabledLegal.map((p) => `/legal/${p.slug}`),
  ]);
  const normalize = (href: string) => {
    const path = href.split(/[?#]/)[0] ?? "/";
    return path === "/" ? "/" : path.replace(/\/+$/, "");
  };
  const links = [
    ...site.nav.main.map((l) => ["nav.main", l.href] as const),
    ["nav.cta", site.nav.cta.href] as const,
    ...site.footer.columns.flatMap((c) => c.links.map((l) => [`footer.columns "${c.title}"`, l.href] as const)),
    ["pages.home.hero.primaryCta", site.pages.home.hero.primaryCta.href] as const,
    ...(site.pages.home.hero.secondaryCta
      ? [["pages.home.hero.secondaryCta", site.pages.home.hero.secondaryCta.href] as const]
      : []),
    ["blocks.editorialStory.cta", site.blocks.editorialStory.cta.href] as const,
    ["blocks.cta.primary", site.blocks.cta.primary.href] as const,
    ...(site.blocks.cta.secondary ? [["blocks.cta.secondary", site.blocks.cta.secondary.href] as const] : []),
    ["pages.wishlist.emptyCta", site.pages.wishlist.emptyCta.href] as const,
  ];
  for (const [where, href] of links) {
    if (href.startsWith("/") && !knownRoutes.has(normalize(href))) {
      errors.push(
        `content/site.json ${where}: "${href}" is not a page. Known pages: ${[...knownRoutes].join(", ")}`,
      );
    }
  }

  // Image files exist
  checkImage("content/site.json business.logo", site.business.logo);
  checkImage("content/site.json pages.home.hero.image", site.pages.home.hero.image);
  checkImage("content/site.json blocks.editorialStory.image", site.blocks.editorialStory.image);
  checkImage("content/site.json pages.about.story.image", site.pages.about.story.image);
  for (const c of collections) checkImage(`data/collections.json (${c.slug})`, c.image);
  for (const p of products) {
    for (const img of p.images) checkImage(`data/products.json (${p.slug})`, img);
  }
  for (const m of team) checkImage(`data/team.json (${m.name})`, m.image);

  // Legal placeholders resolve
  const unresolved = new Set<string>();
  const vars = {
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    url: site.url,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    address: site.contact.address.street,
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "grievance.name": site.compliance.grievanceOfficer?.name ?? site.business.name,
    "grievance.email": site.compliance.grievanceOfficer?.email ?? site.contact.email,
  };
  for (const page of legal.pages) {
    const texts = [
      page.description,
      ...page.intro,
      ...page.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...s.list]),
    ];
    for (const value of texts) {
      try {
        fillTemplate(value, vars, page.slug);
      } catch (err) {
        unresolved.add((err as Error).message);
      }
    }
  }
  for (const item of unresolved) errors.push(`content/legal.json unresolved placeholder ${item}`);

  // Sample & placeholder checks
  const sampleItems =
    team.filter((t) => t.sample).length +
    testimonials.filter((t) => t.sample).length +
    stats.filter((s) => s.sample).length;

  const placeholders: string[] = [];
  if (/@example\./i.test(site.contact.email) || site.url.includes("example.com")) {
    placeholders.push("example.com address");
  }
  if (site.contact.phone.includes("00000") || site.contact.whatsapp === "919876543210") {
    placeholders.push("sample phone/WhatsApp number");
  }

  if (live) {
    if (sampleItems > 0) errors.push(`Live mode: ${sampleItems} sample item(s) still have "sample": true.`);
    for (const p of placeholders) errors.push(`Live mode: ${p} must be replaced.`);
    if (site.seo.noindex) warnings.push("Live mode: seo.noindex is true.");
  } else if (sampleItems > 0 || placeholders.length > 0) {
    warnings.push(`Demo mode: ${sampleItems} sample item(s) and ${placeholders.length} placeholder value(s) present.`);
  }
}

for (const warning of warnings) console.warn(`⚠ ${warning}`);
if (errors.length > 0) {
  console.error(`\n✖ Content validation failed (${errors.length} error(s)):\n`);
  for (const error of errors) console.error(`- ${error}\n`);
  process.exit(1);
}
console.log(`✔ Content is valid${warnings.length ? ` (${warnings.length} warning(s))` : ""}.`);
