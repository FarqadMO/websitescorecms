/**
 * Card Grid Block - Professional Card Layout
 * Flexible card grid with hover effects and modern styling
 */

import type { Block } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { animationFields } from '../../fields/animationFields'
import { spacingFields, backgroundFields, borderFields, shadowFields, containerFields } from '../../fields/designFields'

export const CardGridBlock: Block = {
  slug: 'cardGrid',
  interfaceName: 'CardGridBlock',
  labels: {
    singular: 'Card Grid',
    plural: 'Card Grids',
  },
  fields: [
    {
      name: 'heading',
      label: 'Section Heading',
      type: 'text',
    },
    {
      name: 'description',
      label: 'Section Description',
      type: 'textarea',
    },
    {
      name: 'gridColumns',
      label: 'Grid Columns',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'desktop',
              label: 'Desktop',
              type: 'select',
              options: [
                { label: '2 Columns', value: '2' },
                { label: '3 Columns', value: '3' },
                { label: '4 Columns', value: '4' },
              ],
              defaultValue: '3',
              admin: { width: '33%' },
            },
            {
              name: 'tablet',
              label: 'Tablet',
              type: 'select',
              options: [
                { label: '1 Column', value: '1' },
                { label: '2 Columns', value: '2' },
                { label: '3 Columns', value: '3' },
              ],
              defaultValue: '2',
              admin: { width: '33%' },
            },
            {
              name: 'mobile',
              label: 'Mobile',
              type: 'select',
              options: [
                { label: '1 Column', value: '1' },
                { label: '2 Columns', value: '2' },
              ],
              defaultValue: '1',
              admin: { width: '34%' },
            },
          ],
        },
      ],
    },
    {
      name: 'cards',
      label: 'Cards',
      type: 'array',
      minRows: 1,
      fields: [
        {
          name: 'image',
          label: 'Image',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'icon',
          label: 'Icon (alternative to image)',
          type: 'text',
          admin: {
            description: 'Lucide icon name',
            condition: (_, siblingData) => !siblingData?.image,
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
        },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
        },
        {
          name: 'link',
          label: 'Link',
          type: 'group',
          fields: [
            {
              name: 'label',
              label: 'Label',
              type: 'text',
            },
            {
              name: 'url',
              label: 'URL',
              type: 'text',
            },
          ],
        },
        {
          name: 'cardStyle',
          label: 'Card Style',
          type: 'group',
          admin: {
            collapsed: true,
          },
          fields: [
            backgroundFields,
            borderFields,
            {
              name: 'hoverEffect',
              label: 'Hover Effect',
              type: 'select',
              options: [
                { label: 'None', value: 'none' },
                { label: 'Lift', value: 'lift' },
                { label: 'Glow', value: 'glow' },
                { label: 'Scale', value: 'scale' },
                { label: 'Border Accent', value: 'border' },
              ],
              defaultValue: 'lift',
            },
          ],
        },
      ],
    },
    {
      name: 'cardDefaults',
      label: 'Card Default Styles',
      type: 'group',
      admin: {
        collapsed: true,
        description: 'Default styles applied to all cards (can be overridden per card)',
      },
      fields: [
        backgroundFields,
        borderFields,
        shadowFields,
        {
          name: 'padding',
          label: 'Card Padding',
          type: 'select',
          options: [
            { label: 'SM (16px)', value: '4' },
            { label: 'MD (24px)', value: '6' },
            { label: 'LG (32px)', value: '8' },
            { label: 'XL (48px)', value: '12' },
          ],
          defaultValue: '6',
        },
      ],
    },
    containerFields,
    spacingFields,
    backgroundFields,
    borderFields,
    shadowFields,
    animationFields,
  ],
}
