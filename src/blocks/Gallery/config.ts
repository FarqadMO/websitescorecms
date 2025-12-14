import type { Block } from 'payload'

export const Gallery: Block = {
  slug: 'gallery',
  interfaceName: 'GalleryBlock',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Section Title',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Section Description',
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'grid',
      label: 'Layout Style',
      options: [
        { label: 'Grid (3 Columns)', value: 'grid' },
        { label: 'Grid (4 Columns)', value: 'grid-4' },
        { label: 'Masonry', value: 'masonry' },
      ],
    },
    {
      name: 'images',
      type: 'array',
      label: 'Gallery Images',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Image',
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          label: 'Image Title (Optional)',
        },
        {
          name: 'category',
          type: 'text',
          label: 'Category (for filtering)',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
        },
      ],
    },
  ],
  labels: {
    plural: 'Gallery Blocks',
    singular: 'Gallery Block',
  },
}
