export const revalidate = 60;

import { MOCK_PROMO_CODES } from '@/data/mockData';
import { fetchPromoCodesFromSanity, isSanityConfigured } from '@/sanity/serverClient';

export async function GET() {
  if (!isSanityConfigured) {
    return Response.json(MOCK_PROMO_CODES);
  }

  try {
    const promoCodes = await fetchPromoCodesFromSanity();
    return Response.json(promoCodes?.length ? promoCodes : MOCK_PROMO_CODES);
  } catch (error) {
    console.warn('[Sanity API] Fetch promos error, falling back to mock data:', error);
    return Response.json(MOCK_PROMO_CODES);
  }
}
