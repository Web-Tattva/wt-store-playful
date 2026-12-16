"use client";

import { Tag, X } from "lucide-react";
import { useState, type FormEvent } from "react";

import { useStore } from "./store-context";

export function CouponField() {
  const { appliedCoupon, couponError, applyCoupon, removeCoupon, storeUi } = useStore();
  const [code, setCode] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (applyCoupon(code)) setCode("");
  }

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
        {storeUi.coupon.label}
      </p>
      {appliedCoupon ? (
        <div className="flex items-center justify-between rounded-md border border-primary/30 bg-accent/50 px-3 py-2 text-sm">
          <span className="flex items-center gap-2 font-medium">
            <Tag className="size-4 text-primary" aria-hidden="true" />
            {storeUi.coupon.appliedPrefix} {appliedCoupon.code} ({appliedCoupon.label})
          </span>
          <button
            type="button"
            onClick={removeCoupon}
            aria-label={storeUi.coupon.remove}
            className="inline-flex min-h-8 min-w-8 items-center justify-center rounded text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={storeUi.coupon.placeholder}
            aria-label={storeUi.coupon.label}
            className="min-h-10 flex-1 rounded-md border border-input bg-background px-3 text-sm uppercase placeholder:normal-case focus-visible:outline-2 focus-visible:outline-ring"
          />
          <button
            type="submit"
            className="min-h-10 rounded-md border border-foreground/20 bg-secondary px-4 text-sm font-medium text-secondary-foreground transition-colors hover:bg-accent"
          >
            {storeUi.coupon.apply}
          </button>
        </form>
      )}
      {couponError ? <p className="text-xs text-destructive">{couponError}</p> : null}
    </div>
  );
}
