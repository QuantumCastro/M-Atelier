"use client";

import { useRouter } from "next/navigation";
import { FormEvent } from "react";

import { useI18n } from "@/components/i18n/intl-provider";
import { Input } from "@/components/ui/input";
import { TextArea } from "@/components/ui/textarea";
import { useCartStore, getCartTotals } from "@/lib/cart/store";

export function CheckoutForm() {
  const router = useRouter();
  const { t } = useI18n();
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);
  const totals = getCartTotals(items);

  if (items.length === 0) {
    return (
      <section className="px-4 py-16 text-center text-muted">
        <p>{t("cart.emptyTitle")}</p>
      </section>
    );
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) {
      return;
    }

    const orderCode = `DEMO-${Date.now().toString().slice(-4)}`;
    clear();
    router.push(`/confirmacion?order=${orderCode}`);
  };

  return (
    <section className="grid gap-8 px-4 py-8 lg:grid-cols-[2fr_1fr]">
      <form
        className="space-y-4 rounded-3xl border border-border/60 bg-card p-6 shadow-sm"
        onSubmit={handleSubmit}
      >
        <h1 className="text-2xl font-semibold">{t("checkout.title")}</h1>
        <p className="text-sm text-muted">
          Datos ficticios: no se almacena información sensible y el flujo se ejecuta en el cliente.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label={t("form.fullName")} name="fullName" type="text" required />
          <Field label={t("form.email")} name="email" type="email" required />
        </div>
        <Field label={t("form.address")} name="address" type="text" required />
        <div className="grid gap-4 md:grid-cols-2">
          <Field label={t("form.city")} name="city" type="text" required />
          <Field label={t("form.postal")} name="postal" type="text" required />
        </div>
        <Field label={t("form.phone")} name="phone" type="tel" required pattern="^[0-9+ -]{7,}$" />
        <label className="text-sm font-semibold text-muted">
          {t("form.notes")}
          <TextArea name="notes" className="mt-1 min-h-[90px]" />
        </label>
        <button
          type="submit"
          className="w-full rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          {t("checkout.confirm")}
        </button>
      </form>

      <aside className="rounded-3xl border border-border/60 bg-card p-6 shadow-sm">
        <h2 className="text-xl font-semibold">{t("checkout.resume")}</h2>
        <ul className="mt-4 space-y-2 text-sm text-muted">
          {items.map((item) => (
            <li key={item.id} className="flex justify-between">
              <span>
                {item.name.en} · {item.size}
              </span>
              <span>
                {item.quantity} × ${item.priceUSD}
              </span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-2 text-sm">
          <Row label={t("cart.subtotal")} value={totals.human.subtotal.usd} secondary={totals.human.subtotal.crc} />
          <Row label={t("cart.shipping")} value={totals.human.shipping.usd} secondary={totals.human.shipping.crc} />
          <Row label={t("cart.taxes")} value={totals.human.taxes.usd} secondary={totals.human.taxes.crc} />
          <div className="border-t border-border/60 pt-3">
            <Row label={t("cart.total")} value={totals.human.total.usd} secondary={totals.human.total.crc} />
          </div>
        </dl>
      </aside>
    </section>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  pattern?: string;
};

function Field({ label, name, type, required, pattern }: FieldProps) {
  return (
    <label className="text-sm font-semibold text-muted">
      {label}
      <Input
        className="mt-1"
        name={name}
        type={type}
        required={required}
        pattern={pattern}
        aria-required={required}
      />
    </label>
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

