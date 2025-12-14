import { Block } from 'payload'

export const PropertyListings: Block = {
  slug: 'propertyListings',
  interfaceName: 'PropertyListingsBlock',
  labels: {
    singular: 'Property Listings Block',
    plural: 'Property Listings Blocks',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Block Title',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
    },
    {
      name: 'properties',
      type: 'array',
      required: true,
      label: 'Properties',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          label: 'Property Title',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Property Description',
        },
        {
          name: 'price',
          type: 'text',
          label: 'Price',
        },
        {
          name: 'location',
          type: 'text',
          label: 'Location',
        },
        {
          name: 'bedrooms',
          type: 'number',
          label: 'Bedrooms',
        },
        {
          name: 'bathrooms',
          type: 'number',
          label: 'Bathrooms',
        },
        {
          name: 'sqft',
          type: 'number',
          label: 'Square Footage',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Main Image',
        },
        {
          name: 'gallery',
          type: 'array',
          label: 'Image Gallery',
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
            },
          ],
        },
        {
          name: 'link',
          type: 'group',
          label: 'Link',
          fields: [
            {
              name: 'url',
              type: 'text',
              label: 'URL',
            },
            {
              name: 'label',
              type: 'text',
              label: 'Link Label',
            },
          ],
        },
      ],
    },
    {
      name: 'style',
      type: 'select',
      label: 'Layout Style',
      options: [
        { label: 'Grid Cards', value: 'grid' },
        { label: 'List View', value: 'list' },
        { label: 'Carousel', value: 'carousel' },
        { label: 'Map Overlay', value: 'map' },
      ],
      defaultValue: 'grid',
    },
  ],
}
