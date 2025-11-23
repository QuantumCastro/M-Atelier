"use client";

import { useI18n } from "@/components/i18n/intl-provider";
import type { Category } from "@/lib/shop";

type CategoryHeroProps = {
  category: Category;
};

export function CategoryHero({ category }: CategoryHeroProps) {
  const { locale } = useI18n();
  return (
    <section className="space-y-3 px-4 py-8">
      <p className="text-sm uppercase tracking-[0.3em] text-muted">
        {category.icon} {category.copy.name[locale]}
      </p>
      <h1 className="text-4xl font-semibold tracking-tight">{category.copy.hero[locale]}</h1>
      <p className="max-w-2xl text-sm text-muted">{category.copy.description[locale]}</p>
    </section>
  );
}

