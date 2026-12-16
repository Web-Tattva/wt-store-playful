"use client";

import dynamic from "next/dynamic";

import { useStore } from "./store-context";

const LazyCartDrawer = dynamic(() => import("./cart-drawer").then((m) => m.CartDrawer), {
  ssr: false,
});
const LazyQuickViewModal = dynamic(
  () => import("./quick-view-modal").then((m) => m.QuickViewModal),
  { ssr: false },
);

/**
 * Only mounts Radix Sheet / Dialog chunks when the user opens the bag or quick-view,
 * keeping initial page JS minimal.
 */
export function StoreOverlays() {
  const { isCartOpen, quickViewProduct } = useStore();
  return (
    <>
      {isCartOpen ? <LazyCartDrawer /> : null}
      {quickViewProduct ? <LazyQuickViewModal /> : null}
    </>
  );
}
