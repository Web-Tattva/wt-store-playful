"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { Grid } from "@/components/primitives/grid";
import type { Product, StoreUi } from "@/lib/schema";

import { ProductCard } from "./product-card";

export function SearchView({ products, ui }: { products: Product[]; ui: StoreUi }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.variants.some((v) => v.edition.toLowerCase().includes(q)),
    );
  }, [products, query]);

  return (
    <div className="space-y-8">
      <div className="relative mx-auto max-w-2xl">
        <Search
          className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={ui.searchPlaceholder}
          aria-label={ui.searchLabel}
          className="min-h-12 w-full rounded-md border border-input bg-background pr-4 pl-11 text-sm focus-visible:outline-2 focus-visible:outline-ring"
        />
      </div>

      <p className="text-center text-xs text-muted-foreground">
        {ui.showingResults.replace("{count}", String(results.length))}
      </p>

      {results.length === 0 ? (
        <div className="rounded-lg border bg-surface p-10 text-center text-sm text-muted-foreground">
          {ui.searchNoResults}
        </div>
      ) : (
        <Grid cols={3}>
          {results.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ))}
        </Grid>
      )}
    </div>
  );
}
