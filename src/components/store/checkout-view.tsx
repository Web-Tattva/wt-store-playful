"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Image } from "@/components/primitives/image";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

import { CouponField } from "./coupon-field";
import { useStore } from "./store-context";
import { TrustStrip } from "./trust-strip";

const LAST_ORDER_KEY = "wt_playful_last_order_v1";

export function CheckoutView() {
  const router = useRouter();
  const { cart, subtotal, discount, clearCart, storeConfig, storeUi } = useStore();
  const { checkout } = storeUi;

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [notes, setNotes] = useState("");
  const [deliveryId, setDeliveryId] = useState(checkout.deliveryMethods[0]!.id);
  const [paymentId, setPaymentId] = useState(checkout.paymentMethods[0]!.id);
  const [submitting, setSubmitting] = useState(false);

  const selectedDelivery =
    checkout.deliveryMethods.find((m) => m.id === deliveryId) ?? checkout.deliveryMethods[0]!;
  const selectedPayment =
    checkout.paymentMethods.find((m) => m.id === paymentId) ?? checkout.paymentMethods[0]!;

  const baseShipping =
    Math.max(0, subtotal - discount) >= storeConfig.freeShippingThreshold
      ? 0
      : storeConfig.standardShippingFee;
  const effectiveShipping =
    selectedDelivery.id === "showroom-pickup" ? 0 : Math.max(baseShipping, selectedDelivery.fee);
  const finalTotal = Math.max(0, subtotal - discount + effectiveShipping);

  const fmt = (n: number) => formatPrice(n, storeConfig.currencyLocale, storeConfig.currency);

  if (cart.length === 0) {
    return (
      <div className="rounded-lg border bg-surface p-10 text-center">
        <p className="text-muted-foreground">{checkout.emptyBag}</p>
        <Button asChild className="mt-5 min-h-11">
          <Link href="/shop">{storeUi.bagEmptyCta}</Link>
        </Button>
      </div>
    );
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const ref = `KA-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const snapshot = {
      reference: ref,
      customer: { fullName, phone, email, city, state: stateName, pincode },
      items: cart.map((i) => ({
        title: i.title,
        variantLabel: i.variantLabel,
        quantity: i.quantity,
        price: i.price,
      })),
      deliveryTitle: selectedDelivery.title,
      paymentTitle: selectedPayment.title,
      total: finalTotal,
    };
    try {
      sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(snapshot));
    } catch {
      // ignore
    }
    clearCart();
    router.push(`/order-success?ref=${encodeURIComponent(ref)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-12">
      <div className="space-y-8 lg:col-span-7">
        {/* Step 1: Contact */}
        <section className="space-y-4 rounded-lg border bg-card p-6">
          <h2 className="font-heading text-xl font-semibold">{checkout.contactStep}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5 text-sm">
              <span className="font-medium">{checkout.fields.fullName}</span>
              <input
                required
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="min-h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
              />
            </label>
            <label className="space-y-1.5 text-sm">
              <span className="font-medium">{checkout.fields.phone}</span>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="min-h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
              />
            </label>
          </div>
          <label className="block space-y-1.5 text-sm">
            <span className="font-medium">{checkout.fields.email}</span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
            />
          </label>
        </section>

        {/* Step 2: Address */}
        <section className="space-y-4 rounded-lg border bg-card p-6">
          <h2 className="font-heading text-xl font-semibold">{checkout.addressStep}</h2>
          <label className="block space-y-1.5 text-sm">
            <span className="font-medium">{checkout.fields.addressLine}</span>
            <input
              required
              type="text"
              value={addressLine}
              onChange={(e) => setAddressLine(e.target.value)}
              className="min-h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="space-y-1.5 text-sm">
              <span className="font-medium">{checkout.fields.city}</span>
              <input
                required
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="min-h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
              />
            </label>
            <label className="space-y-1.5 text-sm">
              <span className="font-medium">{checkout.fields.state}</span>
              <input
                required
                type="text"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="min-h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
              />
            </label>
            <label className="space-y-1.5 text-sm">
              <span className="font-medium">{checkout.fields.pincode}</span>
              <input
                required
                type="text"
                pattern="[0-9]{6}"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="min-h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
              />
            </label>
          </div>
          <label className="block space-y-1.5 text-sm">
            <span className="font-medium">{checkout.fields.notes}</span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
          </label>
        </section>

        {/* Step 3: Delivery */}
        <section className="space-y-3 rounded-lg border bg-card p-6">
          <h2 className="font-heading text-xl font-semibold">{checkout.deliveryStep}</h2>
          <div className="space-y-2.5">
            {checkout.deliveryMethods.map((method) => (
              <label
                key={method.id}
                className={cn(
                  "flex cursor-pointer items-start justify-between gap-4 rounded-md border p-4 transition-colors",
                  deliveryId === method.id ? "border-primary bg-accent/40" : "hover:bg-surface",
                )}
              >
                <span className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryId === method.id}
                    onChange={() => setDeliveryId(method.id)}
                    className="mt-1"
                  />
                  <span>
                    <span className="block text-sm font-medium">{method.title}</span>
                    <span className="block text-xs text-muted-foreground">{method.subtitle}</span>
                  </span>
                </span>
                <span className="text-sm font-semibold">
                  {method.fee === 0 ? storeUi.freeShipping : fmt(method.fee)}
                </span>
              </label>
            ))}
          </div>
        </section>

        {/* Step 4: Payment */}
        <section className="space-y-3 rounded-lg border bg-card p-6">
          <h2 className="font-heading text-xl font-semibold">{checkout.paymentStep}</h2>
          <div className="space-y-2.5">
            {checkout.paymentMethods.map((method) => (
              <label
                key={method.id}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors",
                  paymentId === method.id ? "border-primary bg-accent/40" : "hover:bg-surface",
                )}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentId === method.id}
                  onChange={() => setPaymentId(method.id)}
                  className="mt-1"
                />
                <span>
                  <span className="block text-sm font-medium">{method.title}</span>
                  <span className="block text-xs text-muted-foreground">{method.subtitle}</span>
                </span>
              </label>
            ))}
          </div>
        </section>
      </div>

      {/* Order Summary */}
      <aside className="space-y-6 lg:col-span-5">
        <div className="sticky top-24 space-y-5 rounded-lg border bg-surface p-6">
          <h2 className="font-heading text-xl font-semibold">{checkout.orderSummary}</h2>

          <div className="space-y-3 border-b pb-4">
            {cart.map((item) => (
              <div key={`${item.slug}-${item.variantId}`} className="flex items-center gap-3">
                <div className="size-14 shrink-0 overflow-hidden rounded border bg-card">
                  <Image image={item.image} sizes="56px" className="size-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.variantLabel} × {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-semibold">{fmt(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <CouponField />

          <div className="space-y-2 border-t pt-4 text-sm">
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
              <span>{effectiveShipping === 0 ? storeUi.freeShipping : fmt(effectiveShipping)}</span>
            </div>
            <div className="flex justify-between border-t pt-2 text-base font-semibold">
              <span>{storeUi.total}</span>
              <span>{fmt(finalTotal)}</span>
            </div>
          </div>

          <Button type="submit" size="lg" disabled={submitting} className="min-h-12 w-full">
            {submitting ? checkout.placingOrder : checkout.placeOrder}
          </Button>

          <TrustStrip items={storeConfig.trustStrip} />
        </div>
      </aside>
    </form>
  );
}
