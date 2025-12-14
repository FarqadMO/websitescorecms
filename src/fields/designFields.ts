/**
 * Reusable Field Groups for Payload CMS Blocks
 * Professional-grade design controls for spacing, backgrounds, borders, and layout
 */

import type { Field } from 'payload'
import {
  spacingOptions,
  radiusOptions,
  shadowOptions,
  colorThemeOptions,
  gradientOptions,
  backgroundTypeOptions,
  borderStyleOptions,
  opacityOptions,
  alignmentOptions,
  justifyOptions,
  flexDirectionOptions,
} from '../design-system/config'

/**
 * Spacing Controls - Padding & Margin
 * Provides granular control over element spacing with responsive options
 */
export const spacingFields: Field = {
  name: 'spacing',
  label: 'Spacing',
  type: 'group',
  admin: {
    collapsed: true,
    description: 'Control padding and margin for this block',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Padding',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'paddingTop',
                  label: 'Top',
                  type: 'select',
                  options: spacingOptions,
                  defaultValue: '8',
                  admin: { width: '25%' },
                },
                {
                  name: 'paddingRight',
                  label: 'Right',
                  type: 'select',
                  options: spacingOptions,
                  defaultValue: '4',
                  admin: { width: '25%' },
                },
                {
                  name: 'paddingBottom',
                  label: 'Bottom',
                  type: 'select',
                  options: spacingOptions,
                  defaultValue: '8',
                  admin: { width: '25%' },
                },
                {
                  name: 'paddingLeft',
                  label: 'Left',
                  type: 'select',
                  options: spacingOptions,
                  defaultValue: '4',
                  admin: { width: '25%' },
                },
              ],
            },
          ],
        },
        {
          label: 'Margin',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'marginTop',
                  label: 'Top',
                  type: 'select',
                  options: spacingOptions,
                  defaultValue: '0',
                  admin: { width: '25%' },
                },
                {
                  name: 'marginRight',
                  label: 'Right',
                  type: 'select',
                  options: spacingOptions,
                  defaultValue: '0',
                  admin: { width: '25%' },
                },
                {
                  name: 'marginBottom',
                  label: 'Bottom',
                  type: 'select',
                  options: spacingOptions,
                  defaultValue: '0',
                  admin: { width: '25%' },
                },
                {
                  name: 'marginLeft',
                  label: 'Left',
                  type: 'select',
                  options: spacingOptions,
                  defaultValue: '0',
                  admin: { width: '25%' },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

/**
 * Background Controls - Colors, Gradients, Images
 * Comprehensive background styling with overlay support
 */
export const backgroundFields: Field = {
  name: 'background',
  label: 'Background',
  type: 'group',
  admin: {
    collapsed: true,
    description: 'Configure background style, color, gradient, or image',
  },
  fields: [
    {
      name: 'type',
      label: 'Background Type',
      type: 'select',
      options: backgroundTypeOptions,
      defaultValue: 'none',
    },
    {
      name: 'color',
      label: 'Background Color',
      type: 'text',
      admin: {
        condition: (_, siblingData) => ['color', 'gradient'].includes(siblingData?.type),
        description: 'Hex color (e.g., #ffffff) or theme color (e.g., primary-500)',
      },
    },
    {
      name: 'gradient',
      label: 'Gradient Preset',
      type: 'select',
      dbName: 'grad',
      options: gradientOptions,
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'gradient',
      },
    },
    {
      name: 'customGradient',
      label: 'Custom Gradient',
      type: 'textarea',
      dbName: 'cust_grad',
      admin: {
        condition: (_, siblingData) =>
          siblingData?.type === 'gradient' && siblingData?.gradient === 'custom',
        description: 'CSS gradient (e.g., linear-gradient(135deg, #667eea 0%, #764ba2 100%))',
      },
    },
    {
      name: 'image',
      label: 'Background Image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'image',
      },
    },
    {
      name: 'imageSize',
      label: 'Image Size',
      type: 'select',
      dbName: 'img_sz',
      options: [
        { label: 'Cover', value: 'cover' },
        { label: 'Contain', value: 'contain' },
        { label: 'Auto', value: 'auto' },
      ],
      defaultValue: 'cover',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'image',
      },
    },
    {
      name: 'imagePosition',
      label: 'Image Position',
      type: 'select',
      dbName: 'img_pos',
      options: [
        { label: 'Center', value: 'center' },
        { label: 'Top', value: 'top' },
        { label: 'Bottom', value: 'bottom' },
        { label: 'Left', value: 'left' },
        { label: 'Right', value: 'right' },
      ],
      defaultValue: 'center',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'image',
      },
    },
    {
      name: 'overlay',
      label: 'Overlay',
      type: 'group',
      admin: {
        condition: (_, siblingData) => ['image', 'video'].includes(siblingData?.type),
      },
      fields: [
        {
          name: 'enabled',
          label: 'Enable Overlay',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          name: 'color',
          label: 'Overlay Color',
          type: 'text',
          defaultValue: '#000000',
          admin: {
            condition: (_, siblingData) => siblingData?.enabled,
          },
        },
        {
          name: 'opacity',
          label: 'Overlay Opacity',
          type: 'select',
          dbName: 'opacity',
          options: opacityOptions,
          defaultValue: '50',
          admin: {
            condition: (_, siblingData) => siblingData?.enabled,
          },
        },
      ],
    },
  ],
}

