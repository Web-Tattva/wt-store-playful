"use client";

import { useMemo, useState } from "react";

import { Grid } from "@/components/primitives/grid";
import type { Product, StoreUi } from "@/lib/schema";
import { cn } from "@/lib/utils";

import { ProductCard } from "./product-card";

type SortKey = "featured" | "priceAsc" | "priceDesc" | "newest";

export function ShopCatalog({
  products,
  perPage,
  ui,
}: {
  products: Product[];
  perPage: number;
  ui: StoreUi;
}) {
  const [category, setCategory] = useState<string>("all");
  const [edition, setEdition] = useState<string>("all");
  const [sort, setSort] = useState<SortKey>("featured");
  const [page, setPage] = useState(1);

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))),
    [products],
  );
  const editions = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.variants.map((v) => v.edition)))),
    [products],
  );

  const filtered = useMemo(() => {
    const list = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (edition !== "all" && !p.variants.some((v) => v.edition === edition)) return false;
      return true;
    });

    if (sort === "priceAsc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "priceDesc") return [...list].sort((a, b) => b.price - a.price);
    if (sort === "newest") return [...list].reverse();
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [products, category, edition, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  function resetFilters() {
    setCategory("all");
    setEdition("all");
    setSort("featured");
    setPage(1);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-b pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={ui.filterCategory}>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setPage(1);
            }}
            className={cn(
              "min-h-10 rounded-full border px-4 text-xs font-medium tracking-wider uppercase transition-colors",
              category === "all"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground hover:border-primary/60",
            )}
          >
            {ui.allCategories}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
              className={cn(
                "min-h-10 rounded-full border px-4 text-xs font-medium tracking-wider uppercase transition-colors",
                category === cat
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary/60",
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <span>{ui.filterEdition}</span>
            <select
              value={edition}
              onChange={(e) => {
                setEdition(e.target.value);
                setPage(1);
              }}
              className="min-h-10 rounded-md border border-input bg-background px-3 text-xs text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <option value="all">{ui.allEditions}</option>
              {editions.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <span>{ui.sortBy}</span>
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as SortKey);
                setPage(1);
              }}
              className="min-h-10 rounded-md border border-input bg-background px-3 text-xs text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <option value="featured">{ui.sortOptions.featured}</option>
              <option value="priceAsc">{ui.sortOptions.priceAsc}</option>
              <option value="priceDesc">{ui.sortOptions.priceDesc}</option>
              <option value="newest">{ui.sortOptions.newest}</option>
            </select>
          </label>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{ui.showingResults.replace("{count}", String(filtered.length))}</span>
        {category !== "all" || edition !== "all" ? (
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-8 font-medium text-primary underline-offset-4 hover:underline"
          >
            {ui.clearFilters}
          </button>
        ) : null}
      </div>

      {paginated.length === 0 ? (
        <div className="rounded-lg border bg-surface p-12 text-center">
          <p className="text-muted-foreground">{ui.searchNoResults}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 min-h-10 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground"
          >
            {ui.clearFilters}
          </button>
        </div>
      ) : (
        <Grid cols={3}>
          {paginated.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ))}
        </Grid>
      )}

      {totalPages > 1 ? (
        <nav
          aria-label="Pagination"
          className="flex items-center justify-center gap-2 border-t pt-8"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="min-h-10 rounded-md border px-4 text-xs font-medium disabled:opacity-40"
          >
            {ui.previousPage}
          </button>
          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setPage(num)}
              aria-current={num === safePage ? "page" : undefined}
              className={cn(
                "size-10 rounded-md border text-xs font-medium",
                num === safePage
                  ? "border-primary bg-primary text-primary-foreground"
                  : "hover:bg-accent",
              )}
            >
              {num}
            </button>
          ))}
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="min-h-10 rounded-md border px-4 text-xs font-medium disabled:opacity-40"
          >
            {ui.nextPage}
          </button>
        </nav>
      ) : null}
    </div>
  );
}
