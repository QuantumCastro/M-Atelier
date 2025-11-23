import type { Metadata } from "next";

import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = {
  title: "Carrito · Meridian Atelier",
};

export default function CartPage() {
  return <CartView />;
}

