"use client";

import { Eye, Heart } from "lucide-react";
import Link from "next/link";

import { useMotionSettings } from "@/components/motion/motion-provider";
import { Image } from "@/components/primitives/image";
import { formatPrice } from "@/lib/format";
import { productPath } from "@/lib/routes";
import type { Product } from "@/lib/schema";
import { cn } from "@/lib/utils";

import { useStore } from "./store-context";

export function ProductCard({
  product,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
}: {
  product: Product;
  sizes?: string;
}) {
  const { openQuickView, toggleWishlist, isWishlisted, storeConfig, storeUi } = useStore();
  const { lite } = useMotionSettings();

  const primary = product.images[0]!;
  const secondary = product.images[1] ?? primary;
  const wishlisted = isWishlisted(product.slug);
  const defaultVariant = product.variants[0]!;

  const priceFormatted = formatPrice(
    product.price,
    storeConfig.currencyLocale,
    storeConfig.currency,
  );
  const compareFormatted = product.compareAtPrice
    ? formatPrice(product.compareAtPrice, storeConfig.currencyLocale, storeConfig.currency)
    : null;

  return (
    <article
      className={cn(
        "group flex flex-col rounded-3xl border-2 border-border/80 bg-card p-3 shadow-sm",
        !lite &&
          "transition-all duration-300 ease-[var(--wt-easing)] hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-md",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
        <Link href={productPath(product.slug)} className="block size-full">
          <Image
            image={primary}
            sizes={sizes}
            className="size-full object-cover transition-all duration-500 ease-out group-hover:scale-105 group-hover:opacity-0"
          />
          <Image
            image={secondary}
            sizes={sizes}
            className="absolute inset-0 size-full object-cover opacity-0 transition-all duration-500 ease-out group-hover:scale-105 group-hover:opacity-100"
          />
        </Link>

        {product.badge ? (
          <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-full bg-primary px-3 py-1 text-[11px] font-bold tracking-wide text-primary-foreground shadow-sm">
            {product.badge}
          </span>
        ) : null}

        <button
          type="button"
          onClick={() =>
            toggleWishlist({
              slug: product.slug,
              title: product.title,
              subtitle: product.subtitle,
              price: product.price,
              image: primary,
              sku: `${product.sku}-${defaultVariant.skuSuffix}`,
              variantId: defaultVariant.id,
              variantLabel: defaultVariant.label,
            })
          }
          aria-label={wishlisted ? storeUi.wishlistRemove : storeUi.wishlistAdd}
          aria-pressed={wishlisted}
          className="absolute top-2.5 right-2.5 inline-flex size-10 items-center justify-center rounded-full bg-background/95 text-foreground shadow-sm transition-transform hover:scale-110"
        >
          <Heart
            className={cn("size-4", wishlisted && "fill-primary text-primary")}
            aria-hidden="true"
          />
        </button>

        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-center opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-background/95 px-4 text-xs font-bold tracking-wide text-foreground shadow-md transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <Eye className="size-3.5" aria-hidden="true" />
            {storeUi.quickView}
          </button>
        </div>
      </div>

      <div className="mt-3.5 flex flex-1 flex-col gap-1 px-1">
        <p className="text-[11px] font-bold tracking-wider text-primary uppercase">
          {product.category}
        </p>
        <h3 className="font-heading text-lg leading-snug font-bold">
          <Link href={productPath(product.slug)} className="hover:text-primary">
            {product.title}
          </Link>
        </h3>
        <p className="line-clamp-1 text-xs text-muted-foreground">{product.subtitle}</p>
        <div className="mt-auto flex items-baseline gap-2 pt-2 text-sm">
          <span className="text-base font-bold text-foreground">{priceFormatted}</span>
          {compareFormatted ? (
            <span className="text-xs text-muted-foreground line-through">{compareFormatted}</span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
