"use client";

import Image from "next/image";
import Link from "next/link";

import { useI18n } from "@/components/i18n/intl-provider";
import { useCartStore, getCartTotals } from "@/lib/cart/store";

export function CartView() {
  const { t, locale } = useI18n();
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const totals = getCartTotals(items);

  if (items.length === 0) {
    return (
      <section className="flex flex-col items-center gap-4 px-4 py-16 text-center">
        <div className="text-5xl">🛒</div>
        <h1 className="text-2xl font-semibold">{t("cart.emptyTitle")}</h1>
        <p className="text-sm text-muted">{t("cart.emptyBody")}</p>
        <Link
          href="/catalogo"
          className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground hover:border-brand"
        >
          {t("cart.continue")}
        </Link>
      </section>
    );
  }

  return (
    <section className="grid gap-8 px-4 py-8 lg:grid-cols-[2fr_1fr]">
      <div className="space-y-4">
        {items.map((item) => (
          <article key={item.id} className="flex gap-4 rounded-3xl border border-border/60 bg-card p-4 shadow-sm">
            <div className="relative h-28 w-28 rounded-2xl bg-surface">
              {item.image ? (
                <Image src={item.image} alt={item.name[locale]} fill className="rounded-2xl object-cover" />
              ) : (
                <span className="flex h-full items-center justify-center text-xs text-muted">{item.category}</span>
              )}
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-base font-semibold">{item.name[locale]}</p>
                  <p className="text-sm text-muted">
                    {item.color} · {item.size}
                  </p>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-xs uppercase tracking-[0.3em] text-muted hover:text-brand"
                >
                  {t("cart.remove")}
                </button>
              </div>
              <div className="flex items-center gap-3">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border"
                >
                  −
                </button>
                <span className="w-10 text-center font-semibold">{item.quantity}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border"
                >
                  +
                </button>
              </div>
              <div className="text-sm font-semibold">
                {totals.human.subtotal.usd} · <span className="text-muted">{totals.human.subtotal.crc}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-sm">
        <h2 className="text-xl font-semibold">{t("cart.title")}</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <Row label={t("cart.subtotal")} value={totals.human.subtotal.usd} secondary={totals.human.subtotal.crc} />
          <Row label={t("cart.shipping")} value={totals.human.shipping.usd} secondary={totals.human.shipping.crc} />
          <Row label={t("cart.taxes")} value={totals.human.taxes.usd} secondary={totals.human.taxes.crc} />
          <div className="border-t border-border/60 pt-4">
            <Row label={t("cart.total")} value={totals.human.total.usd} secondary={totals.human.total.crc} />
          </div>
        </dl>
        <Link
          href="/checkout"
          className="mt-6 block rounded-full bg-brand px-6 py-3 text-center text-sm font-semibold text-white shadow transition hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          {t("cart.checkout")}
        </Link>
      </div>
    </section>
  );
}

type RowProps = {
  label: string;
  value: string;
  secondary: string;
};

function Row({ label, value, secondary }: RowProps) {
  return (
    <div className="flex items-baseline justify-between">
      <span className="text-muted">{label}</span>
      <div className="text-right font-semibold">
        {value}
        <span className="block text-xs font-normal text-muted">{secondary}</span>
      </div>
    </div>
  );
}
