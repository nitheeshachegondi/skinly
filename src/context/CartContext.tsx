"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useCallback,
} from "react";
import { products } from "@/data/products";
import { getLivePrice } from "@/lib/priceEngine";

export interface CartItem {
  productId: string;
  addedAt: string; // ISO date
  priceWhenAdded: number;
}

export interface PriceAlert {
  id: string;
  productId: string;
  productName: string;
  oldPrice: number;
  newPrice: number;
  seenAt: string;
  read: boolean;
}

interface CartContextValue {
  items: CartItem[];
  alerts: PriceAlert[];
  unreadAlertCount: number;
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  isInCart: (productId: string) => boolean;
  markAlertsRead: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const CART_KEY = "skinly_cart_v1";
const ALERTS_KEY = "skinly_alerts_v1";

// Module-level Set to prevent price_drop_detected from re-firing
// for the same product+price combination across component remounts.
const trackedPriceDrops = new Set<string>();

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem(CART_KEY);
      const storedAlerts = localStorage.getItem(ALERTS_KEY);
      if (storedCart) setItems(JSON.parse(storedCart));
      if (storedAlerts) setAlerts(JSON.parse(storedAlerts));
    } catch {
      // ignore corrupt storage
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist on change
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(ALERTS_KEY, JSON.stringify(alerts));
  }, [alerts, hydrated]);

  // Check for price drops on cart items whenever cart changes or on interval
  const checkForDrops = useCallback(() => {
    setItems((currentItems) => {
      if (currentItems.length === 0) return currentItems;

      const newAlerts: PriceAlert[] = [];

      currentItems.forEach((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return;
        const live = getLivePrice(product);

        if (live.price < item.priceWhenAdded) {
          setAlerts((currentAlerts) => {
            const alreadyAlerted = currentAlerts.some(
              (a) => a.productId === item.productId && a.newPrice === live.price
            );
            if (alreadyAlerted) return currentAlerts;

            const alert: PriceAlert = {
              id: `${item.productId}-${Date.now()}`,
              productId: item.productId,
              productName: product.name,
              oldPrice: item.priceWhenAdded,
              newPrice: live.price,
              seenAt: new Date().toISOString(),
              read: false,
            };

            // Track price drop (module-level dedup prevents re-firing)
            const dropKey = `${item.productId}-${live.price}`;
            if (!trackedPriceDrops.has(dropKey)) {
              trackedPriceDrops.add(dropKey);
              const dropAmount = item.priceWhenAdded - live.price;
              const dropPct = Math.round((dropAmount / item.priceWhenAdded) * 100);
              if (typeof window !== "undefined" && window.pendo) {
                pendo.track("price_drop_detected", {
                  product_id: item.productId,
                  product_name: product.name,
                  old_price: item.priceWhenAdded,
                  new_price: live.price,
                  drop_amount: dropAmount,
                  drop_percentage: dropPct,
                });
              }
            }

            return [alert, ...currentAlerts];
          });
        }
      });

      return currentItems;
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    checkForDrops();
    const interval = setInterval(checkForDrops, 15000);
    return () => clearInterval(interval);
  }, [hydrated, checkForDrops]);

  const addToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    const live = product ? getLivePrice(product) : null;

    setItems((prev) => {
      if (prev.some((i) => i.productId === productId)) return prev;
      return [
        ...prev,
        {
          productId,
          addedAt: new Date().toISOString(),
          priceWhenAdded: live?.price ?? product?.basePrice ?? 0,
        },
      ];
    });

    // Track add-to-cart (only if not already in cart)
    if (product && !items.some((i) => i.productId === productId)) {
      const priceAdded = live?.price ?? product.basePrice ?? 0;
      if (typeof window !== "undefined" && window.pendo) {
        pendo.track("product_added_to_cart", {
          product_id: product.id,
          product_name: product.name,
          brand: product.brand,
          category: product.category,
          price_when_added: priceAdded,
          mrp: product.mrp,
          percent_off: live?.percentOff ?? 0,
          concerns: product.concerns.join(","),
          cart_size_after: items.length + 1,
        });
      }
    }
  };

  const removeFromCart = (productId: string) => {
    // Capture context before removal for tracking
    const cartItem = items.find((i) => i.productId === productId);
    const product = products.find((p) => p.id === productId);

    setItems((prev) => prev.filter((i) => i.productId !== productId));

    if (product && cartItem) {
      const live = getLivePrice(product);
      if (typeof window !== "undefined" && window.pendo) {
        pendo.track("product_removed_from_cart", {
          product_id: product.id,
          product_name: product.name,
          brand: product.brand,
          category: product.category,
          price_when_added: cartItem.priceWhenAdded,
          current_price: live.price,
          cart_size_after: items.length - 1,
        });
      }
    }
  };

  const isInCart = (productId: string) => items.some((i) => i.productId === productId);

  const markAlertsRead = useCallback(() => {
    setAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
  }, []);

  const unreadAlertCount = alerts.filter((a) => !a.read).length;

  return (
    <CartContext.Provider
      value={{
        items,
        alerts,
        unreadAlertCount,
        addToCart,
        removeFromCart,
        isInCart,
        markAlertsRead,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
