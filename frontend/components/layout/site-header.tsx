"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

import { useI18n, useLocales } from "@/components/i18n/intl-provider";
import { useTheme } from "@/components/theme/theme-provider";
import { useCartStore } from "@/lib/cart/store";
import { cn } from "@/lib/utils/cn";

type NavItem = {
  href: Route;
  key: string;
  labelKey: string;
};

const navItems: NavItem[] = [
  { href: "/", key: "home", labelKey: "nav.home" },
  { href: "/catalogo", key: "catalog", labelKey: "nav.catalog" },
  { href: "/categorias", key: "categories", labelKey: "nav.categories" },
  { href: "/carrito", key: "cart", labelKey: "nav.cart" },
];

const quickCategoryKeys = ["footwear", "tops", "bottoms", "accessories"] as const;
type QuickCategoryKey = (typeof quickCategoryKeys)[number];

const quickCategoryLinks = {
  footwear: "/categorias",
  tops: "/catalogo",
  bottoms: "/catalogo",
  accessories: "/catalogo",
} satisfies Record<QuickCategoryKey, Route>;

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { t, locale, setLocale, messages } = useI18n();
  const locales = useLocales();
  const { mode, setMode } = useTheme();
  const [query, setQuery] = useState("");
  const [showCategories, setShowCategories] = useState(false);
  const itemCount = useCartStore((state) => state.items.reduce((total, item) => total + item.quantity, 0));

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.trim()) {
      return;
    }
    router.push(`/buscar?q=${encodeURIComponent(query.trim())}`);
    setQuery("");
  };

  useEffect(() => {
    setShowCategories(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-2 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              {messages.brand.name}
            </Link>
            <nav className="hidden items-center gap-4 md:flex">
              {navItems.map((item) => (
                <div key={item.key}>
                  {item.key === "categories" ? (
                    <button
                      type="button"
                      className={cn(
                        "text-sm font-medium transition hover:text-brand",
                        showCategories ? "text-brand" : "text-muted",
                      )}
                      aria-expanded={showCategories}
                      onClick={() => setShowCategories((prev) => !prev)}
                    >
                      {t(item.labelKey)}
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        "text-sm font-medium transition hover:text-brand",
                        pathname === item.href ? "text-brand" : "text-muted",
                      )}
                    >
                      {t(item.labelKey)}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </div>

          <div className="flex flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-end">
            <form onSubmit={onSubmit} className="flex flex-1 items-center gap-2">
              <input
                aria-label={t("search.placeholder")}
                className="w-full rounded-full border border-border bg-surface px-4 py-2 text-sm text-foreground shadow-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                placeholder={t("search.placeholder")}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </form>
            <div className="flex items-center gap-2">
              <select
                aria-label={t("locale.label")}
                className="rounded-full border border-border bg-surface px-3 py-2 text-xs uppercase text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                value={locale}
                onChange={(event) => setLocale(event.target.value as typeof locale)}
              >
                {locales.map((option) => (
                  <option key={option} value={option}>
                    {t(`locale.${option}`)}
                  </option>
                ))}
              </select>

              <select
                aria-label={t("theme.label")}
                className="rounded-full border border-border bg-surface px-3 py-2 text-xs text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                value={mode}
                onChange={(event) => setMode(event.target.value as typeof mode)}
              >
                <option value="light">{t("theme.light")}</option>
                <option value="dark">{t("theme.dark")}</option>
                <option value="system">{t("theme.system")}</option>
              </select>

              <Link
                href="/carrito"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-sm font-semibold transition hover:border-brand"
                aria-label={t("nav.cart")}
              >
                🛒
                {itemCount > 0 && (
                  <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand text-[10px] font-bold text-white">
                    {itemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>

        <nav className="flex items-center gap-3 border-t border-border/60 px-4 py-2 text-xs text-muted md:hidden">
          {navItems.map((item) =>
            item.key === "categories" ? (
              <button
                key={item.key}
                type="button"
                className={cn("font-medium", showCategories ? "text-brand" : "text-muted")}
                aria-expanded={showCategories}
                onClick={() => setShowCategories((prev) => !prev)}
              >
                {t(item.labelKey)}
              </button>
            ) : (
              <Link key={item.key} href={item.href} className="font-medium">
                {t(item.labelKey)}
              </Link>
            ),
          )}
        </nav>
      </header>

      {showCategories && (
        <>
          <button
            type="button"
            aria-label={t("header.quickCategories.close")}
            className="fixed inset-x-0 top-[61px] bottom-0 z-40 bg-background/40 backdrop-blur-sm"
            onClick={() => setShowCategories(false)}
          />
          <div className="pointer-events-none fixed inset-x-0 top-[63px] bottom-0 z-50 flex items-start justify-center pt-6">
            <div className="pointer-events-auto w-full max-w-5xl rounded-3xl border border-border/50 bg-transparent px-4 py-6 shadow-2xl backdrop-blur transition-all duration-300 ease-out motion-safe:animate-[fadeSlide_0.3s_ease-out]">
              <div className="grid gap-3 sm:grid-cols-2 motion-safe:animate-[fadeSlide_0.4s_ease-out]">
                {quickCategoryKeys.map((key) => (
                  <Link
                    key={key}
                    href={quickCategoryLinks[key]}
                    className="rounded-2xl border border-border/60 bg-background text-foreground p-4 text-left text-sm shadow-lg transition hover:-translate-y-1 hover:border-brand/60 motion-safe:animate-[floatCard_0.4s_ease-out]"
                    onClick={() => setShowCategories(false)}
                  >
                    <p className="text-base font-semibold">{t(`header.quickCategories.${key}.title`)}</p>
                    <p className="text-xs text-muted">{t(`header.quickCategories.${key}.description`)}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}







