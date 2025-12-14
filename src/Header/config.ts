import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'style',
      type: 'select',
      defaultValue: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Centered', value: 'centered' },
        { label: 'Minimal', value: 'minimal' },
        { label: 'Split', value: 'split' },
        { label: 'Modern (Spaced)', value: 'modern' },
      ],
      required: true,
    },
    {
      name: 'padding',
      type: 'group',
      fields: [
         {
             name: 'top',
             type: 'number',
             defaultValue: 24,
         },
         {
             name: 'bottom',
             type: 'number',
             defaultValue: 24,
         }
      ],
      admin: {
          style: {
              display: 'none', // hiding for now to focus on important stuff
          }
      }
    },
    {
       name: 'sticky',
       type: 'checkbox',
       label: 'Enable Sticky Header',
       defaultValue: true,
    },
    {
      name: 'navItems',
      type: 'array',
      localized: true,
      fields: [
        link({
          appearances: false,
        }),
        {
          name: 'submenu',
          label: 'Submenu',
          type: 'array',
          fields: [
            link({
                appearances: false,
            }),
          ]
        }
      ],
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
