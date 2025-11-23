"use client";

import Link from "next/link";

import { useI18n } from "@/components/i18n/intl-provider";
import { Hero360Video } from "@/components/home/hero-360-video";

export function Hero360() {
  const { t, messages } = useI18n();
  const heroBody = t("hero.body");

  return (
    <section className="relative flex min-h-[50vh] flex-col items-center justify-start gap-3 px-4 pb-3 pt-0 text-center">
      <div className="space-y-0">
        <p className="text-sm uppercase tracking-[0.3em] text-muted">{t("hero.eyebrow")}</p>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">{t("hero.title")}</h1>
        {heroBody && <p className="mx-auto max-w-2xl text-base text-muted">{heroBody}</p>}
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3">
        <div className="relative flex w-full items-center justify-center">
          <div className="w-full max-w-[320px] rounded-[32px] border-2 border-dashed border-brand/40 bg-card/80 shadow-xl sm:max-w-[480px] md:max-w-[560px] lg:max-w-[720px]">
            <div className="aspect-square sm:aspect-[4/3]">
              <Hero360Video />
            </div>
          </div>
          <div className="pointer-events-none absolute -right-2 top-2 hidden rotate-6 rounded-full border border-dashed border-brand/40 bg-background/90 px-3 py-2 text-xs font-semibold text-brand/90 shadow md:block">
            {"360\u00B0 ready"}
          </div>
        </div>

        <div className="flex flex-col gap-3 text-sm text-muted sm:flex-row">
          <Link
            href="/catalogo"
            className="rounded-full bg-brand px-6 py-3 text-center text-sm font-semibold text-white shadow transition hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            {t("hero.primaryCta")}
          </Link>
          <Link
            href="/categorias"
            className="rounded-full border border-border px-6 py-3 text-center text-sm font-semibold text-foreground shadow hover:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
          >
            {t("hero.secondaryCta")}
          </Link>
        </div>

        <p className="text-xs uppercase tracking-[0.3em] text-muted">{messages.brand.baseline}</p>
      </div>
    </section>
  );
}





