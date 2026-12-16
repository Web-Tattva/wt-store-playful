"use client";

import { Heart, Trash2 } from "lucide-react";
import Link from "next/link";

import { Image } from "@/components/primitives/image";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { productPath } from "@/lib/routes";
import type { Site } from "@/lib/schema";

import { useStore } from "./store-context";

export function WishlistView({ copy }: { copy: Site["pages"]["wishlist"] }) {
  const { wishlist, toggleWishlist, addToCart, storeConfig, storeUi } = useStore();
  const fmt = (n: number) => formatPrice(n, storeConfig.currencyLocale, storeConfig.currency);

  if (wishlist.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-lg border bg-surface p-10 text-center">
        <Heart className="mx-auto size-10 text-muted-foreground/50" aria-hidden="true" />
        <h2 className="mt-4 font-heading text-2xl font-semibold">{copy.emptyTitle}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{copy.emptySubtitle}</p>
        <Button asChild className="mt-6 min-h-11">
          <Link href={copy.emptyCta.href}>{copy.emptyCta.label}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {wishlist.map((item) => (
        <article
          key={item.slug}
          className="flex flex-col overflow-hidden rounded-lg border bg-card shadow-sm"
        >
          <Link href={productPath(item.slug)} className="aspect-[3/4] overflow-hidden bg-surface">
            <Image
              image={item.image}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="size-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </Link>
          <div className="flex flex-1 flex-col justify-between gap-4 p-5">
            <div>
              <h2 className="font-heading text-xl font-semibold">
                <Link href={productPath(item.slug)} className="hover:text-primary">
                  {item.title}
                </Link>
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">{item.subtitle}</p>
              <p className="mt-2 text-sm font-semibold">{fmt(item.price)}</p>
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                className="min-h-10 flex-1"
                onClick={() => {
                  addToCart({
                    slug: item.slug,
                    variantId: item.variantId,
                    title: item.title,
                    variantLabel: item.variantLabel,
                    sku: item.sku,
                    price: item.price,
                    image: item.image,
                  });
                }}
              >
                {storeUi.moveToBag}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={storeUi.wishlistRemove}
                onClick={() => toggleWishlist(item)}
                className="size-10 shrink-0"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
