import { applyDiscount } from "@/lib/currency";

import type { Category, Product } from "./types";
import { categories, products } from "./data";

export function getEffectivePriceUSD(product: Product) {
  return applyDiscount(product.priceUSD, product.discountPercentage);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getAllProducts() {
  return products;
}

export function getAllCategories() {
  return categories;
}

export function getFeaturedProducts(limit = 6) {
  return products.filter((product) => product.badges.isFeatured).slice(0, limit);
}

export function getNewestProducts(limit = 6) {
  return products.filter((product) => product.badges.isNew).slice(0, limit);
}

export function getProductsByCategory(slug: string) {
  return products.filter((product) => product.category === slug);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter(
      (candidate) =>
        candidate.category === product.category &&
        candidate.id !== product.id &&
        candidate.family === product.family,
    )
    .slice(0, limit);
}

export function getFamilies() {
  return Array.from(new Set(products.map((product) => product.family)));
}

