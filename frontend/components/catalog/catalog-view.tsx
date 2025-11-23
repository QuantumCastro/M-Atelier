"use client";

import { useMemo, useState } from "react";

import { useI18n } from "@/components/i18n/intl-provider";
import { Button } from "@/components/ui/button";
import type { CatalogFilters, Product } from "@/lib/shop";
import { applyCatalogFilters } from "@/lib/shop";
import { ProductCard } from "@/components/catalog/product-card";

type CatalogViewProps = {
  products: Product[];
  families: string[];
  colors: string[];
  sizes: string[];
  defaultFilters?: CatalogFilters;
};

const CATEGORY_LABELS = {
  ropa: { en: "Apparel", es: "Ropa" },
  zapatos: { en: "Footwear", es: "Zapatos" },
} as const;

export function CatalogView({ products, families, colors, sizes, defaultFilters }: CatalogViewProps) {
  const { t, locale } = useI18n();
  const [filters, setFilters] = useState<CatalogFilters>(defaultFilters ?? { sort: "featured" });
  const [visible, setVisible] = useState(9);

  const filteredProducts = useMemo(() => applyCatalogFilters(products, filters), [products, filters]);
  const visibleProducts = filteredProducts.slice(0, visible);

  const categoryLabel = filters.category ? CATEGORY_LABELS[filters.category]?.[locale] ?? filters.category : undefined;
  const emptyMessage = categoryLabel ? t("catalog.emptyCategory", { category: categoryLabel }) : t("catalog.empty");

  const updateFilter = (key: keyof CatalogFilters, value?: string) => {
    setVisible(9);
    setFilters((current) => {
      const next = { ...current };
      if (!value || value === "all") {
        delete next[key];
        return { ...next };
      }
      return { ...next, [key]: value };
    });
  };

  const clearFilters = () => {
    setFilters({ sort: "featured" });
    setVisible(9);
  };

  return (
    <div className="flex flex-col gap-8 px-4">
      <div className="rounded-3xl border border-border/60 bg-card p-4 shadow-sm">
        <div className="flex flex-wrap gap-4">
          <FilterSelect label={t("filters.family")} value={(filters.family as string) ?? "all"} onChange={(value) => updateFilter("family", value)}>
            <option value="all">All</option>
            {families.map((family) => (
              <option key={family} value={family}>
                {family}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect label={t("filters.color")} value={filters.color ?? "all"} onChange={(value) => updateFilter("color", value)}>
            <option value="all">All</option>
            {colors.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect label={t("filters.size")} value={filters.size ?? "all"} onChange={(value) => updateFilter("size", value)}>
            <option value="all">All</option>
            {sizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect label={t("filters.sort")} value={filters.sort ?? "featured"} onChange={(value) => updateFilter("sort", value)}>
            <option value="featured">{t("filters.sortOptions.featured")}</option>
            <option value="priceAsc">{t("filters.sortOptions.priceAsc")}</option>
            <option value="priceDesc">{t("filters.sortOptions.priceDesc")}</option>
            <option value="newest">{t("filters.sortOptions.newest")}</option>
          </FilterSelect>

          <Button variant="ghost" onClick={clearFilters}>
            {t("filters.clear")}
          </Button>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <EmptyState message={emptyMessage} />
      ) : (
        <>
          <p className="text-sm text-muted">{filteredProducts.length} resultados</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {visible < filteredProducts.length && (
            <div className="flex justify-center">
              <Button onClick={() => setVisible((count) => count + 6)}>{t("catalog.loadMore")}</Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

type FilterSelectProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
};

function FilterSelect({ label, value, onChange, children }: FilterSelectProps) {
  return (
    <label className="flex flex-col text-xs font-semibold uppercase tracking-widest text-muted">
      {label}
      <select
        className="min-w-[160px] rounded-2xl border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {children}
      </select>
    </label>
  );
}

type EmptyStateProps = {
  message: string;
};

function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="rounded-3xl border border-dashed border-border/70 bg-card p-8 text-center shadow-sm">
      <p className="text-base font-semibold">{message}</p>
    </div>
  );
}
