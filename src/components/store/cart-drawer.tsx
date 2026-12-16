"use client";

import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Link from "next/link";

import { Image } from "@/components/primitives/image";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatPrice } from "@/lib/format";
import { productPath } from "@/lib/routes";

import { CouponField } from "./coupon-field";
import { useStore } from "./store-context";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    subtotal,
    discount,
    shippingFee,
    total,
    storeConfig,
    storeUi,
  } = useStore();

  const fmt = (n: number) => formatPrice(n, storeConfig.currencyLocale, storeConfig.currency);

  return (
    <Sheet open={isCartOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader className="border-b pb-4">
          <SheetTitle className="flex items-center gap-2 font-heading text-2xl font-semibold">
            <ShoppingBag className="size-5 text-primary" aria-hidden="true" />
            {storeUi.bagTitle}
          </SheetTitle>
        </SheetHeader>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
            <ShoppingBag className="size-10 text-muted-foreground/50" aria-hidden="true" />
            <p className="text-sm text-muted-foreground">{storeUi.bagEmpty}</p>
            <Button asChild onClick={closeCart}>
              <Link href="/shop">{storeUi.bagEmptyCta}</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto py-4">
              {cart.map((item) => (
                <div
                  key={`${item.slug}-${item.variantId}`}
                  className="flex gap-3.5 border-b pb-4 last:border-b-0"
                >
                  <Link
                    href={productPath(item.slug)}
                    onClick={closeCart}
                    className="size-20 shrink-0 overflow-hidden rounded-md bg-surface"
                  >
                    <Image image={item.image} sizes="80px" className="size-full object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={productPath(item.slug)}
                          onClick={closeCart}
                          className="font-heading text-base leading-tight font-semibold hover:text-primary"
                        >
                          {item.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.slug, item.variantId)}
                          aria-label={`${storeUi.remove} ${item.title}`}
                          className="inline-flex size-8 items-center justify-center rounded text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground">{item.variantLabel}</p>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.slug, item.variantId, item.quantity - 1)
                          }
                          aria-label={`${storeUi.quantity} -`}
                          className="inline-flex size-8 items-center justify-center hover:bg-accent"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.slug, item.variantId, item.quantity + 1)
                          }
                          aria-label={`${storeUi.quantity} +`}
                          className="inline-flex size-8 items-center justify-center hover:bg-accent"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold">{fmt(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4">
              <CouponField />
            </div>

            <SheetFooter className="mt-4 block space-y-3 border-t pt-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>{storeUi.subtotal}</span>
                  <span>{fmt(subtotal)}</span>
                </div>
                {discount > 0 ? (
                  <div className="flex justify-between text-success">
                    <span>{storeUi.discount}</span>
                    <span>-{fmt(discount)}</span>
                  </div>
                ) : null}
                <div className="flex justify-between text-muted-foreground">
                  <span>{storeUi.shipping}</span>
                  <span>{shippingFee === 0 ? storeUi.freeShipping : fmt(shippingFee)}</span>
                </div>
                <div className="flex justify-between border-t pt-2 text-base font-semibold text-foreground">
                  <span>{storeUi.total}</span>
                  <span>{fmt(total)}</span>
                </div>
              </div>

              <Button asChild className="min-h-11 w-full" onClick={closeCart}>
                <Link href="/checkout">{storeUi.proceedToCheckout}</Link>
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
