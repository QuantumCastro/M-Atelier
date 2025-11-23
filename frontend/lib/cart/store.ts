"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type { LocalizedText, Product } from "@/lib/shop";
import { formatCRC, formatUSD, convertUSDToCRC } from "@/lib/currency";

export type CartItem = {
  id: string;
  productId: string;
  slug: string;
  name: LocalizedText;
  category: string;
  color: string;
  size: string;
  priceUSD: number;
  quantity: number;
  image?: string;
};

type CartState = {
  items: CartItem[];
  addItem: (product: Product, options: { color: string; size: string }) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clear: () => void;
};

const MAX_PER_LINE = 10;

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (product, options) => {
        set((state) => {
          const existing = state.items.find(
            (item) => item.productId === product.id && item.color === options.color && item.size === options.size,
          );

          if (existing) {
            const updatedQty = Math.min(existing.quantity + 1, MAX_PER_LINE);
            return {
              items: state.items.map((item) => (item.id === existing.id ? { ...item, quantity: updatedQty } : item)),
            };
          }

          const newItem: CartItem = {
            id: `${product.id}-${options.color}-${options.size}`,
            productId: product.id,
            slug: product.slug,
            name: product.copy.name,
            category: product.category,
            color: options.color,
            size: options.size,
            priceUSD: product.priceUSD,
            quantity: 1,
            image: product.media.cover,
          };

          return { items: [...state.items, newItem] };
        });
      },
      removeItem: (itemId) => {
        set((state) => ({ items: state.items.filter((item) => item.id !== itemId) }));
      },
      updateQuantity: (itemId, quantity) => {
        const safeQuantity = Math.max(1, Math.min(quantity, MAX_PER_LINE));
        set((state) => ({
          items: state.items.map((item) => (item.id === itemId ? { ...item, quantity: safeQuantity } : item)),
        }));
      },
      clear: () => set({ items: [] }),
    }),
    {
      name: "demo-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export function getCartTotals(items: CartItem[]) {
  const subtotalUSD = items.reduce((total, item) => total + item.priceUSD * item.quantity, 0);
  const shippingUSD = items.length > 0 ? 18 : 0;
  const taxesUSD = Number((subtotalUSD * 0.13).toFixed(2));
  const totalUSD = subtotalUSD + shippingUSD + taxesUSD;

  return {
    subtotalUSD,
    shippingUSD,
    taxesUSD,
    totalUSD,
    subtotalCRC: convertUSDToCRC(subtotalUSD),
    shippingCRC: convertUSDToCRC(shippingUSD),
    taxesCRC: convertUSDToCRC(taxesUSD),
    totalCRC: convertUSDToCRC(totalUSD),
    human: {
      subtotal: { usd: formatUSD(subtotalUSD), crc: formatCRC(convertUSDToCRC(subtotalUSD)) },
      shipping: { usd: formatUSD(shippingUSD), crc: formatCRC(convertUSDToCRC(shippingUSD)) },
      taxes: { usd: formatUSD(taxesUSD), crc: formatCRC(convertUSDToCRC(taxesUSD)) },
      total: { usd: formatUSD(totalUSD), crc: formatCRC(convertUSDToCRC(totalUSD)) },
    },
  };
}
