const productFields = `
  "id": _id,
  title,
  "slug": slug.current,
  description,
  "category": category->slug.current,
  price,
  discountPrice,
  "images": images[].asset->url,
  sizes,
  inventory,
  rating,
  reviewsCount,
  isFeatured,
  bestSelling,
  isFavourite,
  customBlouseEligible,
  promoEligible
`;

export const PRODUCTS_QUERY = `
  *[_type == "product"] | order(_createdAt desc) { ${productFields} }
`;

export const PRODUCT_BY_SLUG_QUERY = `
  *[_type == "product" && slug.current == $slug][0] { ${productFields} }
`;

export const BLOGS_QUERY = `
  *[_type == "post"] | order(date desc) {
    "id": _id,
    title,
    "slug": slug.current,
    excerpt,
    content,
    "image": image.asset->url,
    category,
    date,
    readTime
  }
`;

export const PROMO_CODES_QUERY = `
  *[_type == "promoCode" && active == true] {
    code, type, value, minOrder
  }
`;

export const SITE_SETTINGS_QUERY = `
  *[_type == "siteSettings" && _id == "siteSettings"][0] {
    announcementBar, storeName, phone, address,
    rating, reviewsCount, googleMapsUrl, weekdayHours, sundayHours
  }
`;

export const HOME_PAGE_QUERY = `
  *[_type == "homePage" && _id == "homePage"][0] {
    heroTagline, heroHeading, heroSubtext,
    "heroImage": heroImage.asset->url,
    heroPrimaryCtaText, heroSecondaryCtaText,
    embroideryTagline, embroideryHeading, embroideryBody,
    "embroideryImage": embroideryImage.asset->url,
    embroideryPrimaryCtaText, embroiderySecondaryCtaText,
    storeHeading, storeBody,
    "hero": {
      "eyebrow": coalesce(hero.eyebrow, heroTagline),
      "heading": coalesce(hero.heading, heroHeading),
      "body": coalesce(hero.body, heroSubtext),
      "image": coalesce(hero.image.asset->url, heroImage.asset->url),
      "primaryCta": {
        "label": coalesce(hero.primaryCta.label, heroPrimaryCtaText),
        "href": coalesce(hero.primaryCta.href, "/catalog")
      },
      "secondaryCta": {
        "label": coalesce(hero.secondaryCta.label, heroSecondaryCtaText),
        "href": coalesce(hero.secondaryCta.href, "phone")
      }
    },
    "categoryShowcase": {
      "eyebrow": categoryShowcase.eyebrow,
      "heading": categoryShowcase.heading,
      "body": categoryShowcase.body,
      "categories": categoryShowcase.categories[] {
        "title": category->name,
        "slug": category->slug.current,
        "subtitle": coalesce(subtitle, category->subtitle),
        "image": coalesce(image.asset->url, category->image.asset->url)
      }
    },
    "featuredProducts": featuredProducts,
    "aariWork": {
      "eyebrow": coalesce(aariWork.eyebrow, embroideryTagline),
      "heading": coalesce(aariWork.heading, embroideryHeading),
      "body": coalesce(aariWork.body, embroideryBody),
      "image": coalesce(aariWork.image.asset->url, embroideryImage.asset->url),
      "primaryCta": {
        "label": coalesce(aariWork.primaryCta.label, embroideryPrimaryCtaText),
        "href": coalesce(aariWork.primaryCta.href, "/catalog?category=sarees")
      },
      "secondaryCta": {
        "label": coalesce(aariWork.secondaryCta.label, embroiderySecondaryCtaText),
        "href": coalesce(aariWork.secondaryCta.href, "phone")
      }
    },
    "reviewsSection": reviewsSection,
    "storeVisit": {
      "heading": coalesce(storeVisit.heading, storeHeading),
      "body": coalesce(storeVisit.body, storeBody),
      "mapImage": storeVisit.mapImage.asset->url
    },
    "seo": {
      "metaTitle": seo.metaTitle,
      "metaDescription": seo.metaDescription,
      "ogImage": seo.ogImage.asset->url
    }
  }
`;

export const REVIEWS_QUERY = `
  *[_type == "review" && featured == true] | order(_createdAt desc) {
    "id": _id, author, rating, content, source
  }
`;
