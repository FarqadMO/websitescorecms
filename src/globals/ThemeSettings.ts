import type { GlobalConfig } from 'payload'

import { authenticated } from '../access/authenticated'
import { spacingOptions, radiusOptions, shadowOptions } from '../design-system/config'
import { googleFonts } from '../utilities/googleFonts'

export const ThemeSettings: GlobalConfig = {
  slug: 'theme-settings',
  access: {
    read: authenticated,
    update: authenticated,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            {
              name: 'theme',
              type: 'select',
              options: [
                { label: 'Minimal', value: 'minimal' },
                { label: 'Real Estate', value: 'real-estate' },
                { label: 'Corporate', value: 'corporate' },
                { label: 'Professional', value: 'professional' },
                { label: 'Creative', value: 'creative' },
              ],
              defaultValue: 'professional',
              required: true,
              admin: {
                description: 'Choose a pre-built theme template',
              },
            },
          ],
        },
        {
          label: 'Typography',
          fields: [
            {
              name: 'fontHeading',
              label: 'Heading Font',
              type: 'select',
              options: googleFonts,
              defaultValue: 'inter',
              admin: {
                description: 'Font for headings (h1, h2, h3, etc.) - Choose from 40+ Google Fonts',
                isSortable: true,
              },
            },
            {
              name: 'fontBody',
              label: 'Body Font',
              type: 'select',
              options: googleFonts,
              defaultValue: 'inter',
              admin: {
                description: 'Font for body text and paragraphs - Choose from 40+ Google Fonts',
                isSortable: true,
              },
            },
            {
              name: 'baseSize',
              label: 'Base Font Size',
              type: 'select',
              options: [
                { label: '14px', value: '14' },
                { label: '16px (Recommended)', value: '16' },
                { label: '18px', value: '18' },
              ],
              defaultValue: '16',
            },
          ],
        },
        {
          label: 'Colors',
          fields: [
            {
              name: 'colorScheme',
              type: 'text',
              label: 'Color Palette',
              defaultValue: '{"primary":"#0ea5e9","secondary":"#64748b","accent":"#ef4444","success":"#22c55e","warning":"#f59e0b","error":"#ef4444"}',
              admin: {
                  components: {
                      Field: '@/components/ColorPicker/PaletteSelector#PaletteSelectorField'
                  },
                  description: 'Customize your brand colors',
              }
            },
            {
              name: 'darkMode',
              label: 'Dark Mode Settings',
              type: 'group',
              fields: [
                {
                  name: 'enabled',
                  label: 'Enable Dark Mode',
                  type: 'checkbox',
                  defaultValue: true,
                },
                {
                  name: 'default',
                  label: 'Default to Dark Mode',
                  type: 'checkbox',
                  defaultValue: false,
                  admin: {
                    condition: (_, siblingData) => siblingData?.enabled,
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Design Tokens',
          fields: [
            {
              name: 'spacing',
              label: 'Default Spacing',
              type: 'group',
              fields: [
                {
                  name: 'section',
                  label: 'Section Spacing',
                  type: 'select',
                  options: spacingOptions,
                  defaultValue: '16',
                  admin: {
                    description: 'Default vertical spacing between sections',
                  },
                },
                {
                  name: 'container',
                  label: 'Container Padding',
                  type: 'select',
                  options: spacingOptions,
                  defaultValue: '4',
                },
              ],
            },
            {
              name: 'borderRadius',
              label: 'Default Border Radius',
              type: 'select',
              options: radiusOptions,
              defaultValue: 'lg',
              admin: {
                description: 'Default roundness for cards, buttons, and images',
              },
            },
            {
              name: 'shadows',
              label: 'Shadow Intensity',
              type: 'select',
              options: [
                { label: 'None', value: 'none' },
                { label: 'Subtle', value: 'sm' },
                { label: 'Medium (Recommended)', value: 'md' },
                { label: 'Strong', value: 'lg' },
              ],
              defaultValue: 'md',
            },
            {
              name: 'animations',
              label: 'Enable Animations',
              type: 'checkbox',
              defaultValue: true,
              admin: {
                description: 'Enable page animations and transitions',
              },
            },
          ],
        },
        {
          label: 'Layout',
          fields: [
            {
              name: 'containerWidth',
              label: 'Max Container Width',
              type: 'select',
              options: [
                { label: 'SM (640px)', value: 'sm' },
                { label: 'MD (768px)', value: 'md' },
                { label: 'LG (1024px)', value: 'lg' },
                { label: 'XL (1280px)', value: 'xl' },
                { label: '2XL (1536px) - Recommended', value: '2xl' },
                { label: '3XL (1920px)', value: '3xl' },
              ],
              defaultValue: '2xl',
              admin: {
                description: 'Maximum width for page content',
              },
            },
            {
              name: 'headerStyle',
              label: 'Header Style',
              type: 'select',
              options: [
                { label: 'Transparent Overlay', value: 'transparent' },
                { label: 'Solid Background', value: 'solid' },
                { label: 'Sticky', value: 'sticky' },
              ],
              defaultValue: 'sticky',
            },
            {
              name: 'footerStyle',
              label: 'Footer Style',
              type: 'select',
              options: [
                { label: 'Minimal', value: 'minimal' },
                { label: 'Standard', value: 'standard' },
                { label: 'Extended', value: 'extended' },
              ],
              defaultValue: 'standard',
            },
          ],
        },
      ],
    },
  ],
}
