/**
 * Static (non-dynamic) routes of the site. Used by the sitemap and by `pnpm validate`
 * to check that nav/footer links point at real pages.
 */
export const STATIC_ROUTES = [
  "/",
  "/shop",
  "/collections",
  "/about",
  "/faq",
  "/contact",
  "/wishlist",
  "/search",
  "/checkout",
  "/order-success",
] as const;

export const EMPTY_STATIC_PARAM = "__empty";

export function slugParams(slugs: string[]): { slug: string }[] {
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: EMPTY_STATIC_PARAM }];
}

export function productPath(slug: string): string {
  return `/product/${slug}`;
}

export function collectionPath(slug: string): string {
  return `/collections/${slug}`;
}
