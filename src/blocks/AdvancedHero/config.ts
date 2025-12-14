/**
 * Advanced Hero Block - Enterprise-Grade Configuration
 * Professional hero section with layered images, gradients, and modern styling
 */

import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { linkGroup } from '../../fields/linkGroup'
import { animationFields } from '../../fields/animationFields'
import { spacingFields, backgroundFields, borderFields, shadowFields, containerFields } from '../../fields/designFields'

export const AdvancedHero: Block = {
  slug: 'advancedHero',
  interfaceName: 'AdvancedHeroBlock',
  labels: {
    singular: 'Advanced Hero',
    plural: 'Advanced Heroes',
  },
  fields: [
    {
      name: 'layout',
      label: 'Layout Type',
      type: 'select',
      defaultValue: 'split-image',
      options: [
        { label: 'Split with Image (Left/Right)', value: 'split-image' },
        { label: 'Centered with Background', value: 'centered-bg' },
        { label: 'Full Width Gradient', value: 'gradient-overlay' },
        { label: 'Layered Images', value: 'layered-images' },
        { label: 'Minimal Clean', value: 'minimal' },
        { label: 'High Impact', value: 'high-impact' },
      ],
      required: true,
    },
    {
      name: 'contentAlignment',
      label: 'Content Alignment',
      type: 'select',
      defaultValue: 'left',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
    },
    {
      name: 'eyebrow',
      label: 'Eyebrow Text',
      type: 'text',
      admin: {
        description: 'Small text above the main heading (e.g., "About Us")',
      },
    },
    {
      name: 'eyebrowIcon',
      label: 'Eyebrow Icon',
      type: 'text',
      admin: {
        description: 'Lucide icon name (optional)',
        condition: (_, siblingData) => !!siblingData?.eyebrow,
      },
    },
    {
      name: 'heading',
      label: 'Main Heading',
      type: 'richText',
      required: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1'] }),
            InlineToolbarFeature(),
          ]
        },
      }),
      admin: {
        description: 'Large bold heading - can include highlighted text',
      },
    },
    {
      name: 'highlightedWords',
      label: 'Highlighted Words',
      type: 'array',
      admin: {
        description: 'Words to highlight with underline or background accent',
      },
      fields: [
        {
          name: 'word',
          label: 'Word/Phrase',
          type: 'text',
          required: true,
        },
        {
          name: 'highlightStyle',
          label: 'Highlight Style',
          type: 'select',
          dbName: 'highlight_style',
          options: [
            { label: 'Underline Accent', value: 'underline' },
            { label: 'Background Highlight', value: 'background' },
            { label: 'Gradient Text', value: 'gradient' },
            { label: 'Bold Color', value: 'color' },
          ],
          defaultValue: 'underline',
        },
        {
          name: 'color',
          label: 'Accent Color',
          type: 'text',
          defaultValue: '#ef4444',
          admin: {
            description: 'Hex color for the highlight',
          },
        },
      ],
    },
    {
      name: 'description',
      label: 'Description',
      type: 'textarea',
      admin: {
        description: 'Supporting text below the heading',
      },
    },
    linkGroup({
      appearances: ['default', 'outline'],
      overrides: {
        maxRows: 3,
      },
    }),
    {
      name: 'media',
      label: 'Media',
      type: 'group',
      fields: [
        {
          name: 'primaryImage',
          label: 'Primary Image',
          type: 'upload',
          relationTo: 'media',
          admin: {
            condition: (_, siblingData) =>
              ['split-image', 'layered-images', 'centered-bg'].includes(
                siblingData?.layout || '',
              ),
          },
        },
        {
          name: 'secondaryImage',
          label: 'Secondary Image (Overlay)',
          type: 'upload',
          relationTo: 'media',
          admin: {
            condition: (_, siblingData) => siblingData?.layout === 'layered-images',
            description: 'Smaller foreground image for layered effect',
          },
        },
        {
          name: 'imagePosition',
          label: 'Image Position',
          type: 'select',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Right', value: 'right' },
          ],
          defaultValue: 'right',
          admin: {
            condition: (_, siblingData) => siblingData?.layout === 'split-image',
          },
        },
        {
          name: 'imageShadow',
          label: 'Image Shadow',
          type: 'select',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' },
            { label: 'XL', value: 'xl' },
            { label: '2XL', value: '2xl' },
          ],
          defaultValue: 'xl',
        },
        {
          name: 'imageRadius',
          label: 'Image Border Radius',
          type: 'select',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' },
            { label: 'XL', value: 'xl' },
            { label: '2XL', value: '2xl' },
            { label: '3XL', value: '3xl' },
          ],
          defaultValue: 'xl',
        },
      ],
    },
    {
      name: 'statistics',
      label: 'Statistics',
      type: 'array',
      admin: {
        description: 'Show key metrics below the hero content (e.g., "10+" "50+" "2")',
      },
      maxRows: 4,
      fields: [
        {
          name: 'value',
          label: 'Value',
          type: 'text',
          required: true,
          admin: {
            description: 'E.g., "10+", "50+", "2"',
          },
        },
        {
          name: 'label',
          label: 'Label',
          type: 'text',
          required: true,
        },
        {
          name: 'color',
          label: 'Accent Color',
          type: 'text',
          defaultValue: '#ef4444',
        },
      ],
    },
    {
      name: 'featureHighlight',
      label: 'Feature Highlight',
      type: 'group',
      admin: {
        description: 'Small card or callout in bottom-right (like "Innovation First")',
      },
      fields: [
        {
          name: 'enabled',
          label: 'Enable Feature Highlight',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          name: 'icon',
          label: 'Icon',
          type: 'text',
          admin: {
            condition: (_, siblingData) => siblingData?.enabled,
            description: 'Lucide icon name',
          },
        },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          admin: {
            condition: (_, siblingData) => siblingData?.enabled,
          },
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
          admin: {
            condition: (_, siblingData) => siblingData?.enabled,
          },
        },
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
