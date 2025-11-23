import type { MetadataRoute } from "next";

import { getAllCategories, getAllProducts } from "@/lib/shop";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://demo-meridian.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const productUrls = getAllProducts().map((product) => ({
    url: `${baseUrl}/productos/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const categoryUrls = getAllCategories().map((category) => ({
    url: `${baseUrl}/categorias/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const staticUrls: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/catalogo`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/categorias`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/buscar`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${baseUrl}/carrito`, changeFrequency: "weekly", priority: 0.4 },
    { url: `${baseUrl}/checkout`, changeFrequency: "weekly", priority: 0.4 },
  ];

  return [...staticUrls, ...categoryUrls, ...productUrls];
}

