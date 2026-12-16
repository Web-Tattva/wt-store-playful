"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import type { Coupon, ImageData, Product, StoreConfig, StoreUi } from "@/lib/schema";

export type CartItem = {
  slug: string;
  variantId: string;
  title: string;
  variantLabel: string;
  sku: string;
  price: number;
  image: ImageData;
  quantity: number;
};

export type WishlistItem = {
  slug: string;
  title: string;
  subtitle: string;
  price: number;
  image: ImageData;
  sku: string;
  variantId: string;
  variantLabel: string;
};

type StoreContextValue = {
  cart: CartItem[];
  wishlist: WishlistItem[];
  cartCount: number;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  appliedCoupon: Coupon | null;
  couponError: string | null;
  isCartOpen: boolean;
  quickViewProduct: Product | null;
  storeConfig: StoreConfig;
  storeUi: StoreUi;
  whatsappDigits: string;
  openCart: () => void;
  closeCart: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  addToCart: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  updateQuantity: (slug: string, variantId: string, quantity: number) => void;
  removeFromCart: (slug: string, variantId: string) => void;
  clearCart: () => void;
  toggleWishlist: (item: WishlistItem) => void;
  isWishlisted: (slug: string) => boolean;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = "wt_playful_cart_v1";
const WISHLIST_KEY = "wt_playful_wishlist_v1";
const COUPON_KEY = "wt_playful_coupon_v1";

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export function StoreProvider({
  children,
  coupons,
  storeConfig,
  storeUi,
  whatsappDigits,
}: {
  children: ReactNode;
  coupons: Coupon[];
  storeConfig: StoreConfig;
  storeUi: StoreUi;
  whatsappDigits: string;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const rawCart = localStorage.getItem(CART_KEY);
        if (rawCart) setCart(JSON.parse(rawCart) as CartItem[]);
        const rawWish = localStorage.getItem(WISHLIST_KEY);
        if (rawWish) setWishlist(JSON.parse(rawWish) as WishlistItem[]);
        const rawCode = localStorage.getItem(COUPON_KEY);
        if (rawCode) {
          const found = coupons.find((c) => c.code.toUpperCase() === rawCode.toUpperCase());
          if (found) setAppliedCoupon(found);
        }
      } catch {
        // ignore storage errors
      }
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, [coupons]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (appliedCoupon) localStorage.setItem(COUPON_KEY, appliedCoupon.code);
      else localStorage.removeItem(COUPON_KEY);
    } catch {
      // ignore
    }
  }, [appliedCoupon, hydrated]);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  );

  const discount = useMemo(() => {
    if (!appliedCoupon || subtotal < appliedCoupon.minOrder) return 0;
    return appliedCoupon.type === "percent"
      ? Math.round((subtotal * appliedCoupon.value) / 100)
      : Math.min(appliedCoupon.value, subtotal);
  }, [appliedCoupon, subtotal]);

  const shippingFee = useMemo(() => {
    if (cart.length === 0) return 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    return afterDiscount >= storeConfig.freeShippingThreshold ? 0 : storeConfig.standardShippingFee;
  }, [cart.length, subtotal, discount, storeConfig]);

  const total = Math.max(0, subtotal - discount + shippingFee);
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const addToCart = useCallback((item: Omit<CartItem, "quantity">, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.slug === item.slug && i.variantId === item.variantId);
      const existing = idx >= 0 ? prev[idx] : undefined;
      if (existing) {
        const next = [...prev];
        next[idx] = { ...existing, quantity: existing.quantity + qty };
        return next;
      }
      return [...prev, { ...item, quantity: qty }];
    });
    setIsCartOpen(true);
  }, []);

  const updateQuantity = useCallback((slug: string, variantId: string, quantity: number) => {
    setCart((prev) =>
      quantity <= 0
        ? prev.filter((i) => !(i.slug === slug && i.variantId === variantId))
        : prev.map((i) => (i.slug === slug && i.variantId === variantId ? { ...i, quantity } : i)),
    );
  }, []);

  const removeFromCart = useCallback((slug: string, variantId: string) => {
    setCart((prev) => prev.filter((i) => !(i.slug === slug && i.variantId === variantId)));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCoupon(null);
    setCouponError(null);
  }, []);

  const toggleWishlist = useCallback((item: WishlistItem) => {
    setWishlist((prev) => {
      const exists = prev.some((w) => w.slug === item.slug);
      return exists ? prev.filter((w) => w.slug !== item.slug) : [...prev, item];
    });
  }, []);

  const isWishlisted = useCallback(
    (slug: string) => wishlist.some((w) => w.slug === slug),
    [wishlist],
  );

  const applyCoupon = useCallback(
    (rawCode: string): boolean => {
      const code = rawCode.trim().toUpperCase();
      if (!code) {
        setCouponError(storeUi.coupon.invalid);
        return false;
      }
      const match = coupons.find((c) => c.code.toUpperCase() === code);
      if (!match) {
        setCouponError(storeUi.coupon.invalid);
        return false;
      }
      if (subtotal < match.minOrder) {
        const minFormatted = new Intl.NumberFormat(storeConfig.currencyLocale, {
          style: "currency",
          currency: storeConfig.currency,
          maximumFractionDigits: 0,
        }).format(match.minOrder);
        setCouponError(storeUi.coupon.minOrderError.replace("{min}", minFormatted));
        return false;
      }
      setAppliedCoupon(match);
      setCouponError(null);
      return true;
    },
    [coupons, subtotal, storeConfig, storeUi],
  );

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    setCouponError(null);
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      cartCount,
      subtotal,
      discount,
      shippingFee,
      total,
      appliedCoupon,
      couponError,
      isCartOpen,
      quickViewProduct,
      storeConfig,
      storeUi,
      whatsappDigits,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      openQuickView: (p) => setQuickViewProduct(p),
      closeQuickView: () => setQuickViewProduct(null),
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      applyCoupon,
      removeCoupon,
    }),
    [
      cart,
      wishlist,
      cartCount,
      subtotal,
      discount,
      shippingFee,
      total,
      appliedCoupon,
      couponError,
      isCartOpen,
      quickViewProduct,
      storeConfig,
      storeUi,
      whatsappDigits,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      applyCoupon,
      removeCoupon,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
