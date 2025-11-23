import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CatalogView } from "@/components/catalog/catalog-view";
import { CategoryHero } from "@/components/category/category-hero";
import { getAllProducts, getCategoryBySlug, getAllCategories } from "@/lib/shop";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  return {
    title: `Categoría ${params.slug} · Meridian Atelier`,
  };
}

export default function CategoryPage({ params }: PageProps) {
  const category = getCategoryBySlug(params.slug);
  if (!category) {
    notFound();
  }

  const products = getAllProducts().filter((product) => product.category === category.slug);
  const colors = Array.from(new Set(products.flatMap((product) => product.availableColors)));
  const sizes = Array.from(new Set(products.flatMap((product) => product.availableSizes)));

  return (
    <>
      <CategoryHero category={category} />
      <CatalogView
        products={products}
        families={[category.type]}
        colors={colors}
        sizes={sizes}
        defaultFilters={{ category: category.type }}
      />
    </>
  );
}

