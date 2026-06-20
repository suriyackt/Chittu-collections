export const revalidate = 60;

import { MOCK_PRODUCTS } from '@/data/mockData';
import { fetchProductsFromSanity, isSanityConfigured } from '@/sanity/serverClient';

export async function GET() {
  if (!isSanityConfigured) {
    return Response.json(MOCK_PRODUCTS);
  }

  try {
    const products = await fetchProductsFromSanity();
    return Response.json(products?.length ? products : MOCK_PRODUCTS);
  } catch (error) {
    console.warn('[Sanity API] Fetch products error, falling back to mock data:', error);
    return Response.json(MOCK_PRODUCTS);
  }
}
