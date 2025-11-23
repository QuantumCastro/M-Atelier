import type { Metadata } from "next";

import { CatalogView } from "@/components/catalog/catalog-view";
import { getAllProducts, getFamilies } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Catálogo · Meridian Atelier",
  description: "Explora ropa y zapatos estáticos listos para carrito y checkout demo.",
};

export default function CatalogPage() {
  const products = getAllProducts();
  const families = getFamilies();
  const colors = Array.from(new Set(products.flatMap((product) => product.availableColors)));
  const sizes = Array.from(new Set(products.flatMap((product) => product.availableSizes)));

  return (
    <CatalogView products={products} families={families} colors={colors} sizes={sizes} defaultFilters={{ sort: "featured" }} />
  );
}

