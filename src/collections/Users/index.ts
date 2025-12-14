import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    admin: ({ req: { user } }) => {
      return user?.roles?.includes('admin')
    },
    create: authenticated,
    delete: ({ req: { user } }) => {
        return user?.roles?.includes('admin')
    },
    read: authenticated,
    update: ({ req: { user } }) => {
        return user?.roles?.includes('admin') || user?.id === user?.id
    },
  },
  admin: {
    defaultColumns: ['name', 'email', 'roles'],
    useAsTitle: 'name',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      defaultValue: ['editor'],
      options: [
        {
          label: 'Admin',
          value: 'admin',
        },
        {
          label: 'Editor',
          value: 'editor',
        },
      ],
      required: true,
    },
  ],
  timestamps: true,
}
