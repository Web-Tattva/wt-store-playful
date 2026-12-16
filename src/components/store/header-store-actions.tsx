"use client";

import { Heart, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";

import { useStore } from "./store-context";

export function HeaderStoreActions() {
  const { cartCount, wishlist, openCart, storeUi } = useStore();

  return (
    <div className="flex items-center gap-0.5">
      <Link
        href="/search"
        aria-label={storeUi.searchLabel}
        className="inline-flex size-10 items-center justify-center rounded-md text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
      >
        <Search className="size-4.5" aria-hidden="true" />
      </Link>

      <Link
        href="/wishlist"
        aria-label={storeUi.wishlistLabel}
        className="relative inline-flex size-10 items-center justify-center rounded-md text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
      >
        <Heart className="size-4.5" aria-hidden="true" />
        {wishlist.length > 0 ? (
          <span className="absolute top-1.5 right-1.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
            {wishlist.length}
          </span>
        ) : null}
      </Link>

      <button
        type="button"
        onClick={openCart}
        aria-label={storeUi.bagLabel}
        className="relative inline-flex size-10 items-center justify-center rounded-md text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
      >
        <ShoppingBag className="size-4.5" aria-hidden="true" />
        {cartCount > 0 ? (
          <span className="absolute top-1.5 right-1.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
            {cartCount}
          </span>
        ) : null}
      </button>
    </div>
  );
}
