import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetail } from "@/components/product/product-detail";
import { getAllProducts, getProductBySlug, getRelatedProducts } from "@/lib/shop";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  const products = getAllProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return {};
  }

  return {
    title: `${product.copy.name.en} · Meridian Atelier`,
    description: product.copy.short.en,
  };
}

export default function ProductPage({ params }: PageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    notFound();
  }
  const related = getRelatedProducts(product);

  return <ProductDetail product={product} related={related} />;
}

