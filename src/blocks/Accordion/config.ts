import type { Block } from 'payload'
import { animationFields } from '../../fields/animationFields'

export const Accordion: Block = {
  slug: 'accordion',
  interfaceName: 'AccordionBlock',
  fields: [
    {
        name: 'title',
        type: 'text',
        label: 'Section Title',
    },
    {
      name: 'items',
      type: 'array',
      fields: [
        {
          name: 'question',
          type: 'text',
          required: true,
        },
        {
          name: 'answer',
          type: 'textarea',
          required: true,
        },
      ],
    },
    animationFields,
  ],
  labels: {
    plural: 'Accordions',
    singular: 'Accordion',
  },
}
