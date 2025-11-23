export type Locale = "en" | "es";

export type ProductCategory = "ropa" | "zapatos";

export type LocalizedText = {
  en: string;
  es: string;
};

export type ProductCopy = {
  name: LocalizedText;
  short: LocalizedText;
  description: LocalizedText;
  care: LocalizedText;
};

export type ProductMedia = {
  cover?: string;
  gallery: string[];
  palette: string;
};

export type Product = {
  id: string;
  slug: string;
  sku: string;
  category: ProductCategory;
  family: "Basicos" | "Atelier" | "Movimiento" | "Heirloom";
  style: string;
  priceUSD: number;
  compareAtUSD?: number;
  discountPercentage?: number;
  stock: number;
  badges: {
    isNew?: boolean;
    isFeatured?: boolean;
    isLimited?: boolean;
  };
  rating: number;
  reviews: number;
  availableColors: string[];
  availableSizes: string[];
  tags: string[];
  copy: ProductCopy;
  media: ProductMedia;
};

export type Category = {
  slug: string;
  type: ProductCategory;
  icon: string;
  copy: {
    name: LocalizedText;
    description: LocalizedText;
    hero: LocalizedText;
  };
  featuredProductIds: string[];
};

export type CatalogFilters = {
  category?: ProductCategory;
  family?: Product["family"];
  color?: string;
  size?: string;
  sort?: "featured" | "priceAsc" | "priceDesc" | "newest";
  query?: string;
};

export type SearchResult = {
  product: Product;
  score: number;
};

