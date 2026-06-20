export const siteSettingsSchema = {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    {
      name: 'announcementBar',
      title: 'Announcement Bar Text',
      type: 'string',
      description: 'Text shown in the green bar at the top of every page.',
    },
    {
      name: 'storeName',
      title: 'Store Name',
      type: 'string',
    },
    {
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
    },
    {
      name: 'address',
      title: 'Full Store Address',
      type: 'text',
    },
    {
      name: 'rating',
      title: 'Google Rating',
      type: 'number',
      validation: (Rule: any) => Rule.min(0).max(5),
    },
    {
      name: 'reviewsCount',
      title: 'Total Reviews Count',
      type: 'number',
    },
    {
      name: 'googleMapsUrl',
      title: 'Google Maps Link',
      type: 'url',
    },
    {
      name: 'weekdayHours',
      title: 'Weekday Hours',
      type: 'string',
      description: 'e.g. 9:00 AM – 9:30 PM',
    },
    {
      name: 'sundayHours',
      title: 'Sunday Hours',
      type: 'string',
    },
  ],
  preview: {
    prepare: () => ({ title: 'Site Settings' }),
  },
};
