export const revalidate = 60;

import { MOCK_REVIEWS } from '@/data/mockData';
import { fetchReviewsFromSanity, isSanityConfigured } from '@/sanity/serverClient';

export async function GET() {
  if (!isSanityConfigured) {
    return Response.json(MOCK_REVIEWS);
  }

  try {
    const reviews = await fetchReviewsFromSanity();
    return Response.json(reviews?.length ? reviews : MOCK_REVIEWS);
  } catch (error) {
    console.warn('[Sanity API] Fetch reviews error, falling back to mock data:', error);
    return Response.json(MOCK_REVIEWS);
  }
}
