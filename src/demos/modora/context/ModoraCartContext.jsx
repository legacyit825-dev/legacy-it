import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const ModoraCartContext = createContext(null);

const STORAGE_KEY = "modora_demo_cart_v1";

function loadInitialCart() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ModoraCartProvider({ children }) {
  const [items, setItems] = useState(loadInitialCart);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.warn("Could not persist MODORA demo cart:", err);
    }
  }, [items]);

  const showToast = (productId, fallbackName) => {
    setToast({ id: Date.now(), productId, fallbackName });
  };

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const addItem = (product, options = {}) => {
    const size = options.size || product.sizes?.[0] || "One Size";
    const color = options.color || product.colors?.[0] || "Default";
    const quantity = Math.max(1, Number(options.quantity) || 1);
    const cartKey = `${product.id}__${size}__${color}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          image: product.images?.[0],
          size,
          color,
          quantity,
        },
      ];
    });

    showToast(product.id, product.name);
  };

  const updateQuantity = (cartKey, nextQuantity) => {
    if (nextQuantity <= 0) {
      removeItem(cartKey);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity: nextQuantity } : item
      )
    );
  };

  const removeItem = (cartKey) => {
    setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const clearCart = () => {
    setItems([]);
  };

  const totals = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const shipping = subtotal === 0 ? 0 : subtotal >= 200 ? 0 : 14;
    const total = subtotal + shipping;
    return { itemCount, subtotal, shipping, total };
  }, [items]);

  const value = {
    items,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    toast,
    dismissToast: () => setToast(null),
    ...totals,
  };

  return (
    <ModoraCartContext.Provider value={value}>
      {children}
    </ModoraCartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useModoraCart() {
  const ctx = useContext(ModoraCartContext);
  if (!ctx) {
    throw new Error("useModoraCart must be used within ModoraCartProvider");
  }
  return ctx;
}
