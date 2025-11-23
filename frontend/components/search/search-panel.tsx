"use client";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import type { Route } from "next";

import { useI18n } from "@/components/i18n/intl-provider";
import { Input } from "@/components/ui/input";
import type { Product } from "@/lib/shop";
import { getSearchResults } from "@/lib/shop/filters";
import { ProductCard } from "@/components/catalog/product-card";

type SearchPanelProps = {
  products: Product[];
};

export function SearchPanel({ products }: SearchPanelProps) {
  const { t } = useI18n();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  useEffect(() => {
    const current = searchParams.get("q") ?? "";
    setQuery(current);
  }, [searchParams]);

  const results = useMemo(() => getSearchResults(products, query), [products, query]);

  const handleChange = (value: string) => {
    setQuery(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("q", value);
    } else {
      params.delete("q");
    }
    const queryString = params.toString();
    router.replace((`/buscar${queryString ? `?${queryString}` : ""}`) as Route);
  };

  return (
    <section className="flex flex-col gap-6 px-4 py-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold">Search</h1>
        <p className="text-sm text-muted">{t("sections.searchTitle")}</p>
      </div>

      <Input placeholder={t("search.placeholder")} value={query} onChange={(event) => handleChange(event.target.value)} />

      {query && results.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border/70 bg-card p-8 text-center shadow-sm">
          <p className="font-semibold">{t("search.empty")}</p>
          <div className="mt-4 flex flex-col items-center gap-2 text-sm text-muted">
            <button
              onClick={() => setQuery("")}
              className="rounded-full border border-border px-4 py-2 font-semibold text-foreground hover:border-brand"
            >
              {t("search.clear")}
            </button>
            <Link href="/catalogo" className="text-brand">
              {t("search.backCatalog")}
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(query ? results.map((item) => item.product) : products).slice(0, 12).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
