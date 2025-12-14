import type { Block } from 'payload'
import { animationFields } from '../../fields/animationFields'
import { linkGroup } from '../../fields/linkGroup'

export const Pricing: Block = {
  slug: 'pricing',
  interfaceName: 'PricingBlock',
  fields: [
    {
      name: 'plans',
      type: 'array',
      minRows: 1,
      maxRows: 3,
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'price',
          type: 'text',
          required: true,
        },
        {
            name: 'features',
            type: 'array',
            fields: [
                {
                    name: 'feature',
                    type: 'text',
                }
            ]
        },
        {
            name: 'isPopular',
            type: 'checkbox',
            label: 'Highlight as Popular',
        },
        linkGroup({
            overrides: {
                maxRows: 1,
            }
        })
      ],
    },
    animationFields,
  ],
  labels: {
    plural: 'Pricing Tables',
    singular: 'Pricing Table',
  },
}
