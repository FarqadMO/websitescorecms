/**
 * Image + Text Block - Professional Split Layout
 * Flexible image/text combination with multiple layout options
 */

import type { Block } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { linkGroup } from '../../fields/linkGroup'
import { animationFields } from '../../fields/animationFields'
import { spacingFields, backgroundFields, borderFields, shadowFields, containerFields } from '../../fields/designFields'

export const ImageTextBlock: Block = {
  slug: 'imageText',
  interfaceName: 'ImageTextBlock',
  labels: {
    singular: 'Image + Text',
    plural: 'Image + Text Blocks',
  },
  fields: [
    {
      name: 'layout',
      label: 'Layout',
      type: 'select',
      defaultValue: 'image-right',
      options: [
        { label: 'Image Right', value: 'image-right' },
        { label: 'Image Left', value: 'image-left' },
        { label: 'Image Top', value: 'image-top' },
        { label: 'Image Bottom', value: 'image-bottom' },
        { label: 'Overlapping', value: 'overlapping' },
      ],
      required: true,
    },
    {
      name: 'image',
      label: 'Image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'imageSettings',
      label: 'Image Settings',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'aspectRatio',
              label: 'Aspect Ratio',
              type: 'select',
              options: [
                { label: 'Square (1:1)', value: '1/1' },
                { label: 'Landscape (16:9)', value: '16/9' },
                { label: 'Portrait (4:5)', value: '4/5' },
                { label: 'Wide (21:9)', value: '21/9' },
                { label: 'Auto', value: 'auto' },
              ],
              defaultValue: '16/9',
              admin: { width: '50%' },
            },
            {
              name: 'objectFit',
              label: 'Object Fit',
              type: 'select',
              options: [
                { label: 'Cover', value: 'cover' },
                { label: 'Contain', value: 'contain' },
                { label: 'Fill', value: 'fill' },
              ],
              defaultValue: 'cover',
              admin: { width: '50%' },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'radius',
              label: 'Border Radius',
              type: 'select',
              options: [
                { label: 'None', value: 'none' },
                { label: 'SM', value: 'sm' },
                { label: 'MD', value: 'md' },
                { label: 'LG', value: 'lg' },
                { label: 'XL', value: 'xl' },
                { label: '2XL', value: '2xl' },
                { label: '3XL', value: '3xl' },
              ],
              defaultValue: 'xl',
              admin: { width: '50%' },
            },
            {
              name: 'shadow',
              label: 'Shadow',
              type: 'select',
              options: [
                { label: 'None', value: 'none' },
                { label: 'SM', value: 'sm' },
                { label: 'MD', value: 'md' },
                { label: 'LG', value: 'lg' },
                { label: 'XL', value: 'xl' },
                { label: '2XL', value: '2xl' },
              ],
              defaultValue: 'lg',
              admin: { width: '50%' },
            },
          ],
        },
      ],
    },
    {
      name: 'eyebrow',
      label: 'Eyebrow Text',
      type: 'text',
    },
    {
      name: 'heading',
      label: 'Heading',
      type: 'text',
      required: true,
    },
    {
      name: 'headingLevel',
      label: 'Heading Level',
      type: 'select',
      options: [
        { label: 'H2', value: 'h2' },
        { label: 'H3', value: 'h3' },
        { label: 'H4', value: 'h4' },
      ],
      defaultValue: 'h2',
    },
    {
      name: 'content',
      label: 'Content',
      type: 'richText',
      editor: lexicalEditor(),
    },
    linkGroup({
      appearances: ['default', 'outline'],
      overrides: {
        maxRows: 2,
      },
    }),
    {
      name: 'features',
      label: 'Feature List',
      type: 'array',
      maxRows: 6,
      fields: [
        {
          name: 'icon',
          label: 'Icon',
          type: 'text',
          admin: {
            description: 'Lucide icon name',
          },
        },
        {
          name: 'text',
          label: 'Text',
          type: 'text',
          required: true,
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
