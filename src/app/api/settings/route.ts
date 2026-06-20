export const revalidate = 60;

import { MOCK_HOME_PAGE, MOCK_SITE_SETTINGS } from '@/data/mockData';
import {
  fetchHomePageFromSanity,
  fetchSiteSettingsFromSanity,
  isSanityConfigured,
} from '@/sanity/serverClient';

export async function GET() {
  if (!isSanityConfigured) {
    return Response.json({ siteSettings: MOCK_SITE_SETTINGS, homePage: MOCK_HOME_PAGE });
  }

  try {
    const [siteSettings, homePage] = await Promise.all([
      fetchSiteSettingsFromSanity(),
      fetchHomePageFromSanity(),
    ]);

    return Response.json({
      siteSettings: siteSettings ?? MOCK_SITE_SETTINGS,
      homePage: homePage ?? MOCK_HOME_PAGE,
    });
  } catch (error) {
    console.warn('[Sanity API] Fetch settings error, falling back to mock data:', error);
    return Response.json({ siteSettings: MOCK_SITE_SETTINGS, homePage: MOCK_HOME_PAGE });
  }
}
