import { HomeView } from "@/components/home/home-view";
import { getAllCategories, getFeaturedProducts, getNewestProducts } from "@/lib/shop";

export default function HomePage() {
  const featured = getFeaturedProducts(3);
  const arrivals = getNewestProducts(3);
  const categories = getAllCategories();

  return <HomeView featured={featured} arrivals={arrivals} categories={categories} />;
}

