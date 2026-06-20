import { createClient } from "@sanity/client";
import {
  BlogPost,
  HomePageContent,
  Product,
  PromoCode,
  Review,
  SiteSettings,
  MOCK_PRODUCTS,
} from "@/data/mockData";
import { sanityConfig } from "./config";
import {
  BLOGS_QUERY,
  HOME_PAGE_QUERY,
  PRODUCTS_QUERY,
  PRODUCT_BY_SLUG_QUERY,
  PROMO_CODES_QUERY,
  REVIEWS_QUERY,
  SITE_SETTINGS_QUERY,
} from "./lib/queries";

export const sanityClient = createClient({
  projectId: sanityConfig.projectId,
  dataset: sanityConfig.dataset,
  apiVersion: sanityConfig.apiVersion,
  useCdn: true,
  stega: false,
});

const fetchOptions = { next: { revalidate: 60 } } as const;

export const isSanityConfigured = sanityConfig.projectId !== "dummy-project-id";

export async function fetchProductsFromSanity(): Promise<Product[]> {
  return sanityClient.fetch<Product[]>(PRODUCTS_QUERY, {}, fetchOptions);
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const mockFallback = MOCK_PRODUCTS.find((p) => p.slug === slug) ?? null;
  if (!isSanityConfigured) return mockFallback;
  try {
    const result = await sanityClient.fetch<Product | null>(PRODUCT_BY_SLUG_QUERY, { slug }, fetchOptions);
    return result ?? mockFallback;
  } catch {
    return mockFallback;
  }
}

export async function fetchBlogsFromSanity(): Promise<BlogPost[]> {
  return sanityClient.fetch<BlogPost[]>(BLOGS_QUERY, {}, fetchOptions);
}

export async function fetchPromoCodesFromSanity(): Promise<PromoCode[]> {
  return sanityClient.fetch<PromoCode[]>(PROMO_CODES_QUERY, {}, fetchOptions);
}

export async function fetchSiteSettingsFromSanity(): Promise<SiteSettings | null> {
  return sanityClient.fetch<SiteSettings | null>(SITE_SETTINGS_QUERY, {}, fetchOptions);
}

export async function fetchHomePageFromSanity(): Promise<HomePageContent | null> {
  return sanityClient.fetch<HomePageContent | null>(HOME_PAGE_QUERY, {}, fetchOptions);
}

export async function fetchReviewsFromSanity(): Promise<Review[]> {
  return sanityClient.fetch<Review[]>(REVIEWS_QUERY, {}, fetchOptions);
}
