import type { Block } from 'payload'
import { animationFields } from '../../fields/animationFields'

export const Features: Block = {
  slug: 'features',
  interfaceName: 'FeaturesBlock',
  fields: [
    {
      name: 'style',
      type: 'select',
      defaultValue: 'default',
      options: [
        { label: 'Default (Simple)', value: 'default' },
        { label: 'Cards (Border)', value: 'cards' },
        { label: 'Hover Glow (Pro)', value: 'hover-glow' },
        { label: 'Glassmorphism', value: 'glass' },
        { label: 'Mosaic Grid', value: 'mosaic' },
      ],
    },
    {
      name: 'cards',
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
           name: 'iconType',
           type: 'radio',
           defaultValue: 'upload',
           options: [
             { label: 'Upload Image', value: 'upload' },
             { label: 'Icon Library', value: 'icon' },
           ],
           admin: {
             layout: 'horizontal',
           }
        },
        {
           name: 'icon',
           type: 'upload',
           relationTo: 'media',
           admin: {
             condition: (_, siblingData) => siblingData.iconType === 'upload',
           }
        },
        {
           name: 'iconName',
           type: 'text',
           label: 'Icon',
           admin: {
             condition: (_, siblingData) => siblingData.iconType === 'icon',
             components: {
                 Field: '@/components/ColorPicker/IconPicker#IconPickerField'
             }
           }
        }
      ],
    },
    animationFields,
  ],
  labels: {
    plural: 'Features',
    singular: 'Features Section',
  },
}
