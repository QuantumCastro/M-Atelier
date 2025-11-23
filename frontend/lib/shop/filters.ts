import type { CatalogFilters, Product, SearchResult } from "./types";
import { getEffectivePriceUSD } from "./utils";

const NORMALIZE_REGEX = /[^a-z0-9áéíóúñ ]/gi;

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(NORMALIZE_REGEX, "")
    .trim();
}

export function applyCatalogFilters(products: Product[], filters: CatalogFilters = {}) {
  const filtered = products.filter((product) => {
    if (filters.category && product.category !== filters.category) {
      return false;
    }

    if (filters.family && product.family !== filters.family) {
      return false;
    }

    if (filters.color && !product.availableColors.some((color) => normalize(color) === normalize(filters.color!))) {
      return false;
    }

    if (filters.size && !product.availableSizes.includes(filters.size)) {
      return false;
    }


    if (filters.query) {
      const haystack = [
        product.copy.name.en,
        product.copy.name.es,
        product.copy.short.en,
        product.copy.short.es,
        product.tags.join(" "),
      ].join(" ");

      const normalizedHaystack = normalize(haystack);
      if (!normalize(filters.query).split(" ").every((token) => normalizedHaystack.includes(token))) {
        return false;
      }
    }

    return true;
  });

  return sortProducts(filtered, filters.sort);
}

function sortProducts(products: Product[], sort: CatalogFilters["sort"]) {
  if (!sort || sort === "featured") {
    return [...products].sort((a, b) => {
      const featuredA = a.badges.isFeatured ? 1 : 0;
      const featuredB = b.badges.isFeatured ? 1 : 0;
      if (featuredA !== featuredB) {
        return featuredB - featuredA;
      }
      return b.rating - a.rating;
    });
  }

  if (sort === "newest") {
    return [...products].sort((a, b) => {
      const newA = a.badges.isNew ? 1 : 0;
      const newB = b.badges.isNew ? 1 : 0;
      if (newA !== newB) {
        return newB - newA;
      }
      return b.reviews - a.reviews;
    });
  }

  if (sort === "priceAsc" || sort === "priceDesc") {
    return [...products].sort((a, b) => {
      const priceA = getEffectivePriceUSD(a);
      const priceB = getEffectivePriceUSD(b);
      return sort === "priceAsc" ? priceA - priceB : priceB - priceA;
    });
  }

  return products;
}

export function getSearchResults(products: Product[], query: string, filters?: CatalogFilters): SearchResult[] {
  const trimmedQuery = query.trim();
  if (!trimmedQuery) {
    return [];
  }

  const weighted = applyCatalogFilters(products, filters)
    .map<SearchResult>((product) => {
      const score =
        Number(product.badges.isFeatured) * 2 +
        (product.tags.some((tag) => normalize(tag).includes(normalize(trimmedQuery))) ? 1 : 0) +
        (normalize(product.copy.name.en).includes(normalize(trimmedQuery)) ? 3 : 0) +
        (normalize(product.copy.name.es).includes(normalize(trimmedQuery)) ? 3 : 0);

      return { product, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return weighted.slice(0, 12);
}

