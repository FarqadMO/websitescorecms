import type { Block } from 'payload'
import { animationFields } from '../../fields/animationFields'

export const Marquee: Block = {
  slug: 'marquee',
  interfaceName: 'MarqueeBlock',
  fields: [
    {
      name: 'items',
      type: 'array',
      fields: [
        {
          name: 'logo',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'direction',
      type: 'select',
      defaultValue: 'left',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Right', value: 'right' },
      ],
    },
    {
       name: 'speed',
       type: 'number',
       defaultValue: 20,
       label: 'Speed (sec)',
    },
    animationFields,
  ],
  labels: {
    plural: 'Marquees',
    singular: 'Marquee',
  },
}
