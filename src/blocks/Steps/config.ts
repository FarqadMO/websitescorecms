import type { Block } from 'payload'

export const Steps: Block = {
  slug: 'steps',
  interfaceName: 'StepsBlock',
  fields: [
    {
       name: 'layout',
       type: 'select',
       defaultValue: 'vertical',
       options: [
           { label: 'Vertical Timeline', value: 'vertical' },
           { label: 'Horizontal Cards', value: 'horizontal' },
       ]
    },
    {
      name: 'steps',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
        },
        {
            name: 'media',
            type: 'upload',
            relationTo: 'media',
        }
      ],
      minRows: 2,
    },
  ],
}
