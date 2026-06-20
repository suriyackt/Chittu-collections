import {
  BlogPost,
  HomePageContent,
  Product,
  PromoCode,
  Review,
  SiteSettings,
  MOCK_BLOGS,
  MOCK_HOME_PAGE,
  MOCK_PRODUCTS,
  MOCK_PROMO_CODES,
  MOCK_REVIEWS,
  MOCK_SITE_SETTINGS,
} from '../data/mockData';

async function fetchFromApi<T>(path: string): Promise<T> {
  const response = await fetch(path, { next: { revalidate: 60 } });
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
  return response.json() as Promise<T>;
}

export async function getProducts(): Promise<Product[]> {
  try {
    const result = await fetchFromApi<Product[]>('/api/products');
    return result?.length ? result : MOCK_PRODUCTS;
  } catch {
    return MOCK_PRODUCTS;
  }
}

export async function getBlogs(): Promise<BlogPost[]> {
  try {
    const result = await fetchFromApi<BlogPost[]>('/api/blogs');
    return result?.length ? result : MOCK_BLOGS;
  } catch {
    return MOCK_BLOGS;
  }
}

export async function getPromoCodes(): Promise<PromoCode[]> {
  try {
    const result = await fetchFromApi<PromoCode[]>('/api/promos');
    return result?.length ? result : MOCK_PROMO_CODES;
  } catch {
    return MOCK_PROMO_CODES;
  }
}

export async function getReviews(): Promise<Review[]> {
  try {
    const result = await fetchFromApi<Review[]>('/api/reviews');
    return result?.length ? result : MOCK_REVIEWS;
  } catch {
    return MOCK_REVIEWS;
  }
}

export async function getSettings(): Promise<{ siteSettings: SiteSettings; homePage: HomePageContent }> {
  try {
    const result = await fetchFromApi<{ siteSettings: SiteSettings; homePage: HomePageContent }>('/api/settings');
    return {
      siteSettings: result?.siteSettings ?? MOCK_SITE_SETTINGS,
      homePage: result?.homePage ?? MOCK_HOME_PAGE,
    };
  } catch {
    return { siteSettings: MOCK_SITE_SETTINGS, homePage: MOCK_HOME_PAGE };
  }
}
