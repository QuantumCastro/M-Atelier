"use client";

import Link from "next/link";

import { useI18n } from "@/components/i18n/intl-provider";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <section className="flex flex-col items-center gap-4 px-4 py-24 text-center">
      <div className="text-6xl">404</div>
      <h1 className="text-2xl font-semibold">{t("search.empty")}</h1>
      <Link href="/" className="text-brand">
        ← {t("nav.home")}
      </Link>
    </section>
  );
}

