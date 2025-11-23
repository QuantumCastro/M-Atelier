"use client";

import type { ReactNode } from "react";

import { IntlProvider } from "@/components/i18n/intl-provider";
import { ThemeProvider } from "@/components/theme/theme-provider";

type ProvidersProps = {
  children: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return (
    <IntlProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </IntlProvider>
  );
}
