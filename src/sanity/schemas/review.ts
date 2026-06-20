export const reviewSchema = {
  name: 'review',
  title: 'Customer Reviews',
  type: 'document',
  fields: [
    {
      name: 'author',
      title: 'Customer Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'rating',
      title: 'Rating',
      type: 'number',
      validation: (Rule: any) => Rule.required().min(1).max(5),
      options: {
        list: [
          { title: '⭐ 1', value: 1 },
          { title: '⭐⭐ 2', value: 2 },
          { title: '⭐⭐⭐ 3', value: 3 },
          { title: '⭐⭐⭐⭐ 4', value: 4 },
          { title: '⭐⭐⭐⭐⭐ 5', value: 5 },
        ],
      },
    },
    {
      name: 'content',
      title: 'Review Text',
      type: 'text',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'source',
      title: 'Source',
      type: 'string',
      options: {
        list: [
          { title: 'Google Reviews', value: 'Google Reviews' },
          { title: 'Justdial', value: 'Justdial' },
          { title: 'Instagram', value: 'Instagram' },
          { title: 'Direct', value: 'Direct' },
        ],
      },
      initialValue: 'Google Reviews',
    },
    {
      name: 'featured',
      title: 'Show on Homepage',
      type: 'boolean',
      initialValue: true,
      description: 'Featured reviews appear in the homepage testimonials section.',
    },
  ],
  preview: {
    select: { title: 'author', subtitle: 'content' },
  },
};
