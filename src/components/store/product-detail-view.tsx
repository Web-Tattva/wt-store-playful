"use client";

import { Heart, Ruler, ZoomIn } from "lucide-react";
import { useState, type MouseEvent } from "react";

import { Image } from "@/components/primitives/image";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import type { Product, StoreConfig, StoreUi } from "@/lib/schema";
import { cn } from "@/lib/utils";

import { useStore } from "./store-context";
import { TrustStrip } from "./trust-strip";
import { VariantPicker } from "./variant-picker";
import { WhatsAppProductButton } from "./whatsapp-product-button";

export function ProductDetailView({
  product,
  storeConfig,
  storeUi,
  whatsappDigits,
  externalLabel,
}: {
  product: Product;
  storeConfig: StoreConfig;
  storeUi: StoreUi;
  whatsappDigits: string;
  externalLabel: string;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]!.id);
  const [showSizeChart, setShowSizeChart] = useState(false);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0]!;
  const price = product.price + activeVariant.priceDelta;
  const fullSku = `${product.sku}-${activeVariant.skuSuffix}`;
  const wishlisted = isWishlisted(product.slug);
  const primaryImage = product.images[0]!;
  const activeImage = product.images[activeImageIdx] ?? primaryImage;

  const fmt = (n: number) => formatPrice(n, storeConfig.currencyLocale, storeConfig.currency);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setOrigin({ x, y });
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Gallery with interactive zoom */}
      <div className="space-y-4 lg:col-span-6">
        <div
          onClick={() => setZoomed((z) => !z)}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setZoomed(false)}
          className={cn(
            "relative aspect-[3/4] overflow-hidden rounded-lg border bg-surface",
            zoomed ? "cursor-zoom-out" : "cursor-zoom-in",
          )}
        >
          <Image
            image={activeImage}
            preload
            sizes="(min-width: 1024px) 45vw, 100vw"
            style={
              zoomed
                ? { transform: "scale(1.8)", transformOrigin: `${origin.x}% ${origin.y}%` }
                : undefined
            }
            className="size-full object-cover transition-transform duration-300 ease-out"
          />
          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-xs font-medium shadow-sm">
            <ZoomIn className="size-3.5" aria-hidden="true" />
          </span>
        </div>

        {product.images.length > 1 ? (
          <div className="flex gap-3 overflow-x-auto pb-1">
            {product.images.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => {
                  setActiveImageIdx(idx);
                  setZoomed(false);
                }}
                className={cn(
                  "size-20 shrink-0 overflow-hidden rounded-md border bg-surface transition-opacity",
                  idx === activeImageIdx ? "ring-2 ring-primary" : "opacity-70 hover:opacity-100",
                )}
              >
                <Image image={img} sizes="80px" className="size-full object-cover" />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Product info & actions */}
      <div className="space-y-6 lg:col-span-6">
        <div className="space-y-2 border-b pb-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
            <span>{product.category}</span>
            <span>·</span>
            <span>
              {storeUi.skuLabel}: {fullSku}
            </span>
          </div>
          <h1 className="font-heading text-3xl font-semibold sm:text-4xl">{product.title}</h1>
          <p className="text-sm text-muted-foreground">{product.subtitle}</p>
          <div className="flex items-baseline gap-3 pt-2">
            <span className="text-2xl font-semibold">{fmt(price)}</span>
            {product.compareAtPrice ? (
              <span className="text-base text-muted-foreground line-through">
                {fmt(product.compareAtPrice)}
              </span>
            ) : null}
          </div>
          <p className="text-xs font-medium text-success">
            {product.inStock && activeVariant.inStock ? storeUi.inStock : storeUi.outOfStock}
          </p>
        </div>

        <VariantPicker
          variants={product.variants}
          selectedId={activeVariant.id}
          onSelect={(v) => setSelectedVariantId(v.id)}
          label={storeUi.selectVariant}
        />

        <div>
          <button
            type="button"
            onClick={() => setShowSizeChart((s) => !s)}
            className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-primary underline-offset-4 hover:underline"
          >
            <Ruler className="size-3.5" aria-hidden="true" />
            {storeUi.sizeChart}
          </button>

          {showSizeChart ? (
            <div className="mt-3 rounded-lg border bg-surface p-4 text-xs">
              <p className="font-heading text-base font-semibold">{storeConfig.sizeChart.title}</p>
              <p className="mt-0.5 text-muted-foreground">{storeConfig.sizeChart.subtitle}</p>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b">
                      {storeConfig.sizeChart.columns.map((col) => (
                        <th key={col} className="py-1.5 pr-3 font-medium">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {storeConfig.sizeChart.rows.map((row) => (
                      <tr key={row.join("-")} className="border-b last:border-b-0">
                        {row.map((cell, i) => (
                          <td key={`${cell}-${i}`} className="py-1.5 pr-3 text-muted-foreground">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2.5 text-muted-foreground">{storeConfig.sizeChart.note}</p>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            type="button"
            size="lg"
            className="min-h-12 flex-1"
            disabled={!product.inStock || !activeVariant.inStock}
            onClick={() =>
              addToCart({
                slug: product.slug,
                variantId: activeVariant.id,
                title: product.title,
                variantLabel: activeVariant.label,
                sku: fullSku,
                price,
                image: primaryImage,
              })
            }
          >
            {product.inStock && activeVariant.inStock ? storeUi.addToBag : storeUi.outOfStock}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() =>
              toggleWishlist({
                slug: product.slug,
                title: product.title,
                subtitle: product.subtitle,
                price,
                image: primaryImage,
                sku: fullSku,
                variantId: activeVariant.id,
                variantLabel: activeVariant.label,
              })
            }
            aria-pressed={wishlisted}
            className="min-h-12 gap-2"
          >
            <Heart
              className={cn("size-4", wishlisted && "fill-primary text-primary")}
              aria-hidden="true"
            />
            <span>{wishlisted ? storeUi.wishlistRemove : storeUi.wishlistAdd}</span>
          </Button>
        </div>

        <WhatsAppProductButton
          whatsappDigits={whatsappDigits}
          template={storeConfig.whatsappProductTemplate}
          productTitle={product.title}
          variantLabel={activeVariant.label}
          sku={fullSku}
          price={price}
          currencyLocale={storeConfig.currencyLocale}
          currency={storeConfig.currency}
          label={storeUi.askWhatsapp}
          externalLabel={externalLabel}
          className="w-full"
        />

        <TrustStrip items={storeConfig.trustStrip} />

        <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          {product.description.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="divide-y border-y">
          <details open className="py-4">
            <summary className="cursor-pointer font-heading text-lg font-semibold">
              {storeUi.specificationsTitle}
            </summary>
            <dl className="mt-3 space-y-2 text-sm">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{spec.label}</dt>
                  <dd className="text-right font-medium text-foreground">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </details>

          <details className="py-4">
            <summary className="cursor-pointer font-heading text-lg font-semibold">
              {storeUi.careTitle}
            </summary>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
              {product.care.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </div>
  );
}
