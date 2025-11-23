import { applyCatalogFilters, getSearchResults } from "@/lib/shop/filters";
import { products } from "@/lib/shop/data";
import { getEffectivePriceUSD } from "@/lib/shop/utils";

describe("catalog filters", () => {
  it("filters by color + size + price range", () => {
    const filtered = applyCatalogFilters(products, {
      color: "Grafito",
      size: "M",
      priceRange: [100, 200],
    });

    expect(filtered.every((product) => product.availableColors.includes("Grafito"))).toBe(true);
    expect(filtered.every((product) => product.availableSizes.includes("M"))).toBe(true);
    expect(filtered.length).toBeGreaterThan(0);
  });

  it("sorts by price ascending", () => {
    const filtered = applyCatalogFilters(products, { sort: "priceAsc" });
    const prices = filtered.map((product) => getEffectivePriceUSD(product));
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });
});

describe("search results", () => {
  it("returns ranked matches", () => {
    const results = getSearchResults(products, "lino");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].score).toBeGreaterThanOrEqual(results[results.length - 1].score);
  });
});
