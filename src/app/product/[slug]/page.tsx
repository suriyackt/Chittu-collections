import { notFound } from "next/navigation";
import { fetchProductBySlug, fetchProductsFromSanity, isSanityConfigured } from "@/sanity/serverClient";
import { MOCK_PRODUCTS } from "@/data/mockData";
import ProductDetailsClient from "./ProductDetailsClient";

export async function generateStaticParams() {
  try {
    const products = isSanityConfigured
      ? await fetchProductsFromSanity()
      : MOCK_PRODUCTS;
    return products.map((p) => ({ slug: p.slug }));
  } catch {
    return MOCK_PRODUCTS.map((p) => ({ slug: p.slug }));
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.title} | Chittu Collections`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) notFound();
  return <ProductDetailsClient product={product} />;
}
