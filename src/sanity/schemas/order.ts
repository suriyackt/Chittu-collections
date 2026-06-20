export const orderSchema = {
  name: 'order',
  title: 'Orders',
  type: 'document',
  fields: [
    {
      name: 'orderId',
      title: 'Order ID',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'customerName',
      title: 'Customer Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'customerEmail',
      title: 'Customer Email',
      type: 'string',
    },
    {
      name: 'customerPhone',
      title: 'Customer Phone',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'customerAddress',
      title: 'Customer Address',
      type: 'text',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'items',
      title: 'Ordered Items',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'product',
              title: 'Product',
              type: 'reference',
              to: [{ type: 'product' }],
            },
            {
              name: 'quantity',
              title: 'Quantity',
              type: 'number',
            },
            {
              name: 'size',
              title: 'Size Selected',
              type: 'string',
            },
            {
              name: 'customBlouseDetails',
              title: 'Aari Work Blouse Customization Details',
              type: 'object',
              fields: [
                { name: 'sleeveType', title: 'Sleeve Type', type: 'string' },
                { name: 'backNeck', title: 'Back Neck Design', type: 'string' },
                { name: 'notes', title: 'Additional Notes', type: 'string' }
              ]
            }
          ]
        }
      ]
    },
    {
      name: 'subtotal',
      title: 'Subtotal (₹)',
      type: 'number',
    },
    {
      name: 'discount',
      title: 'Discount Applied (₹)',
      type: 'number',
    },
    {
      name: 'total',
      title: 'Total (₹)',
      type: 'number',
    },
    {
      name: 'promoApplied',
      title: 'Promo Code Applied',
      type: 'string',
    },
    {
      name: 'paymentMethod',
      title: 'Payment Method',
      type: 'string',
      initialValue: 'Cash on Delivery',
    },
    {
      name: 'status',
      title: 'Order Status',
      type: 'string',
      options: {
        list: [
          { title: 'Pending', value: 'Pending' },
          { title: 'Shipped', value: 'Shipped' },
          { title: 'Delivered', value: 'Delivered' },
          { title: 'Cancelled', value: 'Cancelled' }
        ],
      },
      initialValue: 'Pending',
    },
    {
      name: 'createdAt',
      title: 'Placed At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }
  ]
};
