"use client";

import Link from "next/link";
import { useState } from "react";

import { Image } from "@/components/primitives/image";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatPrice } from "@/lib/format";
import { productPath } from "@/lib/routes";

import { useStore } from "./store-context";
import { VariantPicker } from "./variant-picker";
import { WhatsAppProductButton } from "./whatsapp-product-button";

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart, storeConfig, storeUi, whatsappDigits } =
    useStore();
  const [selectedVariantId, setSelectedVariantId] = useState<string>("");

  if (!quickViewProduct) return null;

  const activeVariant =
    quickViewProduct.variants.find((v) => v.id === selectedVariantId) ??
    quickViewProduct.variants[0]!;
  const primaryImage = quickViewProduct.images[0]!;
  const price = quickViewProduct.price + activeVariant.priceDelta;
  const fullSku = `${quickViewProduct.sku}-${activeVariant.skuSuffix}`;

  return (
    <Dialog open={Boolean(quickViewProduct)} onOpenChange={(open) => !open && closeQuickView()}>
      <DialogContent className="max-w-2xl overflow-hidden p-0 sm:grid sm:grid-cols-2">
        <div className="relative aspect-[3/4] bg-surface">
          <Image
            image={primaryImage}
            sizes="(max-width: 640px) 100vw, 340px"
            className="size-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-between gap-5 p-6">
          <div className="space-y-4">
            <DialogHeader className="text-left">
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {quickViewProduct.category} · {storeUi.skuLabel}: {fullSku}
              </p>
              <DialogTitle className="font-heading text-2xl font-semibold">
                {quickViewProduct.title}
              </DialogTitle>
            </DialogHeader>

            <p className="text-lg font-semibold">
              {formatPrice(price, storeConfig.currencyLocale, storeConfig.currency)}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {quickViewProduct.description[0]}
            </p>

            <VariantPicker
              variants={quickViewProduct.variants}
              selectedId={activeVariant.id}
              onSelect={(v) => setSelectedVariantId(v.id)}
              label={storeUi.selectVariant}
            />
          </div>

          <div className="space-y-2.5 pt-2">
            <Button
              type="button"
              className="min-h-11 w-full"
              disabled={!quickViewProduct.inStock || !activeVariant.inStock}
              onClick={() => {
                addToCart({
                  slug: quickViewProduct.slug,
                  variantId: activeVariant.id,
                  title: quickViewProduct.title,
                  variantLabel: activeVariant.label,
                  sku: fullSku,
                  price,
                  image: primaryImage,
                });
                closeQuickView();
              }}
            >
              {quickViewProduct.inStock && activeVariant.inStock
                ? storeUi.addToBag
                : storeUi.outOfStock}
            </Button>

            <WhatsAppProductButton
              whatsappDigits={whatsappDigits}
              template={storeConfig.whatsappProductTemplate}
              productTitle={quickViewProduct.title}
              variantLabel={activeVariant.label}
              sku={fullSku}
              price={price}
              currencyLocale={storeConfig.currencyLocale}
              currency={storeConfig.currency}
              label={storeUi.askWhatsapp}
              className="w-full"
            />

            <Link
              href={productPath(quickViewProduct.slug)}
              onClick={closeQuickView}
              className="block py-2 text-center text-xs font-medium tracking-wider text-muted-foreground uppercase underline-offset-4 hover:text-foreground hover:underline"
            >
              {storeUi.viewDetails}
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
