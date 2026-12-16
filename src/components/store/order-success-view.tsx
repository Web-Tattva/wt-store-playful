"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

import { LottieBadge } from "@/components/motion/lottie-badge";

import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";

import { useStore } from "./store-context";

type OrderSnapshot = {
  reference: string;
  items: { title: string; variantLabel: string; quantity: number; price: number }[];
  deliveryTitle: string;
  paymentTitle: string;
  total: number;
};

const LAST_ORDER_KEY = "wt_playful_last_order_v1";
const subscribeEmpty = () => () => {};
let cachedRaw: string | null = null;
let cachedOrder: OrderSnapshot | null = null;

function getOrderSnapshot(): OrderSnapshot | null {
  try {
    const raw = sessionStorage.getItem(LAST_ORDER_KEY);
    if (raw === cachedRaw) return cachedOrder;
    cachedRaw = raw;
    cachedOrder = raw ? (JSON.parse(raw) as OrderSnapshot) : null;
    return cachedOrder;
  } catch {
    return null;
  }
}

export function OrderSuccessView() {
  const { storeConfig, storeUi } = useStore();
  const { orderSuccess } = storeUi;
  const order = useSyncExternalStore(subscribeEmpty, getOrderSnapshot, () => null);

  const fmt = (n: number) => formatPrice(n, storeConfig.currencyLocale, storeConfig.currency);

  return (
    <div className="mx-auto max-w-2xl space-y-8 rounded-lg border bg-card p-8 text-center shadow-sm sm:p-12">
      <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-accent/70 p-2 shadow-sm">
        <LottieBadge className="size-12" />
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold tracking-widest text-highlight uppercase">
          {orderSuccess.eyebrow}
        </p>
        <h1 className="font-heading text-3xl font-semibold sm:text-4xl">{orderSuccess.title}</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">{orderSuccess.subtitle}</p>
      </div>

      {order ? (
        <dl className="space-y-3 rounded-lg border bg-surface p-6 text-left text-sm">
          <div className="flex justify-between gap-4 border-b pb-3">
            <dt className="text-muted-foreground">{orderSuccess.referenceLabel}</dt>
            <dd className="font-semibold">{order.reference}</dd>
          </div>
          <div className="border-b pb-3">
            <dt className="mb-2 text-muted-foreground">{orderSuccess.itemsLabel}</dt>
            <dd className="space-y-1">
              {order.items.map((item) => (
                <div key={`${item.title}-${item.variantLabel}`} className="flex justify-between">
                  <span>
                    {item.title} ({item.variantLabel}) × {item.quantity}
                  </span>
                  <span className="font-medium">{fmt(item.price * item.quantity)}</span>
                </div>
              ))}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{orderSuccess.deliveryLabel}</dt>
            <dd className="font-medium">{order.deliveryTitle}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{orderSuccess.paymentLabel}</dt>
            <dd className="font-medium">{order.paymentTitle}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t pt-3 text-base font-semibold">
            <dt>{orderSuccess.totalLabel}</dt>
            <dd>{fmt(order.total)}</dd>
          </div>
        </dl>
      ) : null}

      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild size="lg" className="min-h-11">
          <Link href="/shop">{orderSuccess.backToShop}</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="min-h-11">
          <Link href="/contact">{orderSuccess.contactConcierge}</Link>
        </Button>
      </div>
    </div>
  );
}
