"use client";

import Link from "next/link";

import { useI18n } from "@/components/i18n/intl-provider";
import { Hero360 } from "@/components/home/hero-360";
import { ProductCard } from "@/components/catalog/product-card";
import { Badge } from "@/components/ui/badge";
import type { Category, Product } from "@/lib/shop";

type HomeViewProps = {
  featured: Product[];
  arrivals: Product[];
  categories: Category[];
};

export function HomeView({ featured, arrivals, categories }: HomeViewProps) {
  const { t, locale } = useI18n();

  return (
    <div className="flex flex-col gap-16">
      <Hero360 />

      <section className="space-y-8 px-4" aria-labelledby="featured-heading">
        <div className="flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-muted">{t("sections.featured")}</p>
            <h2 id="featured-heading" className="text-2xl font-semibold tracking-tight">
              Linen, sneakers & sculpted leather
            </h2>
          </div>
          <Link href="/catalogo" className="text-sm font-semibold text-brand">
            → {t("nav.catalog")}
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="space-y-6 px-4" aria-labelledby="arrival-heading">
        <div className="flex flex-col gap-2">
          <p className="text-sm uppercase tracking-[0.3em] text-muted">{t("sections.arrivals")}</p>
          <h2 id="arrival-heading" className="text-2xl font-semibold">
            {t("sections.searchTitle")}
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {arrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="space-y-6 px-4" aria-labelledby="categories-heading">
        <div className="flex items-center justify-between">
          <h2 id="categories-heading" className="text-2xl font-semibold">
            {t("sections.categories")}
          </h2>
          <Link href="/categorias" className="text-sm font-semibold text-brand">
            → {t("nav.categories")}
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {categories.map((category) => (
            <article
              key={category.slug}
              className="rounded-3xl border border-border/70 bg-card px-6 py-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center gap-3 text-sm text-muted">
                <span className="text-2xl">{category.icon}</span>
                <span className="font-semibold">{category.copy.name[locale]}</span>
              </div>
              <p className="mt-3 text-sm text-muted">{category.copy.description[locale]}</p>
              <Link href={`/categorias/${category.slug}`} className="mt-4 inline-flex text-sm font-semibold text-brand">
                → {t("nav.catalog")}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6 px-4" aria-labelledby="assets-heading">
        <div className="flex items-center gap-3">
          <Badge tone="accent">{t("sections.assetGuide")}</Badge>
          <h2 id="assets-heading" className="text-xl font-semibold">
            360° container guardrails
          </h2>
        </div>
        <ol className="space-y-3 text-sm text-muted">
          <li>1. Drop GLB, sprite sheet o video en /public/assets/productos/zapatos/360.</li>
          <li>2. Mantén proporciones 4:3 (desktop/tablet) y 1:1 (móvil). Altura máxima: 720px.</li>
          <li>3. Exponer una función `initHero360(canvas)` y llamar desde `Hero360Slot` (placeholder documentado).</li>
          <li>4. No modificar padding ni tipografía: el contenedor crece solo dentro de su wrapper.</li>
          <li>5. Documenta el asset en la guía de contenido antes de desplegar.</li>
        </ol>
      </section>
    </div>
  );
}

