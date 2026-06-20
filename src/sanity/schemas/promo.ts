export const promoSchema = {
  name: 'promoCode',
  title: 'Promo Codes',
  type: 'document',
  fields: [
    {
      name: 'code',
      title: 'Coupon Code',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'type',
      title: 'Discount Type',
      type: 'string',
      options: {
        list: [
          { title: 'Percentage (%)', value: 'percent' },
          { title: 'Flat Discount (₹)', value: 'flat' }
        ]
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'value',
      title: 'Discount Value',
      type: 'number',
      validation: (Rule: any) => Rule.required().min(1),
    },
    {
      name: 'minOrder',
      title: 'Minimum Order Value (₹)',
      type: 'number',
      initialValue: 0,
      validation: (Rule: any) => Rule.min(0),
    },
    {
      name: 'active',
      title: 'Active Code',
      type: 'boolean',
      initialValue: true,
    }
  ]
};
