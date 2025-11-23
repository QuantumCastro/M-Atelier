"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { useI18n } from "@/components/i18n/intl-provider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getCurrencySummary, applyDiscount } from "@/lib/currency";
import { useCartStore } from "@/lib/cart/store";
import type { Product } from "@/lib/shop";
import { cn } from "@/lib/utils/cn";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { t, locale } = useI18n();
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);
  const finalPrice = applyDiscount(product.priceUSD, product.discountPercentage);
  const summary = getCurrencySummary(finalPrice);
  const compareSummary = product.compareAtUSD ? getCurrencySummary(product.compareAtUSD) : null;
  const displayName = product.copy.name[locale];

  const handleAdd = () => {
    addItem(product, {
      color: product.availableColors[0],
      size: product.availableSizes[0],
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className="flex h-full flex-col rounded-3xl border border-border/70 bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative w-full overflow-hidden rounded-t-3xl bg-gradient-to-br from-white/10 to-surface p-4">
        {product.media.cover ? (
          <Image
            src={product.media.cover}
            alt={displayName}
            width={420}
            height={420}
            className="h-56 w-full rounded-2xl object-cover"
          />
        ) : (
          <div
            className={cn(
              "flex h-56 w-full items-center justify-center rounded-2xl text-sm text-muted",
              "bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))]",
            )}
            style={{ backgroundColor: product.media.palette }}
          >
            {t("hero.placeholderLabel")}
          </div>
        )}
        <div className="absolute left-4 top-4 flex gap-2 text-[11px] font-semibold">
          {product.badges.isNew && <Badge tone="accent">NEW</Badge>}
          {product.badges.isLimited && <Badge tone="warning">Limited</Badge>}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-5 py-4">
        <div>
          <Link href={`/productos/${product.slug}`} className="text-base font-semibold leading-tight">
            {displayName}
          </Link>
          <p className="text-sm text-muted">{product.copy.short[locale]}</p>
        </div>

        <div className="flex items-baseline gap-2">
          <p className="text-lg font-semibold">{summary.usd}</p>
          <p className="text-xs text-muted">{summary.crc}</p>
          {compareSummary && <span className="text-xs text-muted line-through">{compareSummary.usd}</span>}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2 text-xs text-muted">
          <span>{product.availableColors[0]}</span>
          <span>•</span>
          <span>{product.availableSizes.slice(0, 2).join("/")}</span>
        </div>

        <Button onClick={handleAdd} className="w-full">
          {added ? t("product.added") : t("product.add")}
        </Button>
      </div>
    </article>
  );
}
