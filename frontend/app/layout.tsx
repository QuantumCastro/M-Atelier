import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { Providers } from "./providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const font = Inter({ subsets: ["latin"], variable: "--font-inter" });

const themeInitializer = `
(function() {
  try {
    var stored = window.localStorage.getItem('demo-theme') || 'system';
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var resolved = stored === 'system' ? (prefersDark ? 'dark' : 'light') : stored;
    var root = document.documentElement;
    root.classList.remove('light', 'dark');
    if (resolved === 'dark') {
      root.classList.add('dark');
    }
    root.dataset.themeMode = stored;
    root.style.colorScheme = resolved;
  } catch (error) {
    // ignore
  }
})();
`;

export const metadata: Metadata = {
  title: {
    default: "Meridian Atelier",
    template: "%s · Meridian Atelier",
  },
  description: "Demo e-commerce estático (Next.js + Tailwind) listo para exportar a /out.",
  metadataBase: new URL("https://demo-meridian.example.com"),
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitializer }} />
      </head>
      <body className={`${font.variable} bg-background text-foreground antialiased`}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="mx-auto w-full max-w-6xl flex-1 py-6">{children}</main>
            <SiteFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
