import type { Metadata } from "next";
import { Suspense } from "react";

import { ConfirmationPanel } from "@/components/checkout/confirmation-panel";

export const metadata: Metadata = {
  title: "Confirmación · Meridian Atelier",
};

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<section className="px-4 py-12 text-center text-muted">Preparando confirmación…</section>}>
      <ConfirmationPanel />
    </Suspense>
  );
}
