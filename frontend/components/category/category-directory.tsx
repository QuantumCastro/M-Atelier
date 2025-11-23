"use client";

import Link from "next/link";

import { useI18n } from "@/components/i18n/intl-provider";
import type { Category, Product } from "@/lib/shop";
import { ProductCard } from "@/components/catalog/product-card";

type CategoryDirectoryProps = {
  categories: Array<{
    category: Category;
    products: Product[];
  }>;
};

export function CategoryDirectory({ categories }: CategoryDirectoryProps) {
  const { locale } = useI18n();
  return (
    <div className="flex flex-col gap-10 px-4 py-8">
      {categories.map(({ category, products }) => (
        <section key={category.slug} className="space-y-4">
          <header className="flex flex-col gap-2">
            <p className="text-sm uppercase tracking-[0.3em] text-muted">
              {category.icon} {category.copy.name[locale]}
            </p>
            <h2 className="text-2xl font-semibold">{category.copy.hero[locale]}</h2>
            <p className="text-sm text-muted">{category.copy.description[locale]}</p>
            <Link href={`/categorias/${category.slug}`} className="text-sm font-semibold text-brand">
              Abrir categoría →
            </Link>
          </header>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

