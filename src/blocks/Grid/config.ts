/**
 * Universal Grid Block - Professional Layout System
 * Fully customizable grid with 1-12 columns, responsive breakpoints, and nested content
 */

import type { Block } from 'payload'
import { spacingFields, backgroundFields, borderFields, shadowFields, containerFields } from '../../fields/designFields'
import { animationFields } from '../../fields/animationFields'
import { enhancedLexical } from '../../fields/enhancedLexical'

export const GridBlock: Block = {
  slug: 'grid',
  interfaceName: 'GridBlock',
  labels: {
    singular: 'Grid Block',
    plural: 'Grid Blocks',
  },
  fields: [
    {
      name: 'gridSettings',
      label: 'Grid Settings',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'columns',
              label: 'Columns (Desktop)',
              type: 'number',
              defaultValue: 2,
              min: 1,
              max: 12,
              required: true,
              admin: {
                width: '25%',
                description: 'Number of columns on desktop screens',
              },
            },
            {
              name: 'columnsTablet',
              label: 'Columns (Tablet)',
              type: 'number',
              defaultValue: 2,
              min: 1,
              max: 6,
              admin: {
                width: '25%',
              },
            },
            {
              name: 'columnsMobile',
              label: 'Columns (Mobile)',
              type: 'number',
              defaultValue: 1,
              min: 1,
              max: 2,
              admin: {
                width: '25%',
              },
            },
            {
              name: 'gap',
              label: 'Gap',
              type: 'select',
              options: [
                { label: 'None', value: '0' },
                { label: 'XS (4px)', value: '1' },
                { label: 'SM (8px)', value: '2' },
                { label: 'MD (12px)', value: '3' },
                { label: 'Base (16px)', value: '4' },
                { label: 'LG (24px)', value: '6' },
                { label: 'XL (32px)', value: '8' },
                { label: '2XL (48px)', value: '12' },
              ],
              defaultValue: '6',
              admin: {
                width: '25%',
              },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'autoRows',
              label: 'Auto Rows',
              type: 'select',
              options: [
                { label: 'Auto', value: 'auto' },
                { label: 'Min Content', value: 'min-content' },
                { label: 'Max Content', value: 'max-content' },
                { label: 'Equal Height', value: '1fr' },
              ],
              defaultValue: 'auto',
              admin: {
                width: '33%',
                description: 'Row height behavior',
              },
            },
            {
              name: 'alignItems',
              label: 'Align Items',
              type: 'select',
              options: [
                { label: 'Start', value: 'start' },
                { label: 'Center', value: 'center' },
                { label: 'End', value: 'end' },
                { label: 'Stretch', value: 'stretch' },
              ],
              defaultValue: 'stretch',
              admin: {
                width: '33%',
              },
            },
            {
              name: 'justifyItems',
              label: 'Justify Items',
              type: 'select',
              options: [
                { label: 'Start', value: 'start' },
                { label: 'Center', value: 'center' },
                { label: 'End', value: 'end' },
                { label: 'Stretch', value: 'stretch' },
              ],
              defaultValue: 'stretch',
              admin: {
                width: '34%',
              },
            },
          ],
        },
      ],
    },
    {
      name: 'items',
      label: 'Grid Items',
      type: 'array',
      minRows: 1,
      labels: {
        singular: 'Item',
        plural: 'Items',
      },
      fields: [
        {
          name: 'columnSpan',
          label: 'Column Span',
          type: 'group',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'desktop',
                  label: 'Desktop',
                  type: 'number',
                  defaultValue: 1,
                  min: 1,
                  max: 12,
                  admin: { width: '33%' },
                },
                {
                  name: 'tablet',
                  label: 'Tablet',
                  type: 'number',
                  defaultValue: 1,
                  min: 1,
                  max: 6,
                  admin: { width: '33%' },
                },
                {
                  name: 'mobile',
                  label: 'Mobile',
                  type: 'number',
                  defaultValue: 1,
                  min: 1,
                  max: 2,
                  admin: { width: '34%' },
                },
              ],
            },
          ],
        },
        {
          name: 'rowSpan',
          label: 'Row Span',
          type: 'number',
          defaultValue: 1,
          min: 1,
          max: 10,
          admin: {
            description: 'How many rows this item should span',
          },
        },
        {
          name: 'content',
          label: 'Content',
          type: 'richText',
          editor: enhancedLexical,
        },
        {
          name: 'itemDesign',
          label: 'Item Design',
          type: 'group',
          admin: {
            collapsed: true,
          },
          fields: [
            backgroundFields,
            borderFields,
            shadowFields,
            {
              name: 'padding',
              label: 'Padding',
              type: 'select',
              options: [
                { label: 'None', value: '0' },
                { label: 'XS (4px)', value: '1' },
                { label: 'SM (8px)', value: '2' },
                { label: 'MD (12px)', value: '3' },
                { label: 'Base (16px)', value: '4' },
                { label: 'LG (24px)', value: '6' },
                { label: 'XL (32px)', value: '8' },
                { label: '2XL (48px)', value: '12' },
              ],
              defaultValue: '4',
            },
          ],
        },
        animationFields,
      ],
    },
    containerFields,
    spacingFields,
    backgroundFields,
    borderFields,
    shadowFields,
    animationFields,
    {
      name: 'blockId',
      label: 'Block ID',
      type: 'text',
      admin: {
        description: 'Optional unique ID for anchor links',
      },
    },
  ],
}
