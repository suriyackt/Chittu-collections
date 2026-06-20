import { productSchema } from './product';
import { categorySchema } from './category';
import { orderSchema } from './order';
import { promoSchema } from './promo';
import { postSchema } from './post';
import { siteSettingsSchema } from './siteSettings';
import { homePageSchema } from './homePage';
import { reviewSchema } from './review';
import { ctaSchema, homeCategoryCardSchema, seoSchema } from './objects';

export const schemaTypes = [
  ctaSchema,
  seoSchema,
  homeCategoryCardSchema,
  productSchema,
  categorySchema,
  orderSchema,
  promoSchema,
  postSchema,
  siteSettingsSchema,
  homePageSchema,
  reviewSchema,
];
