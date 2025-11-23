"use client";

import Link from "next/link";

import { useI18n } from "@/components/i18n/intl-provider";

export function SiteFooter() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-background px-4 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>{t("footer.copy", { year })}</p>
        <div className="flex items-center gap-4">
          <Link href="/#privacidad" className="hover:text-brand">
            {t("footer.privacy")}
          </Link>
          <Link href="/#terminos" className="hover:text-brand">
            {t("footer.terms")}
          </Link>
          <a href="mailto:hola@meridianatelier.demo" className="hover:text-brand">
            {t("footer.contact")}
          </a>
        </div>
      </div>
    </footer>
  );
}
