import type { Block } from 'payload'

export const Team: Block = {
  slug: 'team',
  interfaceName: 'TeamBlock',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Section Title',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Section Description',
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'grid',
      label: 'Layout',
      options: [
        { label: 'Grid (3 Columns)', value: 'grid' },
        { label: 'Grid (4 Columns)', value: 'grid-4' },
      ],
    },
    {
      name: 'members',
      type: 'array',
      label: 'Team Members',
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Full Name',
          required: true,
        },
        {
          name: 'role',
          type: 'text',
          label: 'Role/Position',
          required: true,
        },
        {
          name: 'bio',
          type: 'textarea',
          label: 'Bio/Description',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Profile Image',
          required: true,
        },
        {
          name: 'socialLinks',
          type: 'array',
          label: 'Social Links',
          fields: [
            {
              name: 'platform',
              type: 'select',
              label: 'Platform',
              options: [
                { label: 'LinkedIn', value: 'linkedin' },
                { label: 'Twitter', value: 'twitter' },
                { label: 'GitHub', value: 'github' },
                { label: 'Email', value: 'email' },
              ],
            },
            {
              name: 'url',
              type: 'text',
              label: 'URL',
            },
          ],
        },
      ],
    },
  ],
  labels: {
    plural: 'Team Blocks',
    singular: 'Team Block',
  },
}
