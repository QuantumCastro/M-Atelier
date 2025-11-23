import type { Metadata } from "next";

import { CategoryDirectory } from "@/components/category/category-directory";
import { getAllCategories, getAllProducts } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Categorías · Meridian Atelier",
};

export default function CategoriesPage() {
  const categories = getAllCategories();
  const products = getAllProducts();
  const mapping = categories.map((category) => ({
    category,
    products: products.filter((product) => category.featuredProductIds.includes(product.id)),
  }));

  return <CategoryDirectory categories={mapping} />;
}

