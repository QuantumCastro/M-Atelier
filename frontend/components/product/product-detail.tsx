"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { useI18n } from "@/components/i18n/intl-provider";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { useCartStore } from "@/lib/cart/store";
import type { Product } from "@/lib/shop";
import { getCurrencySummary, applyDiscount } from "@/lib/currency";
import { ProductCard } from "@/components/catalog/product-card";

type ProductDetailProps = {
  product: Product;
  related: Product[];
};

export function ProductDetail({ product, related }: ProductDetailProps) {
  const { t, locale } = useI18n();
  const addItem = useCartStore((state) => state.addItem);
  const [color, setColor] = useState(product.availableColors[0]);
  const [size, setSize] = useState(product.availableSizes[0]);

  const summary = getCurrencySummary(applyDiscount(product.priceUSD, product.discountPercentage));
  const compareSummary = product.compareAtUSD ? getCurrencySummary(product.compareAtUSD) : null;

  const onAdd = () => {
    addItem(product, { color, size });
  };

  return (
    <div className="flex flex-col gap-12 px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="overflow-hidden rounded-3xl border border-border/60 bg-card">
            {product.media.cover ? (
              <Image
                src={product.media.cover}
                alt={product.copy.name[locale]}
                width={800}
                height={800}
                className="h-[420px] w-full object-cover"
              />
            ) : (
              <div className="flex h-[420px] items-center justify-center bg-muted/10 text-muted">
                {product.copy.name[locale]}
              </div>
            )}
          </div>
          <div className="flex gap-3">
            {product.media.gallery.map((asset) => (
              <Image
                key={asset}
                src={asset}
                alt={product.copy.name[locale]}
                width={120}
                height={120}
                className="h-20 w-20 rounded-2xl object-cover"
              />
            ))}
          </div>
        </div>

        <div className="space-y-6 rounded-3xl border border-border/60 bg-card p-6 shadow-sm">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted">{product.category}</p>
            <h1 className="text-3xl font-semibold">{product.copy.name[locale]}</h1>
            <p className="text-sm text-muted">{product.copy.short[locale]}</p>
          </div>

          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-semibold">{summary.usd}</span>
            <span className="text-sm text-muted">{summary.crc}</span>
            {compareSummary && <span className="text-sm text-muted line-through">{compareSummary.usd}</span>}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-xs font-semibold uppercase tracking-widest text-muted">
              {t("product.color")}
              <Select value={color} onChange={(event) => setColor(event.target.value)}>
                {product.availableColors.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </Select>
            </label>

            <label className="text-xs font-semibold uppercase tracking-widest text-muted">
              {t("product.size")}
              <Select value={size} onChange={(event) => setSize(event.target.value)}>
                {product.availableSizes.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </Select>
            </label>
          </div>

          <Button onClick={onAdd} className="w-full">
            {t("product.add")}
          </Button>

          <dl className="grid gap-4">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-widest text-muted">{t("product.description")}</dt>
              <dd className="text-sm text-muted">{product.copy.description[locale]}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-widest text-muted">{t("product.care")}</dt>
              <dd className="text-sm text-muted">{product.copy.care[locale]}</dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">{t("product.related")}</h2>
          <Link href="/catalogo" className="text-sm font-semibold text-brand">
            {t("nav.catalog")}
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {related.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

