import type { GlobalConfig } from 'payload'

import { authenticated } from '../access/authenticated'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: authenticated, // Public read access might be needed for frontend, will adjust if needed or rely on API
    update: authenticated,
  },
  fields: [
    {
      name: 'siteTitle',
      type: 'text',
      required: true,
      label: 'Site Title',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Website Logo',
    },
    {
      name: 'favicon',
      type: 'upload',
      relationTo: 'media',
      label: 'Favicon',
    },
    {
      name: 'homePage',
      type: 'relationship',
      relationTo: 'pages',
      label: 'Home Page',
    },
  ],
}
