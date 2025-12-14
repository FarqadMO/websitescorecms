import type { GlobalConfig } from 'payload'

import { authenticated } from '../access/authenticated'

export const LanguageSettings: GlobalConfig = {
  slug: 'language-settings',
  access: {
    read: authenticated,
    update: authenticated, // We will refine this to admins only later
  },
  fields: [
    {
      name: 'languages',
      type: 'array',
      label: 'Supported Languages',
      fields: [
        {
          name: 'code',
          type: 'select',
          options: [
            { label: 'English', value: 'en' },
            { label: 'Arabic', value: 'ar' },
            { label: 'French', value: 'fr' },
            { label: 'Spanish', value: 'es' },
          ],
          required: true,
        },
        {
          name: 'default',
          type: 'checkbox',
          label: 'Is Default?',
        },
      ],
    },
  ],
}