/**
 * Border Controls - Radius, Style, Width, Color
 * Per-corner radius control and border styling
 */
export const borderFields: Field = {
  name: 'border',
  label: 'Border',
  type: 'group',
  admin: {
    collapsed: true,
    description: 'Configure borders and corner radius',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'style',
          label: 'Border Style',
          type: 'select',
          options: borderStyleOptions,
          defaultValue: 'none',
          admin: { width: '33%' },
        },
        {
          name: 'width',
          label: 'Border Width (px)',
          type: 'number',
          defaultValue: 1,
          min: 0,
          max: 20,
          admin: {
            width: '33%',
            condition: (_, siblingData) => siblingData?.style !== 'none',
          },
        },
        {
          name: 'color',
          label: 'Border Color',
          type: 'text',
          defaultValue: '#e5e5e5',
          admin: {
            width: '34%',
            condition: (_, siblingData) => siblingData?.style !== 'none',
          },
        },
      ],
    },
    {
      name: 'radius',
      label: 'Border Radius',
      type: 'group',
      fields: [
        {
          name: 'preset',
          label: 'Radius Preset',
          type: 'select',
          dbName: 'preset',
          options: radiusOptions,
          defaultValue: 'none',
        },
        {
          name: 'customCorners',
          label: 'Custom Corners',
          type: 'checkbox',
          defaultValue: false,
          admin: {
            description: 'Enable individual corner radius control',
          },
        },
        {
          type: 'row',
          admin: {
            condition: (_, siblingData) => siblingData?.customCorners,
          },
          fields: [
            {
              name: 'topLeft',
              label: 'Top Left',
              type: 'select',
              dbName: 'tl',
              options: radiusOptions,
              defaultValue: 'none',
              admin: { width: '25%' },
            },
            {
              name: 'topRight',
              label: 'Top Right',
              type: 'select',
              dbName: 'tr',
              options: radiusOptions,
              defaultValue: 'none',
              admin: { width: '25%' },
            },
            {
              name: 'bottomRight',
              label: 'Bottom Right',
              type: 'select',
              dbName: 'br',
              options: radiusOptions,
              defaultValue: 'none',
              admin: { width: '25%' },
            },
            {
              name: 'bottomLeft',
              label: 'Bottom Left',
              type: 'select',
              dbName: 'bl',
              options: radiusOptions,
              defaultValue: 'none',
              admin: { width: '25%' },
            },
          ],
        },
      ],
    },
  ],
}

/**
 * Shadow/Elevation Controls
 * Modern elevation system with glow effects
 */
export const shadowFields: Field = {
  name: 'shadow',
  label: 'Shadow',
  type: 'group',
  admin: {
    collapsed: true,
    description: 'Add depth with shadows or glow effects',
  },
  fields: [
    {
      name: 'preset',
      label: 'Shadow Preset',
      type: 'select',
      dbName: 'preset',
      options: shadowOptions,
      defaultValue: 'none',
    },
    {
      name: 'customShadow',
      label: 'Custom Shadow',
      type: 'textarea',
      admin: {
        condition: (_, siblingData) => siblingData?.preset === 'custom',
        description: 'CSS box-shadow value',
      },
    },
  ],
}

