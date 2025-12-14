import type { Block } from 'payload'

export const Testimonials: Block = {
  slug: 'testimonials',
  interfaceName: 'TestimonialsBlock',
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
      defaultValue: 'carousel',
      label: 'Layout',
      options: [
        { label: 'Carousel', value: 'carousel' },
        { label: 'Grid (3 Columns)', value: 'grid' },
      ],
    },
    {
      name: 'testimonials',
      type: 'array',
      label: 'Testimonials',
      fields: [
        {
          name: 'quote',
          type: 'textarea',
          label: 'Quote',
          required: true,
        },
        {
          name: 'author',
          type: 'text',
          label: 'Author Name',
          required: true,
        },
        {
          name: 'role',
          type: 'text',
          label: 'Author Role/Title',
        },
        {
          name: 'company',
          type: 'text',
          label: 'Company',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Author Image',
        },
        {
          name: 'rating',
          type: 'number',
          label: 'Rating (1-5)',
          defaultValue: 5,
          min: 1,
          max: 5,
        },
      ],
    },
  ],
  labels: {
    plural: 'Testimonials Blocks',
    singular: 'Testimonials Block',
  },
}
