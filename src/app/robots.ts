import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://chittucollections.com';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/studio', '/dashboard', '/studio/*'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