/**
 * Layout/Flex Controls
 * Flexbox alignment and direction settings
 */
export const layoutFields: Field = {
  name: 'layout',
  label: 'Layout',
  type: 'group',
  admin: {
    collapsed: true,
    description: 'Control flex direction, alignment, and justification',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'direction',
          label: 'Flex Direction',
          type: 'select',
          options: flexDirectionOptions,
          defaultValue: 'row',
          admin: { width: '33%' },
        },
        {
          name: 'align',
          label: 'Align Items',
          type: 'select',
          options: alignmentOptions,
          defaultValue: 'start',
          admin: { width: '33%' },
        },
        {
          name: 'justify',
          label: 'Justify Content',
          type: 'select',
          options: justifyOptions,
          defaultValue: 'start',
          admin: { width: '34%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'gap',
          label: 'Gap',
          type: 'select',
          options: spacingOptions,
          defaultValue: '4',
          admin: { width: '50%' },
        },
        {
          name: 'wrap',
          label: 'Wrap',
          type: 'checkbox',
          defaultValue: false,
          admin: { width: '50%' },
        },
      ],
    },
  ],
}

/**
 * Container Controls
 * Full-width vs constrained container options
 */
export const containerFields: Field = {
  name: 'container',
  label: 'Container',
  type: 'group',
  admin: {
    collapsed: true,
    description: 'Control content width and container behavior',
  },
  fields: [
    {
      name: 'enabled',
      label: 'Use Container',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Wrap content in a max-width container',
      },
    },
    {
      name: 'maxWidth',
      label: 'Max Width',
      type: 'select',
      options: [
        { label: 'XS (320px)', value: 'xs' },
        { label: 'SM (640px)', value: 'sm' },
        { label: 'MD (768px)', value: 'md' },
        { label: 'LG (1024px)', value: 'lg' },
        { label: 'XL (1280px)', value: 'xl' },
        { label: '2XL (1536px)', value: '2xl' },
        { label: '3XL (1920px)', value: '3xl' },
      ],
      defaultValue: 'xl',
      admin: {
        condition: (_, siblingData) => siblingData?.enabled,
      },
    },
  ],
}

/**
 * Typography Controls
 * Font size, weight, and text styling
 */
export const typographyFields: Field = {
  name: 'typography',
  label: 'Typography',
  type: 'group',
  admin: {
    collapsed: true,
    description: 'Customize text styling',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'size',
          label: 'Font Size',
          type: 'select',
          options: [
            { label: 'XS (12px)', value: 'xs' },
            { label: 'SM (14px)', value: 'sm' },
            { label: 'Base (16px)', value: 'base' },
            { label: 'LG (18px)', value: 'lg' },
            { label: 'XL (20px)', value: 'xl' },
            { label: '2XL (24px)', value: '2xl' },
            { label: '3XL (30px)', value: '3xl' },
            { label: '4XL (36px)', value: '4xl' },
            { label: '5XL (48px)', value: '5xl' },
            { label: '6XL (60px)', value: '6xl' },
          ],
          defaultValue: 'base',
          admin: { width: '50%' },
        },
        {
          name: 'weight',
          label: 'Font Weight',
          type: 'select',
          options: [
            { label: 'Light (300)', value: 'light' },
            { label: 'Normal (400)', value: 'normal' },
            { label: 'Medium (500)', value: 'medium' },
            { label: 'Semibold (600)', value: 'semibold' },
            { label: 'Bold (700)', value: 'bold' },
            { label: 'Extra Bold (800)', value: 'extrabold' },
          ],
          defaultValue: 'normal',
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'color',
      label: 'Text Color',
      type: 'text',
      admin: {
        description: 'Hex color or theme color (e.g., primary-700)',
      },
    },
  ],
}

/**
 * Complete Design Controls - Combines all field groups
 * Use this for full design customization on any block
 */
export const designControls: Field = {
  name: 'design',
  label: 'Design Controls',
  type: 'group',
  admin: {
    collapsed: true,
  },
  fields: [spacingFields, backgroundFields, borderFields, shadowFields, layoutFields, containerFields],
}
