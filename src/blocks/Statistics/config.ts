import type { Block } from 'payload'

export const Statistics: Block = {
  slug: 'statistics',
  interfaceName: 'StatisticsBlock',
  fields: [
    {
       name: 'style',
       type: 'select',
       defaultValue: 'minimal',
       options: [
           { label: 'Minimal', value: 'minimal' },
           { label: 'Cards', value: 'cards' },
           { label: 'Gradient Numbers', value: 'gradient' },
       ]
    },
    {
      name: 'stats',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      fields: [
        {
            type: 'row',
            fields: [
                {
                    name: 'value',
                    type: 'number',
                    required: true,
                    label: 'Value (Number)',
                    admin: {
                        width: '30%',
                    }
                },
                {
                    name: 'prefix',
                    type: 'text',
                    label: 'Prefix (e.g. $)',
                    admin: {
                        width: '20%',
                    }
                },
                 {
                    name: 'suffix',
                    type: 'text',
                    label: 'Suffix (e.g. K+)',
                    admin: {
                        width: '20%',
                    }
                },
                {
                    name: 'label',
                    type: 'text',
                    required: true,
                    label: 'Label',
                     admin: {
                        width: '30%',
                    }
                },
            ]
        },
        {
            name: 'description',
            type: 'textarea',
            label: 'Short Description',
        }
      ],
    },
  ],
}
