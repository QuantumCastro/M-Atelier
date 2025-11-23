"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { useI18n } from "@/components/i18n/intl-provider";

export function ConfirmationPanel() {
  const { t } = useI18n();
  const searchParams = useSearchParams();
  const sanitizedCode = searchParams.get("order") ?? "DEMO-0000";
  return (
    <section className="flex flex-col items-center gap-4 px-4 py-16 text-center">
      <div className="text-5xl">✔</div>
      <h1 className="text-3xl font-semibold">{t("checkout.confirmationTitle")}</h1>
      <p className="text-sm text-muted">{t("confirmations.code", { code: sanitizedCode })}</p>
      <p className="text-sm text-muted">{t("checkout.thanks")}</p>
      <Link
        href="/catalogo"
        className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground hover:border-brand"
      >
        {t("checkout.continue")}
      </Link>
    </section>
  );
}
