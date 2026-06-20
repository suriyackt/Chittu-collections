export const ctaSchema = {
  name: 'cta',
  title: 'Button / Link',
  type: 'object',
  fields: [
    {
      name: 'label',
      title: 'Button Text',
      type: 'string',
    },
    {
      name: 'href',
      title: 'Link',
      type: 'string',
      description: 'Use an internal path like /catalog or a full URL.',
    },
  ],
};

export const seoSchema = {
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    {
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
    },
    {
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
    },
    {
      name: 'ogImage',
      title: 'Social Share Image',
      type: 'image',
      options: { hotspot: true },
    },
  ],
};

export const homeCategoryCardSchema = {
  name: 'homeCategoryCard',
  title: 'Homepage Category Card',
  type: 'object',
  fields: [
    {
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'subtitle',
      title: 'Short Subtitle',
      type: 'string',
      description: 'Shown below the category name on the homepage card.',
    },
    {
      name: 'image',
      title: 'Card Image',
      type: 'image',
      options: { hotspot: true },
      description: 'Optional override. If empty, the category image is used.',
    },
  ],
  preview: {
    select: {
      title: 'category.name',
      subtitle: 'subtitle',
      media: 'image',
    },
  },
};
