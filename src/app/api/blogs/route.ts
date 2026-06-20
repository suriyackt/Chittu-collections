export const revalidate = 60;

import { MOCK_BLOGS } from '@/data/mockData';
import { fetchBlogsFromSanity, isSanityConfigured } from '@/sanity/serverClient';

export async function GET() {
  if (!isSanityConfigured) {
    return Response.json(MOCK_BLOGS);
  }

  try {
    const blogs = await fetchBlogsFromSanity();
    return Response.json(blogs?.length ? blogs : MOCK_BLOGS);
  } catch (error) {
    console.warn('[Sanity API] Fetch blogs error, falling back to mock data:', error);
    return Response.json(MOCK_BLOGS);
  }
}
