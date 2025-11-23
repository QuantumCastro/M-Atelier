import type { Metadata } from "next";
import { Suspense } from "react";

import { SearchPanel } from "@/components/search/search-panel";
import { getAllProducts } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Buscar · Meridian Atelier",
  description: "Filtra y encuentra productos en el catálogo estático.",
};

export default function SearchPage() {
  const products = getAllProducts();
  return (
    <Suspense fallback={<section className="px-4 py-12 text-sm text-muted">Cargando búsqueda…</section>}>
      <SearchPanel products={products} />
    </Suspense>
  );
}
